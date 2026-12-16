<?php

namespace App\Http\Controllers\DepartmentAdmin;

use App\Http\Controllers\Controller;
use App\Models\DepartmentUserAssignment;
use App\Models\Student;

class StudentController extends Controller
{
    public function index()
    {
        $assignment = DepartmentUserAssignment::with('department')
            ->where('user_id', auth()->id())
            ->firstOrFail();

        $students = Student::with([
            'user:id,name,email',
            'program:id,department_id,name,code',
            'admissionSemester:id,academic_year_id,name',
            'admissionSemester.academicYear:id,name',
        ])
            ->whereHas('program', function ($query) use ($assignment) {
                $query->where(
                    'department_id',
                    $assignment->department_id
                );
            })
            ->latest()
            ->get()
            ->map(function ($student) {
                return [
                    'id' => $student->id,
                    'student_number' => $student->student_number,
                    'name' => $student->user->name,
                    'email' => $student->user->email,
                    'program' => $student->program->code,
                    'program_name' => $student->program->name,
                    'admission_term' =>
                        $student->admissionSemester->name . ' ' .
                        $student->admissionSemester->academicYear->name,
                    'status' => $student->status,
                ];
            });

        return response()->json([
            'department' => [
                'id' => $assignment->department->id,
                'name' => $assignment->department->name,
                'code' => $assignment->department->code,
            ],
            'students' => $students,
            'total_students' => $students->count(),
        ]);
    }
}
