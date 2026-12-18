<?php

use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Modules\Laporan\Models\Laporan;
use Modules\Sensor\Models\Sensor;

test('the laporan module page resolves from its HMVC page directory', function () {
    $petani = User::factory()->create(['role' => 'petani']);

    $this->actingAs($petani)
        ->get('/laporan')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('Laporan::index'));
});

test('farmers can submit a report with a public proof file', function () {
    Storage::fake('public');

    $petani = User::factory()->create(['role' => 'petani']);
    $sensor = Sensor::create([
        'nama_sensor' => 'Sensor A',
        'jenis_sensor' => 'suhu',
        'lokasi_lahan' => 'Lahan A',
    ]);

    $response = $this->actingAs($petani)->post('/laporan', [
        'sensor_id' => $sensor->id,
        'deskripsi_laporan' => 'Suhu tidak berubah sejak pagi.',
        'file_bukti' => UploadedFile::fake()->create('bukti.pdf', 12, 'application/pdf'),
        'user_id' => 999,
    ]);

    $response
        ->assertCreated()
        ->assertJsonPath('data.user.id', $petani->id);

    $laporan = Laporan::firstOrFail();

    expect($laporan->user_id)->toBe($petani->id);
    Storage::disk('public')->assertExists($laporan->file_bukti);
});

test('farmers only receive their own reports from the JSON endpoint', function () {
    $petani = User::factory()->create(['role' => 'petani']);
    $otherPetani = User::factory()->create(['role' => 'petani']);
    $sensor = Sensor::create([
        'nama_sensor' => 'Sensor A',
        'jenis_sensor' => 'suhu',
        'lokasi_lahan' => 'Lahan A',
    ]);
    $ownReport = Laporan::create([
        'user_id' => $petani->id,
        'sensor_id' => $sensor->id,
        'deskripsi_laporan' => 'Laporan milik sendiri.',
    ]);
    Laporan::create([
        'user_id' => $otherPetani->id,
        'sensor_id' => $sensor->id,
        'deskripsi_laporan' => 'Laporan petani lain.',
    ]);

    $this->actingAs($petani)
        ->getJson('/laporan/data')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $ownReport->id);
});

test('farmers cannot update another farmer report', function () {
    $petani = User::factory()->create(['role' => 'petani']);
    $otherPetani = User::factory()->create(['role' => 'petani']);
    $sensor = Sensor::create([
        'nama_sensor' => 'Sensor A',
        'jenis_sensor' => 'suhu',
        'lokasi_lahan' => 'Lahan A',
    ]);
    $laporan = Laporan::create([
        'user_id' => $otherPetani->id,
        'sensor_id' => $sensor->id,
        'deskripsi_laporan' => 'Deskripsi awal.',
    ]);

    $this->actingAs($petani)
        ->post("/laporan/{$laporan->id}", [
            '_method' => 'PUT',
            'sensor_id' => $sensor->id,
            'deskripsi_laporan' => 'Perubahan tidak sah.',
        ])
        ->assertForbidden();

    expect($laporan->refresh()->deskripsi_laporan)->toBe('Deskripsi awal.');
});

test('farmers can update their own reports without replacing the proof', function () {
    $petani = User::factory()->create(['role' => 'petani']);
    $sensor = Sensor::create([
        'nama_sensor' => 'Sensor A',
        'jenis_sensor' => 'suhu',
        'lokasi_lahan' => 'Lahan A',
    ]);
    $laporan = Laporan::create([
        'user_id' => $petani->id,
        'sensor_id' => $sensor->id,
        'deskripsi_laporan' => 'Deskripsi awal.',
        'file_bukti' => 'bukti/lama.pdf',
        'nama_file' => 'lama.pdf',
    ]);

    $this->actingAs($petani)
        ->withHeader('Accept', 'application/json')
        ->post("/laporan/{$laporan->id}", [
            '_method' => 'PUT',
            'sensor_id' => $sensor->id,
            'deskripsi_laporan' => 'Deskripsi diperbarui.',
        ])
        ->assertOk()
        ->assertJsonPath('data.deskripsi_laporan', 'Deskripsi diperbarui.');

    expect($laporan->refresh()->deskripsi_laporan)->toBe('Deskripsi diperbarui.');
    expect($laporan->file_bukti)->toBe('bukti/lama.pdf');
});

test('farmers can delete their own report and stored proof', function () {
    Storage::fake('public');

    $petani = User::factory()->create(['role' => 'petani']);
    $sensor = Sensor::create([
        'nama_sensor' => 'Sensor A',
        'jenis_sensor' => 'suhu',
        'lokasi_lahan' => 'Lahan A',
    ]);
    $path = 'bukti/hapus.pdf';
    Storage::disk('public')->put($path, '%PDF-1.4');
    $laporan = Laporan::create([
        'user_id' => $petani->id,
        'sensor_id' => $sensor->id,
        'deskripsi_laporan' => 'Laporan yang dihapus.',
        'file_bukti' => $path,
        'nama_file' => 'hapus.pdf',
    ]);

    $this->actingAs($petani)
        ->deleteJson("/laporan/{$laporan->id}")
        ->assertOk()
        ->assertJsonPath('message', 'Laporan berhasil dihapus.');

    $this->assertDatabaseMissing('laporans', ['id' => $laporan->id]);
    Storage::disk('public')->assertMissing($path);
});

test('farmers cannot delete another farmer report', function () {
    $petani = User::factory()->create(['role' => 'petani']);
    $otherPetani = User::factory()->create(['role' => 'petani']);
    $sensor = Sensor::create([
        'nama_sensor' => 'Sensor A',
        'jenis_sensor' => 'suhu',
        'lokasi_lahan' => 'Lahan A',
    ]);
    $laporan = Laporan::create([
        'user_id' => $otherPetani->id,
        'sensor_id' => $sensor->id,
        'deskripsi_laporan' => 'Laporan petani lain.',
    ]);

    $this->actingAs($petani)
        ->deleteJson("/laporan/{$laporan->id}")
        ->assertForbidden();

    $this->assertModelExists($laporan);
});

test('admins can see reports from every farmer', function () {
    $admin = User::factory()->create(['role' => 'admin']);
    $petani = User::factory()->create(['role' => 'petani']);
    $otherPetani = User::factory()->create(['role' => 'petani']);
    $sensor = Sensor::create([
        'nama_sensor' => 'Sensor A',
        'jenis_sensor' => 'suhu',
        'lokasi_lahan' => 'Lahan A',
    ]);
    Laporan::create([
        'user_id' => $petani->id,
        'sensor_id' => $sensor->id,
        'deskripsi_laporan' => 'Laporan satu.',
    ]);
    Laporan::create([
        'user_id' => $otherPetani->id,
        'sensor_id' => $sensor->id,
        'deskripsi_laporan' => 'Laporan dua.',
    ]);

    $this->actingAs($admin)
        ->getJson('/laporan/data')
        ->assertOk()
        ->assertJsonCount(2, 'data');
});

test('report proofs reject unsupported filename extensions', function () {
    $petani = User::factory()->create(['role' => 'petani']);
    $sensor = Sensor::create([
        'nama_sensor' => 'Sensor A',
        'jenis_sensor' => 'suhu',
        'lokasi_lahan' => 'Lahan A',
    ]);

    $this->actingAs($petani)
        ->withHeader('Accept', 'application/json')
        ->post('/laporan', [
            'sensor_id' => $sensor->id,
            'deskripsi_laporan' => 'Laporan dengan ekstensi tidak valid.',
            'file_bukti' => UploadedFile::fake()->create('bukti.exe', 12, 'application/pdf'),
        ])
        ->assertUnprocessable()
        ->assertJsonPath('errors.file_bukti.0', 'File bukti harus berformat JPG, JPEG, PNG, atau PDF.');
});

test('report proofs larger than two megabytes are rejected', function () {
    $petani = User::factory()->create(['role' => 'petani']);
    $sensor = Sensor::create([
        'nama_sensor' => 'Sensor A',
        'jenis_sensor' => 'suhu',
        'lokasi_lahan' => 'Lahan A',
    ]);

    $this->actingAs($petani)
        ->postJson('/laporan', [
            'sensor_id' => $sensor->id,
            'deskripsi_laporan' => 'Laporan dengan bukti terlalu besar.',
            'file_bukti' => UploadedFile::fake()->create('besar.pdf', 2049, 'application/pdf'),
        ])
        ->assertUnprocessable()
        ->assertJsonPath('errors.file_bukti.0', 'Ukuran file bukti maksimal 2 MB.');
});
