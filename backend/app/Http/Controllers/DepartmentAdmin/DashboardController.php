<?php

namespace App\Http\Controllers\DepartmentAdmin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\CourseOffering;
use App\Models\Faculty;
use App\Models\Student;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $assignment = $request->user()
            ->departmentAssignments()
            ->with('department')
            ->first();

        abort_unless($assignment && $assignment->department, 403);

        $department = $assignment->department;
        $departmentId = $department->id;

        $totalStudents = Student::whereHas('program', function ($query) use ($departmentId) {
            $query->where('department_id', $departmentId);
        })->count();

        $facultyMembers = Faculty::where('department_id', $departmentId)
            ->where('employment_status', 'Active')
            ->count();

        $departmentCourses = Course::where('is_active', true)
            ->whereHas('departments', function ($query) use ($departmentId) {
                $query->where('departments.id', $departmentId);
            })
            ->count();

        $pendingOfferings = CourseOffering::where('department_id', $departmentId)
            ->where('status', 'submitted')
            ->count();

        $recentOfferings = CourseOffering::with([
            'course:id,course_code,course_title',
            'semester:id,name',
        ])
            ->where('department_id', $departmentId)
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($offering) {
                return [
                    'id' => $offering->id,
                    'course_code' => $offering->course?->course_code ?? 'N/A',
                    'course_title' => $offering->course?->course_title ?? 'N/A',
                    'semester' => $offering->semester?->name ?? 'N/A',
                    'status' => $offering->status,
                    'created_at' => $offering->created_at?->format('d M Y'),
                ];
            });

        return Inertia::render('DepartmentAdmin/Dashboard', [
            'statistics' => [
                'totalStudents' => $totalStudents,
                'facultyMembers' => $facultyMembers,
                'departmentCourses' => $departmentCourses,
                'pendingOfferings' => $pendingOfferings,
            ],
            'recentOfferings' => $recentOfferings,
        ]);
    }
}
