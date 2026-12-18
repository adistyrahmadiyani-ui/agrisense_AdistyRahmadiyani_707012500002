<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Laporan\Models\Laporan;
use Modules\Sensor\Models\Sensor;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        $query = Laporan::with(['sensor:id,nama_sensor,lokasi_lahan', 'user:id,name'])->latest();
        $sensorSummary = Sensor::query()
            ->select('jenis_sensor', DB::raw('COUNT(*) as total'))
            ->groupBy('jenis_sensor')
            ->orderBy('jenis_sensor')
            ->get();

        if ($user->role === 'admin') {
            return Inertia::render('dashboard', [
                'stats' => [
                    'sensors' => Sensor::count(),
                    'laporans' => Laporan::count(),
                ],
                'sensorSummary' => $sensorSummary,
                'sensors' => Sensor::latest()
                    ->take(5)
                    ->get(['id', 'nama_sensor', 'jenis_sensor', 'lokasi_lahan', 'ambang_batas']),
                'laporans' => $query->take(5)->get()->map->toDashboardArray(),
            ]);
        }

        $myLaporansQuery = (clone $query)->where('user_id', $user->id);

        return Inertia::render('dashboard', [
            'stats' => [
                'sensors' => Sensor::count(),
                'myLaporans' => (clone $myLaporansQuery)->count(),
            ],
            'sensorSummary' => $sensorSummary,
            'sensors' => Sensor::latest()
                ->take(6)
                ->get(['id', 'nama_sensor', 'jenis_sensor', 'lokasi_lahan', 'ambang_batas']),
            'laporans' => $myLaporansQuery->take(5)->get()->map->toDashboardArray(),
        ]);
    }
}
