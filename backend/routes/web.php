<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\AdmissionStudentController;
use App\Models\Student;
use App\Models\Faculty;
use App\Models\Course;
use App\Models\Department;
use App\Http\Controllers\Admin\StaffController;
use App\Http\Controllers\Admin\CourseController;
use App\Http\Controllers\Admin\DepartmentController;
use App\Http\Controllers\DepartmentAdmin\CourseOfferingController;
use App\Http\Controllers\DepartmentAdmin\DashboardController;
use App\Http\Controllers\DepartmentAdmin\StudentController;
use App\Http\Controllers\DepartmentAdmin\FacultyController;
use App\Http\Controllers\DepartmentAdmin\CourseController as DepartmentCourseController;
use App\Http\Controllers\DepartmentAdmin\CourseAssignmentController;
Route::middleware('guest')->group(function () {
    Route::get('/', [AuthenticatedSessionController::class, 'create'])
        ->name('login');

    Route::get('/login', [AuthenticatedSessionController::class, 'create'])
        ->name('login.page');

    Route::post('/login', [AuthenticatedSessionController::class, 'store'])
        ->name('login.store');
});
Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

Route::middleware(['auth', 'role:super_admin'])->group(function () {

    // Staff Management API
    Route::get('/admin/staff', [StaffController::class, 'index']);
    Route::post('/admin/staff', [StaffController::class, 'store']);
    Route::put('/admin/staff/{user}', [StaffController::class, 'update']);
    Route::patch('/admin/staff/{user}/status', [StaffController::class, 'toggleStatus']);
    // Course Catalog
    Route::get('/admin/courses', [CourseController::class, 'index']);
    Route::post('/admin/courses', [CourseController::class, 'store']);
    Route::put('/admin/courses/{course}', [CourseController::class, 'update']);
    Route::patch('/admin/course-offerings/{offering}/approve', [
    \App\Http\Controllers\Admin\CourseOfferingController::class,
    'approve'
]);

Route::patch('/admin/course-offerings/{offering}/reject', [
    \App\Http\Controllers\Admin\CourseOfferingController::class,
    'reject'
]);

Route::patch('/admin/course-offerings/{offering}/publish', [
    \App\Http\Controllers\Admin\CourseOfferingController::class,
    'publish'
]);
    Route::patch('/admin/courses/{course}/status', [CourseController::class, 'toggleStatus']);
    // Department Management API
    Route::get('/admin/departments', [DepartmentController::class, 'index']);
    Route::post('/admin/departments', [DepartmentController::class, 'store']);
    Route::put('/admin/departments/{department}', [DepartmentController::class, 'update']);
    Route::patch('/admin/departments/{department}/status', [DepartmentController::class, 'toggleStatus']);
Route::get('/api/admin/course-offerings', [
    \App\Http\Controllers\Admin\CourseOfferingController::class,
    'index'
]);
// Program Management API
Route::post('/admin/departments/{department}/programs', [DepartmentController::class, 'storeProgram']);
Route::put('/admin/programs/{program}', [DepartmentController::class, 'updateProgram']);
Route::patch('/admin/programs/{program}/status', [DepartmentController::class, 'toggleProgramStatus']);
    // Super Admin Dashboard and Pages
    Route::get('/admin/{path?}', function () {

        $recentStudents = Student::with([
            'user:id,name,email',
            'program:id,name,code,department_id',
            'program.department:id,name,code',
        ])
            ->latest('admission_date')
            ->take(5)
            ->get()
            ->map(function ($student) {
                return [
                    'name' => $student->user?->name ?? 'N/A',
                    'id' => $student->student_number,
                    'department' => $student->program?->department?->code ?? 'N/A',
                    'date' => $student->admission_date
                        ? $student->admission_date->format('d M Y')
                        : 'N/A',
                    'status' => $student->status,
                ];
            });

        return Inertia::render('Admin/Dashboard', [
            'statistics' => [
                'totalStudents' => Student::count(),
                'facultyMembers' => \App\Models\User::whereHas('role', function ($query) {
    $query->where('name', 'instructor');
})->count(),
                'activeCourses' => Course::where('is_active', true)->count(),
                'departments' => Department::count(),
            ],
            'recentStudents' => $recentStudents,
        ]);

    })->where('path', '.*');

});



Route::middleware(['auth', 'role:department_admin'])->group(function () {
        // Department Admin Dashboard
   Route::get(
    '/department-admin',
    [DashboardController::class, 'index']
);
Route::get(
    '/department-admin/students',
    [StudentController::class, 'index']
);
Route::get(
    '/department-admin/faculty',
    [FacultyController::class, 'index']
);
Route::get(
    '/department-admin/courses',
    [DepartmentCourseController::class, 'index']
);
    Route::get(
        '/department-admin/course-offerings',
        [CourseOfferingController::class, 'index']
    );
Route::get(
    '/department-admin/course-assignments',
    [CourseAssignmentController::class, 'index']
);
    Route::post(
        '/department-admin/course-offerings',
        [CourseOfferingController::class, 'store']
    );

    Route::post(
        '/department-admin/course-offerings/{offering}/sections',
        [CourseOfferingController::class, 'storeSection']
    );

    Route::put(
        '/department-admin/course-sections/{section}/assignment',
        [CourseOfferingController::class, 'assignInstructor']
    );

    Route::post(
        '/department-admin/course-offerings/{offering}/submit',
        [CourseOfferingController::class, 'submit']
    );

});



Route::middleware(['auth', 'role:admission_officer'])->group(function () {
    Route::get('/admission/{path?}', [AdmissionStudentController::class, 'index'])
        ->where('path', '.*');

    Route::post('/admission/students', [AdmissionStudentController::class, 'store'])
        ->name('admission.students.store');
});

Route::middleware(['auth', 'role:finance_officer'])->group(function () {
    Route::get('/finance/{path?}', fn () => Inertia::render('Finance/Dashboard'))
        ->where('path', '.*');
});

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/faculty/{path?}', fn () => Inertia::render('Faculty/Dashboard'))
        ->where('path', '.*');
});


Route::middleware(['auth', 'role:student'])->group(function () {
    Route::get('/student/{path?}', function () {
        $user = auth()->user();

        $student = $user->student()
            ->with(['program', 'admissionSemester'])
            ->first();

        return Inertia::render('Student/Dashboard', [
            'studentProfile' => [
                'name' => $user->name,
                'student_number' => $student?->student_number,
                'program' => $student?->program?->name,
                'phone' => $student?->phone,
                'email' => $student?->personal_email ?: $user->email,
                'date_of_birth' => $student?->date_of_birth?->format('d F Y'),
                'admission_semester' => $student?->admissionSemester?->name,
                'present_address' => $student?->present_address,
            ],
        ]);
    })->where('path', '.*');
});

