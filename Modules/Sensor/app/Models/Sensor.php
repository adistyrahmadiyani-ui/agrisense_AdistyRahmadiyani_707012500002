<?php

namespace Modules\Sensor\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Modules\Laporan\Models\Laporan;

class Sensor extends Model
{
    protected $table = 'sensors';

    protected $fillable = [
        'nama_sensor',
        'jenis_sensor',
        'lokasi_lahan',
        'deskripsi',
        'ambang_batas',
    ];

    protected $casts = [
        'ambang_batas' => 'integer',
    ];

    public const JENIS = ['Kelembapan Tanah', 'Suhu', 'pH', 'Curah Hujan'];

    /**
     * @return HasMany<Laporan, $this>
     */
    public function laporans(): HasMany
    {
        return $this->hasMany(Laporan::class);
    }
}
