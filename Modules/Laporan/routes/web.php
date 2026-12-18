<?php

use Illuminate\Support\Facades\Route;
use Modules\Laporan\Http\Controllers\LaporanController;

Route::middleware(['auth', 'verified'])->prefix('laporan')->name('laporan.')->group(function () {
    Route::get('/', [LaporanController::class, 'page'])->name('index');          // halaman React
    Route::get('data', [LaporanController::class, 'index'])->name('data');       // JSON

    // Petani: tambah & ubah laporan miliknya
    Route::middleware('role:petani')->group(function () {
        Route::post('/', [LaporanController::class, 'store'])->name('store');
        // FormData + file tidak bisa memakai PUT langsung -> POST dengan _method=PUT
        Route::put('{laporan}', [LaporanController::class, 'update'])->name('update');
    });

    // Petani (miliknya) & admin (semua): hapus -> dicek di controller
    Route::delete('{laporan}', [LaporanController::class, 'destroy'])->name('destroy');
});
