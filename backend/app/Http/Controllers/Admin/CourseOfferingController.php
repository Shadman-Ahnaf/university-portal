<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CourseOffering;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CourseOfferingController extends Controller
{
    /**
     * List course offerings for Super Admin review.
     */
    public function index(Request $request)
    {
        $offerings = CourseOffering::with([
            'course:id,course_code,course_title,credit_hours,course_type',
            'department:id,name,code',
            'semester:id,name,academic_year_id',
            'semester.academicYear:id,name',
            'creator:id,name',
            'reviewer:id,name',
            'sections' => function ($query) {
                $query->with([
                    'assignments.faculty.user:id,name,email',
                    'classRoutines',
                ]);
            },
        ])
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->status);
            })
            ->latest('submitted_at')
            ->get();

        return response()->json([
            'offerings' => $offerings,
            'statistics' => [
                'total' => CourseOffering::count(),
                'submitted' => CourseOffering::where('status', 'submitted')->count(),
                'approved' => CourseOffering::where('status', 'approved')->count(),
                'rejected' => CourseOffering::where('status', 'rejected')->count(),
                'published' => CourseOffering::where('status', 'published')->count(),
            ],
        ]);
    }

    /**
     * Approve a submitted course offering.
     */
    public function approve(CourseOffering $offering)
    {
        abort_unless(
            $offering->status === 'submitted',
            422,
            'Only submitted offerings can be approved.'
        );

        $offering->update([
            'status' => 'approved',
            'reviewed_by' => auth()->id(),
            'reviewed_at' => now(),
            'review_note' => null,
        ]);

        return response()->json([
            'message' => 'Course offering approved successfully.',
            'offering' => $offering->fresh(),
        ]);
    }

    /**
     * Reject a submitted course offering with a review note.
     */
    public function reject(Request $request, CourseOffering $offering)
    {
        abort_unless(
            $offering->status === 'submitted',
            422,
            'Only submitted offerings can be rejected.'
        );

        $validated = $request->validate([
            'review_note' => ['required', 'string', 'min:5', 'max:2000'],
        ]);

        $offering->update([
            'status' => 'rejected',
            'reviewed_by' => auth()->id(),
            'reviewed_at' => now(),
            'review_note' => $validated['review_note'],
        ]);

        return response()->json([
            'message' => 'Course offering rejected successfully.',
            'offering' => $offering->fresh(),
        ]);
    }

    /**
     * Manually publish an approved course offering.
     */
    public function publish(CourseOffering $offering)
    {
        abort_unless(
            $offering->status === 'approved',
            422,
            'Only approved offerings can be published.'
        );

        $offering->update([
            'status' => 'published',
            'published_at' => now(),
        ]);

        return response()->json([
            'message' => 'Course offering published successfully.',
            'offering' => $offering->fresh(),
        ]);
    }
}
