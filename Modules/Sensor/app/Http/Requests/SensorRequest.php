<?php

namespace Modules\Sensor\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\Sensor\Models\Sensor;

class SensorRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->role === 'admin';
    }

    public function rules(): array
    {
        return [
            'nama_sensor'  => ['required', 'string', 'max:255'],
            'jenis_sensor' => ['required', Rule::in(Sensor::JENIS)],
            'lokasi_lahan' => ['required', 'string', 'max:255'],
            'deskripsi'    => ['nullable', 'string'],
            'ambang_batas' => ['nullable', 'integer'],
        ];
    }

    public function messages(): array
    {
        return [
            'nama_sensor.required'  => 'Nama sensor wajib diisi.',
            'jenis_sensor.required' => 'Jenis sensor wajib dipilih.',
            'jenis_sensor.in'       => 'Jenis sensor tidak valid.',
            'lokasi_lahan.required' => 'Lokasi lahan wajib diisi.',
            'ambang_batas.integer'  => 'Ambang batas harus berupa angka bulat.',
        ];
    }
}
