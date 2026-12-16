<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user();

        $department = $user
            ?->departmentAssignments()
            ->with('department')
            ->first()
            ?->department;

        return [
            ...parent::share($request),

            'auth' => [
                'user' => $user,
            ],

            'department' => $department ? [
                'id' => $department->id,
                'name' => $department->name,
                'code' => $department->code,
            ] : null,
        ];
    }
}
