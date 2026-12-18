<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('registration page is available', function () {
    $this->get('/register')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('auth/register'));
});

test('new registrations receive the farmer role even if a role is submitted', function () {
    $response = $this->post('/register', [
        'name' => 'New Farmer',
        'email' => 'farmer@example.test',
        'password' => 'Strong-Pass123!',
        'password_confirmation' => 'Strong-Pass123!',
        'role' => 'admin',
    ]);

    $response->assertRedirect(route('dashboard', absolute: false));

    $user = User::where('email', 'farmer@example.test')->firstOrFail();

    expect($user->role)->toBe('petani');
    $this->assertAuthenticatedAs($user);
});
