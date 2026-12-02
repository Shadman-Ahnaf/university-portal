<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            [
                'name' => 'super_admin',
                'description' => 'Full system access and administration.',
            ],
            [
                'name' => 'department_admin',
                'description' => 'Manages assigned department operations.',
            ],
            [
                'name' => 'admission_officer',
                'description' => 'Manages student admission and records.',
            ],
            [
                'name' => 'finance_officer',
                'description' => 'Manages university fee structures.',
            ],
            [
                'name' => 'instructor',
                'description' => 'Manages assigned courses and submits grades.',
            ],
            [
                'name' => 'student',
                'description' => 'Accesses personal academic information.',
            ],
        ];

        foreach ($roles as $role) {
            Role::updateOrCreate(
                ['name' => $role['name']],
                ['description' => $role['description']]
            );
        }
    }
}
