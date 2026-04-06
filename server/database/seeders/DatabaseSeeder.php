<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Membuat Akun Admin Luxury
        User::updateOrCreate(
            ['email' => 'admin@dyola.com'], // Ganti dengan email admin pilihanmu
            [
                'name' => 'Super Admin Dyola',
                'password' => Hash::make('password123'),
                'role' => 'admin', // Role admin agar masuk ke Dashboard Hitam
            ]
        );

        // 2. Membuat Akun User Biasa (Client Area)
        User::updateOrCreate(
            ['email' => 'user@gmail.com'], // Ganti dengan email user pilihanmu
            [
                'name' => 'Client Executive',
                'password' => Hash::make('password123'),
                'role' => 'user', // Role user agar masuk ke halaman Home/Katalog
            ]
        );
    }
}
