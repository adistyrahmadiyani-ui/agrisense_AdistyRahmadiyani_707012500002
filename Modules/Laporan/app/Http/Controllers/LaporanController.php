<?php

namespace Modules\Laporan\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Laporan\Http\Requests\LaporanRequest;
use Modules\Laporan\Models\Laporan;
use Modules\Sensor\Models\Sensor;

class LaporanController extends Controller
{
    /** Halaman Inertia (kerangka). Datanya dimuat lewat fetch() ke endpoint JSON. */
    public function page(): Response
    {
        return Inertia::render('Laporan::index', [
            'sensors' => Sensor::orderBy('nama_sensor')->get(['id', 'nama_sensor', 'lokasi_lahan']),
        ]);
    }

    /** JSON: petani -> laporan miliknya, admin -> semua laporan. */
    public function index(Request $request): JsonResponse
    {
        $query = Laporan::with(['sensor:id,nama_sensor,lokasi_lahan', 'user:id,name'])->latest();

        if ($request->user()->role !== 'admin') {
            $query->where('user_id', $request->user()->id);
        }

        return response()->json([
            'data' => $query->get()->map->toDashboardArray()->values(),
        ]);
    }

    public function store(LaporanRequest $request): JsonResponse
    {
        $data = $request->validated();
        unset($data['file_bukti']);
        $data['user_id'] = $request->user()->id;

        if ($file = $request->file('file_bukti')) {
            $path = $file->store('bukti', 'public');

            if ($path === false) {
                throw new RuntimeException('File bukti gagal disimpan.');
            }

            $data['file_bukti'] = $path;
            $data['nama_file']  = $file->getClientOriginalName();
        }

        $laporan = Laporan::create($data)->load(['sensor:id,nama_sensor,lokasi_lahan', 'user:id,name']);

        return response()->json([
            'message' => 'Laporan berhasil dikirim.',
            'data'    => $laporan->toDashboardArray(),
        ], 201);
    }

    public function update(LaporanRequest $request, Laporan $laporan): JsonResponse
    {
        abort_unless($laporan->user_id === $request->user()->id, 403, 'Anda hanya dapat mengubah laporan milik sendiri.');

        $data = $request->validated();
        unset($data['file_bukti']);
        $previousFile = $laporan->file_bukti;

        if ($file = $request->file('file_bukti')) {
            $path = $file->store('bukti', 'public');

            if ($path === false) {
                throw new RuntimeException('File bukti gagal disimpan.');
            }

            $data['file_bukti'] = $path;
            $data['nama_file']  = $file->getClientOriginalName();
        }

        $laporan->update($data);

        if ($file && $previousFile) {
            Storage::disk('public')->delete($previousFile);
        }

        $laporan->load(['sensor:id,nama_sensor,lokasi_lahan', 'user:id,name']);

        return response()->json([
            'message' => 'Laporan berhasil diperbarui.',
            'data'    => $laporan->toDashboardArray(),
        ]);
    }

    public function destroy(Request $request, Laporan $laporan): JsonResponse
    {
        $user = $request->user();

        abort_unless(
            $user->role === 'admin' || $laporan->user_id === $user->id,
            403,
            'Anda hanya dapat menghapus laporan milik sendiri.'
        );

        if ($laporan->file_bukti) {
            Storage::disk('public')->delete($laporan->file_bukti);
        }
        $laporan->delete();

        return response()->json(['message' => 'Laporan berhasil dihapus.']);
    }
}
