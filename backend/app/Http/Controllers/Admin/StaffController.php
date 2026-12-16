<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AcademicYear;
use App\Models\Department;
use App\Models\Faculty;
use App\Models\Role;
use App\Models\Semester;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class StaffController extends Controller
{
private const STAFF_ROLES = [
    'department_admin',
    'admission_officer',
    'finance_officer',
    'instructor',
];

private const ROLE_CODES = [
    'instructor' => '01',
    'department_admin' => '02',
    'admission_officer' => '03',
    'finance_officer' => '04',
];

private const ROLE_LABELS = [
    'department_admin' => 'Department Admin',
    'admission_officer' => 'Admission Officer',
    'finance_officer' => 'Finance Officer',
    'instructor' => 'Instructor',
];
    /**
     * List staff accounts and dropdown data.
     */
    public function index()
    {
        $staff = User::with([
            'role',
            'faculty.department',
            'departmentAssignments.department',
        ])
            ->whereHas('role', function ($query) {
                $query->whereIn('name', self::STAFF_ROLES);
            })
            ->latest()
            ->get()
            ->map(function ($user) {
                $department = $user->faculty?->department
                    ?? $user->departmentAssignments->first()?->department;

                return [
                    'id' => $user->id,
                    'employeeId' => $user->employee_id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'phone' => $user->phone ?? '',
                    'role' => self::ROLE_LABELS[$user->role->name] ?? $user->role->name,
                    'department' => $department?->name ?? '',
                    'departmentId' => $department?->id,
                    'status' => $user->is_active ? 'Active' : 'Inactive',
                    'createdAt' => $user->created_at?->format('Y-m-d'),
                ];
            });

        return response()->json([
            'staff' => $staff,
            'roles' => Role::whereIn('name', self::STAFF_ROLES)
    ->get(['id', 'name'])
    ->map(fn ($role) => [
        'id' => $role->id,
        'name' => self::ROLE_LABELS[$role->name] ?? $role->name,
    ])
    ->sortBy('name')
    ->values(),
            'departments' => Department::where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name']),
            'counts' => [
                'total' => $staff->count(),
                'active' => $staff->where('status', 'Active')->count(),
                'inactive' => $staff->where('status', 'Inactive')->count(),
                'instructors' => $staff->where('role', 'Instructor')->count(),
            ],
        ]);
    }

    /**
     * Create a staff account.
     */

public function store(Request $request)
{
    $departmentRules = [
        Rule::requiredIf(
            in_array($request->input('role'), [
                'department_admin',
                'instructor',
            ])
        ),
        'nullable',
        'exists:departments,id',
    ];

    // Only one Department Admin can manage each department.
    if ($request->input('role') === 'department_admin') {
        $departmentRules[] = Rule::unique(
            'department_user_assignments',
            'department_id'
        );
    }

    $validated = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'email' => ['required', 'email', 'max:255', 'unique:users,email'],
        'phone' => ['nullable', 'string', 'max:30'],
        'role' => ['required', Rule::in(self::STAFF_ROLES)],
        'department_id' => $departmentRules,
        'password' => ['required', 'string', 'min:8'],
    ]);


        $role = Role::where('name', $validated['role'])->firstOrFail();

        $user = DB::transaction(function () use ($validated, $role) {

            $employeeId = $this->generateEmployeeId($validated['role']);

            $user = User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'username' => $employeeId,
                'employee_id' => $employeeId,
                'phone' => $validated['phone'] ?? null,
                'password' => $validated['password'],
                'role_id' => $role->id,
                'is_active' => true,
            ]);

            if ($validated['role'] === 'instructor') {
                Faculty::create([
                    'user_id' => $user->id,
                    'faculty_number' => $employeeId,
                    'department_id' => $validated['department_id'],
                    'designation' => 'Instructor',
                    'phone' => $validated['phone'] ?? '',
                    'employment_status' => 'Active',
                ]);
            }

            if ($validated['role'] === 'department_admin') {
                $user->departmentAssignments()->create([
                    'department_id' => $validated['department_id'],
                    'assigned_by' => auth()->id(),
                ]);
            }

            return $user;
        });

        return response()->json([
            'message' => 'Staff account created successfully.',
            'employeeId' => $user->employee_id,
        ], 201);
    }

    /**
     * Update staff account details.
     */
    public function update(Request $request, User $user)
    {
        abort_unless(
            in_array($user->role?->name, self::STAFF_ROLES),
            404
        );

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($user->id),
            ],
            'phone' => ['nullable', 'string', 'max:30'],
            'role' => ['required', Rule::in(self::STAFF_ROLES)],
            'department_id' => [
                Rule::requiredIf(
                    in_array($request->input('role'), [
                        'department_admin',
                        'instructor',
                    ])
                ),
                'nullable',
                'exists:departments,id',
            ],
        ]);

        $role = Role::where('name', $validated['role'])->firstOrFail();

        DB::transaction(function () use ($user, $validated, $role) {

            $user->update([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'phone' => $validated['phone'] ?? null,
                'role_id' => $role->id,
            ]);

            $user->faculty()->delete();
            $user->departmentAssignments()->delete();

            if ($validated['role'] === 'instructor') {
                Faculty::create([
                    'user_id' => $user->id,
                    'faculty_number' => $user->employee_id,
                    'department_id' => $validated['department_id'],
                    'designation' => 'Instructor',
                    'phone' => $validated['phone'] ?? '',
                    'employment_status' => $user->is_active
                        ? 'Active'
                        : 'Inactive',
                ]);
            }

            if ($validated['role'] === 'department_admin') {
                $user->departmentAssignments()->create([
                    'department_id' => $validated['department_id'],
                    'assigned_by' => auth()->id(),
                ]);
            }
        });

        return response()->json([
            'message' => 'Staff account updated successfully.',
        ]);
    }

    /**
     * Activate or deactivate a staff account.
     */
    public function toggleStatus(User $user)
    {
        abort_unless(
            in_array($user->role?->name, self::STAFF_ROLES),
            404
        );

        $user->is_active = !$user->is_active;
        $user->save();

        if ($user->faculty) {
            $user->faculty->update([
                'employment_status' => $user->is_active
                    ? 'Active'
                    : 'Inactive',
            ]);
        }

        return response()->json([
            'message' => 'Staff account status updated.',
            'status' => $user->is_active ? 'Active' : 'Inactive',
        ]);
    }

    /**
     * Generate employee ID:
     * YY + semester code + role code + 3-digit serial.
     */
    private function generateEmployeeId(string $roleName): string
    {
        $academicYear = AcademicYear::where('is_current', true)
            ->first();

        if (!$academicYear) {
            throw ValidationException::withMessages([
                'role' => 'No current academic year is configured.',
            ]);
        }

        // Lock the active semester while generating the next serial.
        $semester = Semester::where('academic_year_id', $academicYear->id)
            ->where('status', 'active')
            ->lockForUpdate()
            ->first();

        if (!$semester) {
            throw ValidationException::withMessages([
                'role' => 'No active semester is configured for the current academic year.',
            ]);
        }

        $semesterName = strtolower($semester->name);

        if (str_contains($semesterName, 'summer')) {
            $semesterCode = '1';
        } elseif (str_contains($semesterName, 'fall')) {
            $semesterCode = '2';
        } elseif (str_contains($semesterName, 'winter')) {
            $semesterCode = '3';
        } else {
            throw ValidationException::withMessages([
                'role' => 'The active semester name must contain Summer, Fall, or Winter.',
            ]);
        }

        $yearCode = $academicYear->start_date->format('y');
        $roleCode = self::ROLE_CODES[$roleName];

        $prefix = $yearCode . $semesterCode . $roleCode;

        $existingIds = User::where('employee_id', 'like', $prefix . '%')
            ->pluck('employee_id');

        $lastSerial = $existingIds
            ->map(function ($id) use ($prefix) {
                return (int) substr($id, strlen($prefix));
            })
            ->max() ?? 0;

        $nextSerial = $lastSerial + 1;

        return $prefix . str_pad((string) $nextSerial, 3, '0', STR_PAD_LEFT);
    }
}
