<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\AdmissionStudentController;
Route::middleware('guest')->group(function () {
    Route::get('/', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store'])->name('login.store');
});

Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

Route::middleware(['auth', 'role:super_admin'])->group(function () {
    Route::get('/admin/{path?}', fn () => Inertia::render('Admin/Dashboard'))
        ->where('path', '.*');
});

Route::middleware(['auth', 'role:department_admin'])->group(function () {
    Route::get('/department-admin/{path?}', fn () => Inertia::render('DepartmentAdmin/Dashboard'))
        ->where('path', '.*');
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

