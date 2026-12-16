<?php

namespace App\Http\Controllers\DepartmentAdmin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\DepartmentUserAssignment;

class CourseController extends Controller
{
    public function index()
    {
        $assignment = DepartmentUserAssignment::with('department')
            ->where('user_id', auth()->id())
            ->firstOrFail();

        $courses = Course::query()
            ->whereHas('departments', function ($query) use ($assignment) {
                $query->where(
                    'departments.id',
                    $assignment->department_id
                );
            })
            ->orderBy('course_code')
            ->get([
                'id',
                'course_code',
                'course_title',
                'description',
                'credit_hours',
                'course_type',
                'is_active',
            ])
            ->map(function ($course) {
                return [
                    'id' => $course->id,
                    'code' => $course->course_code,
                    'title' => $course->course_title,
                    'description' => $course->description,
                    'credits' => (float) $course->credit_hours,
                    'type' => $course->course_type,
                    'status' => $course->is_active
                        ? 'Active'
                        : 'Inactive',
                ];
            });

        return response()->json([
            'department' => [
                'id' => $assignment->department->id,
                'name' => $assignment->department->name,
                'code' => $assignment->department->code,
            ],
            'courses' => $courses,
            'total_courses' => $courses->count(),
            'active_courses' => $courses->where('status', 'Active')->count(),
            'total_credit_hours' => $courses->sum('credits'),
        ]);
    }
}
