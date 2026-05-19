<?php

use Illuminate\Support\Facades\Route;

// Kita membuat jalur bernama 'biodata' dengan metode GET
Route::get('/biodata', function () {
    return response()->json([
        'nama' => 'Programmer Keren',
        'kelas' => 'Belajar API Laravel',
        'status' => 'Aktif'
    ]);
});