<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Modules\Sensor\Models\Sensor;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // role tidak masuk $fillable (aman dari mass-assignment), jadi pakai unguarded
        User::unguarded(function () {
            User::updateOrCreate(
                ['email' => 'admin@agrisense.id'],
                ['name' => 'Admin Dinas Pertanian', 'password' => Hash::make('password'), 'role' => 'admin', 'email_verified_at' => now()]
            );
            User::updateOrCreate(
                ['email' => 'petani@agrisense.test'],
                ['name' => 'Petani Lembang', 'password' => Hash::make('password'), 'role' => 'petani', 'email_verified_at' => now()]
            );
        });

        // Data contoh sensor
        $contoh = [
            ['Sensor Kelembapan A1', 'kelembapan tanah', 'Lahan Lembang Blok A', 'Memantau kelembapan tanah kebun sayur.', 40],
            ['Sensor Suhu B2',       'suhu',             'Lahan Pangalengan',    'Suhu udara area kebun teh.',            35],
            ['Sensor pH C3',         'pH',               'Lahan Ciwidey',        null,                                     7],
            ['Sensor Hujan D4',      'curah hujan',      'Lahan Cimenyan',       'Curah hujan harian (mm).',              50],
        ];
        foreach ($contoh as [$nama, $jenis, $lokasi, $desk, $batas]) {
            Sensor::firstOrCreate(['nama_sensor' => $nama], [
                'jenis_sensor' => $jenis, 'lokasi_lahan' => $lokasi, 'deskripsi' => $desk, 'ambang_batas' => $batas,
            ]);
        }
    }
}
