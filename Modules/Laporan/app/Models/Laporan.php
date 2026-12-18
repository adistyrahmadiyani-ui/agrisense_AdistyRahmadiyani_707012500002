<?php

namespace Modules\Laporan\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\Sensor\Models\Sensor;

class Laporan extends Model
{
    protected $table = 'laporans';

    protected $fillable = [
        'user_id',
        'sensor_id',
        'deskripsi_laporan',
        'file_bukti',
        'nama_file',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function sensor(): BelongsTo
    {
        return $this->belongsTo(Sensor::class);
    }

    /** Format array untuk dikirim sebagai JSON / props React. */
    public function toDashboardArray(): array
    {
        return [
            'id'                => $this->id,
            'sensor_id'         => $this->sensor_id,
            'sensor'            => $this->sensor?->only(['id', 'nama_sensor', 'lokasi_lahan']),
            'user'              => $this->user?->only(['id', 'name']),
            'deskripsi_laporan' => $this->deskripsi_laporan,
            'nama_file'         => $this->nama_file,
            'url_bukti'         => $this->file_bukti ? '/storage/'.$this->file_bukti : null,
            'created_at'        => $this->created_at?->format('d M Y H:i'),
        ];
    }
}
