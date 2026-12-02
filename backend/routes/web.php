<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware('guest')->group(function () {
    Route::get('/', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store'])->name('login.store');
});

Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

Route::middleware(['auth', 'role:super_admin'])->group(function () {
    Route::get('/admin', fn () => Inertia::render('Dashboard/Index', ['role' => 'Super Admin']));
});

Route::middleware(['auth', 'role:department_admin'])->group(function () {
    Route::get('/department-admin', fn () => Inertia::render('Dashboard/Index', ['role' => 'Department Admin']));
});

Route::middleware(['auth', 'role:admission_officer'])->group(function () {
    Route::get('/admission', fn () => Inertia::render('Dashboard/Index', ['role' => 'Admission Officer']));
});

Route::middleware(['auth', 'role:finance_officer'])->group(function () {
    Route::get('/finance', fn () => Inertia::render('Dashboard/Index', ['role' => 'Finance Officer']));
});

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/faculty', fn () => Inertia::render('Dashboard/Index', ['role' => 'Instructor']));
});

Route::middleware(['auth', 'role:student'])->group(function () {
    Route::get('/student', fn () => Inertia::render('Dashboard/Index', ['role' => 'Student']));
});