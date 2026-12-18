<?php

namespace Modules\Laporan\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Modules\Laporan\Models\Laporan;

class LaporanRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();
        $laporan = $this->route('laporan');

        return $user?->role === 'petani'
            && (! $laporan instanceof Laporan || $laporan->user_id === $user->id);
    }

    public function rules(): array
    {
        return [
            'sensor_id' => ['required', 'integer', 'exists:sensors,id'],
            'deskripsi_laporan' => ['required', 'string'],
            'file_bukti' => [
                'nullable',
                'file',
                'mimes:jpg,jpeg,png,pdf',
                'extensions:jpg,jpeg,png,pdf',
                'max:2048',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'sensor_id.required' => 'Sensor wajib dipilih.',
            'sensor_id.exists' => 'Sensor yang dipilih tidak tersedia.',
            'deskripsi_laporan.required' => 'Deskripsi laporan wajib diisi.',
            'file_bukti.mimes' => 'File bukti harus berformat JPG, JPEG, PNG, atau PDF.',
            'file_bukti.extensions' => 'File bukti harus berformat JPG, JPEG, PNG, atau PDF.',
            'file_bukti.max' => 'Ukuran file bukti maksimal 2 MB.',
        ];
    }
}
