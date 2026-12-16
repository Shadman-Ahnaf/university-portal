<?php

namespace App\Http\Controllers\DepartmentAdmin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\CourseAssignment;
use App\Models\CourseOffering;
use App\Models\CourseSection;
use App\Models\DepartmentUserAssignment;
use App\Models\Faculty;
use App\Models\Semester;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class CourseOfferingController extends Controller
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
     * Load courses, semesters and existing offerings.
     */
   
public function index()
{
    $assignment = $this->departmentAssignment();
    $departmentId = $assignment->department_id;

    // Active courses belonging to the assigned department
    $courses = Course::where('is_active', true)
        ->whereHas('departments', function ($query) use ($departmentId) {
            $query->where('departments.id', $departmentId);
        })
        ->orderBy('course_code')
        ->get([
            'id',
            'course_code',
            'course_title',
            'credit_hours',
        ]);

    // University-wide semesters
    $semesters = Semester::with('academicYear:id,name')
        ->orderByDesc('start_date')
        ->get([
            'id',
            'academic_year_id',
            'name',
            'term_number',
            'start_date',
            'end_date',
            'status',
        ]);

    // Faculty belonging to the assigned department
    $faculty = Faculty::with('user:id,name,email')
        ->where('department_id', $departmentId)
        ->orderBy('faculty_number')
        ->get([
            'id',
            'user_id',
            'faculty_number',
            'designation',
            'employment_status',
        ]);

    // Offerings belonging only to the assigned department
    $offerings = CourseOffering::with([
        'course:id,course_code,course_title,credit_hours',
        'semester:id,name,term_number',
        'sections.assignments.faculty.user:id,name,email',
    ])
        ->where('department_id', $departmentId)
        ->latest()
        ->get();

    return response()->json([
        'department' => $assignment->department()->first([
            'id',
            'name',
            'code',
        ]),
        'courses' => $courses,
        'semesters' => $semesters,
        'faculty' => $faculty,
        'offerings' => $offerings,
    ]);
}

    /**
     * Create a course offering.
     */
    public function store(Request $request)
    {
        $assignment = $this->departmentAssignment();
        $departmentId = $assignment->department_id;

        $validated = $request->validate([
            'course_id' => [
                'required',
                'integer',
                Rule::exists('courses', 'id')->where('is_active', true),
            ],
            'semester_id' => [
                'required',
                'integer',
                'exists:semesters,id',
            ],
        ]);

        $course = Course::where('is_active', true)
            ->whereHas('departments', function ($query) use ($departmentId) {
                $query->where('departments.id', $departmentId);
            })
            ->findOrFail($validated['course_id']);

        $semester = Semester::findOrFail($validated['semester_id']);

        $offering = CourseOffering::create([
            'course_id' => $course->id,
            'department_id' => $departmentId,
            'semester_id' => $semester->id,
            'status' => 'draft',
            'created_by' => auth()->id(),
        ]);

        return response()->json([
            'message' => 'Course offering created successfully.',
            'offering' => $offering->load([
                'course',
                'department',
                'semester',
                'sections',
            ]),
        ], 201);
    }

    /**
     * Add a section to an offering.
     */
    public function storeSection(Request $request, CourseOffering $offering)
    {
        $assignment = $this->departmentAssignment();

        abort_unless(
            $offering->department_id === $assignment->department_id,
            403,
            'You cannot manage another department\'s offering.'
        );

        abort_unless(
            $offering->status === 'draft',
            422,
            'Sections can only be added to draft offerings.'
        );

        $validated = $request->validate([
            'section_name' => [
                'required',
                'string',
                'max:50',
                Rule::unique('course_sections', 'section_name')
                    ->where('course_offering_id', $offering->id),
            ],
            'capacity' => ['required', 'integer', 'min:1', 'max:50'],
            'room' => ['required', 'string', 'max:255'],
        ]);

        $section = CourseSection::create([
            'course_offering_id' => $offering->id,
            'course_id' => $offering->course_id,
            'semester_id' => $offering->semester_id,
            'section_name' => $validated['section_name'],
            'capacity' => $validated['capacity'],
            'room' => $validated['room'],
            'status' => 'open',
        ]);

        return response()->json([
            'message' => 'Section created successfully.',
            'section' => $section->load('offering'),
        ], 201);
    }

    /**
     * Assign an instructor to a section.
     */
    public function assignInstructor(Request $request, CourseSection $section)
    {
        $assignment = $this->departmentAssignment();

        $section->load('offering');

        abort_unless(
            $section->offering &&
            $section->offering->department_id === $assignment->department_id,
            403,
            'You cannot manage this section.'
        );

        abort_unless(
            $section->offering->status === 'draft',
            422,
            'Instructor assignments are locked after submission.'
        );

        $validated = $request->validate([
            'faculty_id' => [
                'required',
                'integer',
                Rule::exists('faculty', 'id')->where(
                    'department_id',
                    $assignment->department_id
                ),
            ],
        ]);

        $faculty = Faculty::where(
            'department_id',
            $assignment->department_id
        )->findOrFail($validated['faculty_id']);

        DB::transaction(function () use ($section, $faculty) {
            CourseAssignment::updateOrCreate(
                ['course_section_id' => $section->id],
                [
                    'faculty_id' => $faculty->id,
                    'assigned_by' => auth()->id(),
                    'assigned_at' => now(),
                ]
            );
        });

        return response()->json([
            'message' => 'Instructor assigned successfully.',
            'section' => $section->fresh()->load(
                'assignments.faculty.user'
            ),
        ]);
    }

    /**
     * Submit an offering for Super Admin review.
     */
    public function submit(CourseOffering $offering)
    {
        $assignment = $this->departmentAssignment();

        abort_unless(
            $offering->department_id === $assignment->department_id,
            403,
            'You cannot submit another department\'s offering.'
        );

        abort_unless(
            $offering->status === 'draft',
            422,
            'This offering has already been submitted or processed.'
        );

        $offering->load('sections.assignments');

        if ($offering->sections->isEmpty()) {
            return response()->json([
                'message' => 'Add at least one section before submitting.',
            ], 422);
        }

        $unassignedSections = $offering->sections->filter(
            fn ($section) => $section->assignments->isEmpty()
        );

        if ($unassignedSections->isNotEmpty()) {
            return response()->json([
                'message' => 'Assign an instructor to every section before submitting.',
                'unassigned_sections' => $unassignedSections->pluck('section_name'),
            ], 422);
        }

        $offering->update([
            'status' => 'submitted',
            'submitted_at' => now(),
        ]);

        return response()->json([
            'message' => 'Course offering submitted for Super Admin review.',
            'offering' => $offering->fresh(),
        ]);
    }
}
