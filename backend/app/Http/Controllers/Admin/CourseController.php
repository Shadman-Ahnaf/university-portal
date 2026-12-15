<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Department;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class CourseController extends Controller
{
    public function index()
    {
        return response()->json([
            'courses' => Course::with([
                'departments:id,name,code',
                'prerequisites:id,course_code,course_title',
            ])
                ->latest()
                ->get(),

            'departments' => Department::where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name', 'code']),

            'prerequisiteOptions' => Course::where('is_active', true)
                ->orderBy('course_code')
                ->get(['id', 'course_code', 'course_title']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'course_code' => [
                'required',
                'string',
                'max:50',
                'unique:courses,course_code',
            ],
            'course_title' => [
                'required',
                'string',
                'max:255',
            ],
            'credit_hours' => [
                'required',
                'numeric',
                'gt:0',
                'max:99.99',
            ],
            'department_ids' => [
                'required',
                'array',
                'min:1',
            ],
            'department_ids.*' => [
                'required',
                'integer',
                'distinct',
                'exists:departments,id',
            ],
            'prerequisite_ids' => [
                'nullable',
                'array',
            ],
            'prerequisite_ids.*' => [
                'integer',
                'distinct',
                'exists:courses,id',
            ],
        ]);

        $this->validatePrerequisites(
            null,
            $validated['prerequisite_ids'] ?? []
        );

        $course = DB::transaction(function () use ($validated) {
            $course = Course::create([
                'course_code' => strtoupper(trim($validated['course_code'])),
                'course_title' => trim($validated['course_title']),
                'credit_hours' => $validated['credit_hours'],
                'is_active' => true,
            ]);

            $course->departments()->sync($validated['department_ids']);

            $course->prerequisites()->sync(
                $validated['prerequisite_ids'] ?? []
            );

            return $course;
        });

        return response()->json([
            'message' => 'Course created successfully.',
            'course' => $course->load([
                'departments:id,name,code',
                'prerequisites:id,course_code,course_title',
            ]),
        ], 201);
    }

    public function update(Request $request, Course $course)
    {
        $validated = $request->validate([
            'course_code' => [
                'required',
                'string',
                'max:50',
                Rule::unique('courses', 'course_code')->ignore($course->id),
            ],
            'course_title' => [
                'required',
                'string',
                'max:255',
            ],
            'credit_hours' => [
                'required',
                'numeric',
                'gt:0',
                'max:99.99',
            ],
            'department_ids' => [
                'required',
                'array',
                'min:1',
            ],
            'department_ids.*' => [
                'required',
                'integer',
                'distinct',
                'exists:departments,id',
            ],
            'prerequisite_ids' => [
                'nullable',
                'array',
            ],
            'prerequisite_ids.*' => [
                'integer',
                'distinct',
                'exists:courses,id',
            ],
        ]);

        $this->validatePrerequisites(
            $course->id,
            $validated['prerequisite_ids'] ?? []
        );

        DB::transaction(function () use ($course, $validated) {
            $course->update([
                'course_code' => strtoupper(trim($validated['course_code'])),
                'course_title' => trim($validated['course_title']),
                'credit_hours' => $validated['credit_hours'],
            ]);

            $course->departments()->sync($validated['department_ids']);

            $course->prerequisites()->sync(
                $validated['prerequisite_ids'] ?? []
            );
        });

        return response()->json([
            'message' => 'Course updated successfully.',
            'course' => $course->fresh()->load([
                'departments:id,name,code',
                'prerequisites:id,course_code,course_title',
            ]),
        ]);
    }

    public function toggleStatus(Course $course)
    {
        $course->update([
            'is_active' => !$course->is_active,
        ]);

        return response()->json([
            'message' => 'Course status updated successfully.',
            'is_active' => $course->is_active,
        ]);
    }

    private function validatePrerequisites(
        ?int $courseId,
        array $prerequisiteIds
    ): void {
        if ($courseId && in_array($courseId, $prerequisiteIds)) {
            throw ValidationException::withMessages([
                'prerequisite_ids' => 'A course cannot be its own prerequisite.',
            ]);
        }

        foreach ($prerequisiteIds as $prerequisiteId) {
            if ($courseId && $this->createsPrerequisiteCycle(
                $courseId,
                $prerequisiteId
            )) {
                throw ValidationException::withMessages([
                    'prerequisite_ids' => 'This prerequisite would create a circular prerequisite relationship.',
                ]);
            }
        }
    }

    private function createsPrerequisiteCycle(
        int $courseId,
        int $prerequisiteId
    ): bool {
        $visited = [];
        $stack = [$courseId];

        while (!empty($stack)) {
            $currentId = array_pop($stack);

            if ($currentId === $prerequisiteId) {
                return true;
            }

            if (in_array($currentId, $visited)) {
                continue;
            }

            $visited[] = $currentId;

            $nextIds = DB::table('course_prerequisites')
                ->where('course_id', $currentId)
                ->pluck('prerequisite_course_id')
                ->all();

            foreach ($nextIds as $nextId) {
                $stack[] = (int) $nextId;
            }
        }

        return false;
    }
}
