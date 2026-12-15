<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Department;
use App\Models\Program;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class DepartmentController extends Controller
{
    /**
     * Get all departments with their programs.
     */
    public function index()
    {
        $departments = Department::with([
            'programs' => function ($query) {
                $query->orderBy('name');
            },
        ])
            ->orderBy('name')
            ->get();

        return response()->json([
            'departments' => $departments,
        ]);
    }

    /**
     * Create a department.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                'unique:departments,name',
            ],
            'code' => [
                'required',
                'string',
                'max:50',
                'unique:departments,code',
            ],
            'description' => [
                'nullable',
                'string',
                'max:1000',
            ],
        ]);

        $department = Department::create([
            'name' => trim($validated['name']),
            'code' => strtoupper(trim($validated['code'])),
            'description' => $validated['description'] ?? null,
            'is_active' => true,
        ]);

        return response()->json([
            'message' => 'Department created successfully.',
            'department' => $department->load('programs'),
        ], 201);
    }

    /**
     * Update a department.
     */
    public function update(Request $request, Department $department)
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('departments', 'name')->ignore($department->id),
            ],
            'code' => [
                'required',
                'string',
                'max:50',
                Rule::unique('departments', 'code')->ignore($department->id),
            ],
            'description' => [
                'nullable',
                'string',
                'max:1000',
            ],
        ]);

        $department->update([
            'name' => trim($validated['name']),
            'code' => strtoupper(trim($validated['code'])),
            'description' => $validated['description'] ?? null,
        ]);

        return response()->json([
            'message' => 'Department updated successfully.',
            'department' => $department->fresh()->load('programs'),
        ]);
    }

    /**
     * Activate or deactivate a department.
     */
    public function toggleStatus(Department $department)
    {
        $department->update([
            'is_active' => !$department->is_active,
        ]);

        return response()->json([
            'message' => 'Department status updated successfully.',
            'is_active' => $department->is_active,
        ]);
    }

    /**
     * Create a program under a department.
     */
    public function storeProgram(Request $request, Department $department)
    {
        if (!$department->is_active) {
            return response()->json([
                'message' => 'Programs cannot be added to an inactive department.',
            ], 422);
        }

        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
            ],
            'code' => [
                'required',
                'string',
                'max:50',
                'unique:programs,code',
            ],
            'degree_level' => [
                'required',
                'string',
                'max:50',
            ],
            'duration_semesters' => [
                'required',
                'integer',
                'min:1',
                'max:30',
            ],
            'total_credit_required' => [
                'required',
                'numeric',
                'gt:0',
                'max:999999.99',
            ],
        ]);

        $program = $department->programs()->create([
            'name' => trim($validated['name']),
            'code' => strtoupper(trim($validated['code'])),
            'degree_level' => trim($validated['degree_level']),
            'duration_semesters' => $validated['duration_semesters'],
            'total_credit_required' => $validated['total_credit_required'],
            'is_active' => true,
        ]);

        return response()->json([
            'message' => 'Program created successfully.',
            'program' => $program->load('department'),
        ], 201);
    }

    /**
     * Update a program.
     */
    public function updateProgram(Request $request, Program $program)
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
            ],
            'code' => [
                'required',
                'string',
                'max:50',
                Rule::unique('programs', 'code')->ignore($program->id),
            ],
            'degree_level' => [
                'required',
                'string',
                'max:50',
            ],
            'duration_semesters' => [
                'required',
                'integer',
                'min:1',
                'max:30',
            ],
            'total_credit_required' => [
                'required',
                'numeric',
                'gt:0',
                'max:999999.99',
            ],
        ]);

        $program->update([
            'name' => trim($validated['name']),
            'code' => strtoupper(trim($validated['code'])),
            'degree_level' => trim($validated['degree_level']),
            'duration_semesters' => $validated['duration_semesters'],
            'total_credit_required' => $validated['total_credit_required'],
        ]);

        return response()->json([
            'message' => 'Program updated successfully.',
            'program' => $program->fresh()->load('department'),
        ]);
    }

    /**
     * Activate or deactivate a program.
     */
    public function toggleProgramStatus(Program $program)
    {
        $program->update([
            'is_active' => !$program->is_active,
        ]);

        return response()->json([
            'message' => 'Program status updated successfully.',
            'is_active' => $program->is_active,
        ]);
    }
}
