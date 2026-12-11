<?php

namespace App\Http\Controllers;

use App\Models\AdmissionRecord;
use App\Models\Department;
use App\Models\Program;
use App\Models\Role;
use App\Models\Semester;
use App\Models\Student;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;

class AdmissionStudentController extends Controller
{
public function index()
{
    $students = Student::with([
        'user:id,name,email',
        'program:id,department_id,name,code',
        'program.department:id,name,code',
        'admissionSemester:id,name',
    ])
        ->orderByDesc('id')
        ->get()
        ->map(fn ($student) => [
            'id' => $student->student_number,
            'name' => $student->user->name,
            'email' => $student->user->email,
            'department' => $student->program->department->code,
            'program' => $student->program->name,
            'admissionTerm' => $student->admissionSemester->name,
            'status' => $student->status === 'active' ? 'Active' : 'Inactive',
        ]);

    $admissionRecords = AdmissionRecord::with([
        'program.department',
        'academicYear',
        'applicantUser.student.admissionSemester',
    ])
        ->orderByDesc('id')
        ->get()
        ->map(fn ($record) => [
            'id' => $record->applicantUser?->student?->student_number
                ?? $record->application_number,
            'applicationNumber' => $record->application_number,
            'name' => $record->applicant_name,
            'program' => $record->program->code,
            'department' => $record->program->department->name,
            'admissionTerm' => $record->applicantUser?->student?->admissionSemester?->name
                ?? $record->academicYear->name,
            'admissionDate' => $record->application_date->format('Y-m-d'),
            'status' => $record->status === 'pending' ? 'Pending' : 'Completed',
        ]);

    return Inertia::render('Admission/Dashboard', [
        'departments' => Department::where('is_active', true)
            ->orderBy('name')
            ->get(['id', 'name', 'code']),
        'programs' => Program::where('is_active', true)
            ->orderBy('name')
            ->get(['id', 'department_id', 'name', 'code']),
        'semesters' => Semester::with('academicYear:id,name')
            ->orderByDesc('start_date')
            ->get(['id', 'academic_year_id', 'name', 'term_number']),
        'students' => $students,
        'admissionRecords' => $admissionRecords,
    ]);
}
    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_number' => ['required', 'string', 'max:255', 'unique:students,student_number'],
            'first_name' => ['required', 'string', 'max:100'],
            'last_name' => ['required', 'string', 'max:100'],
            'date_of_birth' => ['required', 'date'],
            'gender' => ['required', 'string', 'max:30'],
            'phone' => ['required', 'string', 'max:30'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'present_address' => ['required', 'string'],
            'permanent_address' => ['nullable', 'string'],
            'program_id' => ['required', 'exists:programs,id'],
            'admission_date' => ['required', 'date'],
            'admission_semester_id' => ['required', 'exists:semesters,id'],
            'username' => ['required', 'string', 'max:100', 'unique:users,username'],
            'password' => ['required', 'string', 'min:8'],
            'status' => ['required', 'in:Active,Inactive'],
        ]);

        $studentRole = Role::where('name', 'student')->firstOrFail();

        $program = Program::where('is_active', true)
            ->findOrFail($validated['program_id']);

        $semester = Semester::with('academicYear')
            ->findOrFail($validated['admission_semester_id']);

        DB::transaction(function () use (
            $validated,
            $studentRole,
            $program,
            $semester,
            $request
        ) {
            $isActive = $validated['status'] === 'Active';

            $user = User::create([
                'name' => $validated['first_name'] . ' ' . $validated['last_name'],
                'email' => $validated['email'],
                'username' => $validated['username'],
                'password' => $validated['password'],
                'role_id' => $studentRole->id,
                'is_active' => $isActive,
            ]);

            Student::create([
                'user_id' => $user->id,
                'student_number' => $validated['student_number'],
                'program_id' => $program->id,
                'admission_date' => $validated['admission_date'],
                'admission_semester_id' => $semester->id,
                'date_of_birth' => $validated['date_of_birth'],
                'gender' => $validated['gender'],
                'blood_group' => null,
                'phone' => $validated['phone'],
                'personal_email' => $validated['email'],
                'present_address' => $validated['present_address'],
                'permanent_address' => $validated['permanent_address'] ?? null,
                'profile_photo' => null,
                'status' => $isActive ? 'active' : 'inactive',
            ]);

            $applicationNumber = 'ADM-' . now()->format('YmdHis') . '-' . Str::upper(Str::random(4));

            AdmissionRecord::create([
                'applicant_name' => $validated['first_name'] . ' ' . $validated['last_name'],
                'applicant_email' => $validated['email'],
                'phone' => $validated['phone'],
                'program_id' => $program->id,
                'application_number' => $applicationNumber,
                'application_date' => $validated['admission_date'],
                'academic_year_id' => $semester->academic_year_id,
                'status' => 'completed',
                'reviewed_by' => $request->user()->id,
                'remarks' => 'Student account created by Admission Officer.',
            ]);
        });

        return back()->with('success', 'Student account and profile created successfully.');
    }
}
