<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoAccountsSeeder extends Seeder
{
    public function run(): void
    {
        $accounts = [
            ['name' => 'Super Admin', 'email' => 'superadmin@university.test', 'role' => 'super_admin'],
            ['name' => 'Department Admin', 'email' => 'department@university.test', 'role' => 'department_admin'],
            ['name' => 'Admission Officer', 'email' => 'admission@university.test', 'role' => 'admission_officer'],
            ['name' => 'Finance Officer', 'email' => 'finance@university.test', 'role' => 'finance_officer'],
            ['name' => 'Instructor', 'email' => 'instructor@university.test', 'role' => 'instructor'],
            ['name' => 'Student', 'email' => 'student@university.test', 'role' => 'student'],
        ];

        foreach ($accounts as $account) {
            $role = Role::where('name', $account['role'])->firstOrFail();

            User::updateOrCreate(
                ['email' => $account['email']],
                [
                    'name' => $account['name'],
                    'password' => Hash::make('Portal@2026'),
                    'role_id' => $role->id,
                    'is_active' => true,
                ]
            );
        }

        $this->command->info('Six demo accounts created successfully.');
    }
}