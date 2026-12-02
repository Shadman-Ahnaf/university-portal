<?php

namespace App\Console\Commands;

use App\Models\Role;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreateSuperAdmin extends Command
{
    protected $signature = 'app:create-super-admin';

    protected $description = 'Create the initial Super Admin account';

    public function handle(): int
    {
        $role = Role::where('name', 'super_admin')->first();

        if (!$role) {
            $this->error('Super Admin role does not exist. Run the role seeder first.');
            return self::FAILURE;
        }

        $name = $this->ask('Super Admin name');
        $email = $this->ask('Super Admin email');

        if (User::where('email', $email)->exists()) {
            $this->error('This email is already registered.');
            return self::FAILURE;
        }

        $password = $this->secret('Super Admin password');

        if (strlen($password) < 8) {
            $this->error('Password must contain at least 8 characters.');
            return self::FAILURE;
        }

        User::create([
            'name' => $name,
            'email' => $email,
            'password' => Hash::make($password),
            'role_id' => $role->id,
            'is_active' => true,
        ]);

        $this->info('Super Admin account created successfully.');

        return self::SUCCESS;
    }
}