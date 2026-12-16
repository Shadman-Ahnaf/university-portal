<?php

namespace App\Http\Controllers\DepartmentAdmin;

use App\Http\Controllers\Controller;
use App\Models\DepartmentUserAssignment;
use App\Models\Faculty;

class FacultyController extends Controller
{
    public function index()
    {
        $assignment = DepartmentUserAssignment::with('department')
            ->where('user_id', auth()->id())
            ->firstOrFail();

        $faculty = Faculty::with('user:id,name,email')
            ->where('department_id', $assignment->department_id)
            ->latest()
            ->get()
            ->map(function ($member) {
                return [
                    'id' => $member->id,
                    'faculty_number' => $member->faculty_number,
                    'name' => $member->user->name,
                    'email' => $member->user->email,
                    'designation' => $member->designation,
                    'phone' => $member->phone,
                    'employment_status' => $member->employment_status,
                ];
            });

        return response()->json([
            'department' => [
                'id' => $assignment->department->id,
                'name' => $assignment->department->name,
                'code' => $assignment->department->code,
            ],
            'faculty' => $faculty,
            'total_faculty' => $faculty->count(),
        ]);
    }
}