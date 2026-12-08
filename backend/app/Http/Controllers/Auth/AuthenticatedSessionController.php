<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthenticatedSessionController extends Controller
{
public function create()
{
    if (Auth::check()) {
        $user = Auth::user();

        $dashboards = [
            'super_admin' => '/admin',
            'department_admin' => '/department-admin',
            'admission_officer' => '/admission',
            'finance_officer' => '/finance',
            'instructor' => '/faculty',
            'student' => '/student',
        ];

        $role = $user->role?->name;

        if ($user->is_active && isset($dashboards[$role])) {
            return redirect($dashboards[$role]);
        }

        Auth::logout();
    }

    return Inertia::render('Auth/Login');
}
    public function store(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        if (!Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()->withErrors([
                'email' => 'Invalid email or password.',
            ])->onlyInput('email');
        }

        $request->session()->regenerate();

        $user = $request->user();

        if (!$user->is_active) {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return back()->withErrors([
                'email' => 'Your account is inactive. Contact the administrator.',
            ])->onlyInput('email');
        }

        $role = $user->role?->name;

        $dashboards = [
            'super_admin' => '/admin',
            'department_admin' => '/department-admin',
            'admission_officer' => '/admission',
            'finance_officer' => '/finance',
            'instructor' => '/faculty',
            'student' => '/student',
        ];

        if (!isset($dashboards[$role])) {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return back()->withErrors([
                'email' => 'Your account does not have a valid role.',
            ])->onlyInput('email');
        }

        return redirect($dashboards[$role]);
    }

    public function destroy(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}