<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole = Role::where('name', 'admin')->firstOrFail();
        $baristaRole = Role::where('name', 'barista')->firstOrFail();

        User::firstOrCreate(
            ['email' => 'admin@dyslowkan.id'],
            [
                'role_id' => $adminRole->id,
                'name' => 'Admin DySlowkan',
                'password' => Hash::make('password123'),
            ]
        );

        User::firstOrCreate(
            ['email' => 'barista@dyslowkan.id'],
            [
                'role_id' => $baristaRole->id,
                'name' => 'Barista DySlowkan',
                'password' => Hash::make('password123'),
            ]
        );
    }
}
