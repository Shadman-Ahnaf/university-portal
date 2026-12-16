<?php

namespace App\Http\Controllers\DepartmentAdmin;

use App\Http\Controllers\Controller;
use App\Models\CourseSection;
use App\Models\DepartmentUserAssignment;

class CourseAssignmentController extends Controller
{
    /**
     * Get the department assigned to the logged-in user.
     */
    private function departmentAssignment(): DepartmentUserAssignment
    {
        return DepartmentUserAssignment::where(
            'user_id',
            auth()->id()
        )->firstOrFail();
    }

    /**
     * Read-only overview of course sections and their assignments.
     */
    public function index()
    {
        $assignment = $this->departmentAssignment();
        $departmentId = $assignment->department_id;

        // Only retrieve sections belonging to this department.
        $sections = CourseSection::with([
            'course:id,course_code,course_title,credit_hours',
            'semester:id,academic_year_id,name,term_number',
            'semester.academicYear:id,name',
            'offering:id,department_id,status',
            'assignments.faculty:id,user_id,faculty_number,designation',
            'assignments.faculty.user:id,name,email',
            'classRoutines:id,course_section_id,day_of_week,start_time,end_time,room',
        ])
            ->withCount('enrollments')
            ->whereHas('offering', function ($query) use ($departmentId) {
                $query->where('department_id', $departmentId);
            })
            ->orderBy('course_id')
            ->orderBy('section_name')
            ->get();

        $data = $sections->map(function ($section) {
            $semester = $section->semester;

            return [
                'id' => $section->id,

                'course' => [
                    'id' => $section->course?->id,
                    'code' => $section->course?->course_code,
                    'title' => $section->course?->course_title,
                    'credits' => $section->course?->credit_hours,
                ],

                'section' => $section->section_name,

                'assigned_faculty' => $section->assignments->map(
                    function ($courseAssignment) {
                        $faculty = $courseAssignment->faculty;

                        return [
                            'id' => $faculty?->id,
                            'faculty_number' => $faculty?->faculty_number,
                            'name' => $faculty?->user?->name,
                            'email' => $faculty?->user?->email,
                            'designation' => $faculty?->designation,
                        ];
                    }
                )->values(),

                'semester' => [
                    'id' => $semester?->id,
                    'name' => $semester?->name,
                    'term_number' => $semester?->term_number,
                    'academic_year' => $semester?->academicYear?->name,
                ],

                'capacity' => $section->capacity,

                // Counts actual enrollment records for this section.
                'enrolled_students' => $section->enrollments_count,

                'schedule' => $section->classRoutines->map(
                    function ($routine) {
                        return [
                            'day' => $routine->day_of_week,
                            'start_time' => $routine->start_time,
                            'end_time' => $routine->end_time,
                            'room' => $routine->room,
                        ];
                    }
                )->values(),

                'room' => $section->room,
                'status' => $section->status,
                'offering_status' => $section->offering?->status,
            ];
        });

        return response()->json([
            'department' => $assignment->department()->first([
                'id',
                'name',
                'code',
            ]),

            'statistics' => [
                'total_sections' => $data->count(),

                'assigned_sections' => $data->filter(
                    fn ($section) => count($section['assigned_faculty']) > 0
                )->count(),

                'total_enrolled_students' => $data->sum(
                    'enrolled_students'
                ),

                'total_capacity' => $data->sum('capacity'),
            ],

            'assignments' => $data->values(),
        ]);
    }
}