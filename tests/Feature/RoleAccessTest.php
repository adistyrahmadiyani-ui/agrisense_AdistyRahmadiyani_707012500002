<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('petani tidak bisa membuka halaman tambah sensor (403)', function () {
    $petani = User::factory()->create(['role' => 'petani']);

    $this->actingAs($petani)->get('/sensor/create')->assertForbidden();
});

test('admin bisa membuka halaman tambah sensor', function () {
    $admin = User::factory()->create(['role' => 'admin']);

    $this->actingAs($admin)
        ->get('/sensor/create')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('Sensor::create'));
});

test('farmers can view sensors with their shared role prop', function () {
    $petani = User::factory()->create(['role' => 'petani']);

    $this->actingAs($petani)
        ->get('/sensor')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Sensor::index')
            ->where('auth.role', 'petani'),
        );
});

test('tamu diarahkan ke login', function () {
    $this->get('/sensor')->assertRedirect('/login');
});
