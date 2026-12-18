import { Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

import { Field, inputClass } from '@/components/agrisense/ui';
import { Button } from '@/components/ui/button';
import {
    index as sensorsIndex,
    store as storeSensor,
    update as updateSensor,
} from '@/routes/sensor';

export type SensorData = {
    id: number;
    nama_sensor: string;
    jenis_sensor: string;
    lokasi_lahan: string;
    deskripsi: string | null;
    ambang_batas: number | null;
};

type FormData = {
    nama_sensor: string;
    jenis_sensor: string;
    lokasi_lahan: string;
    deskripsi: string;
    ambang_batas: string;
};

export default function SensorForm({
    sensor,
    jenisOptions,
}: {
    sensor?: SensorData;
    jenisOptions: string[];
}) {
    const form = useForm<FormData>({
        nama_sensor: sensor?.nama_sensor ?? '',
        jenis_sensor: sensor?.jenis_sensor ?? '',
        lokasi_lahan: sensor?.lokasi_lahan ?? '',
        deskripsi: sensor?.deskripsi ?? '',
        ambang_batas: sensor?.ambang_batas?.toString() ?? '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (sensor) form.put(updateSensor.url({ sensor: sensor.id }));
        else form.post(storeSensor.url());
    };

    return (
        <form onSubmit={submit} className="space-y-5" noValidate>
            <Field label="Nama sensor" error={form.errors.nama_sensor}>
                <input
                    className={inputClass}
                    value={form.data.nama_sensor}
                    onChange={(e) =>
                        form.setData('nama_sensor', e.target.value)
                    }
                />
            </Field>

            <Field label="Jenis sensor" error={form.errors.jenis_sensor}>
                <select
                    className={inputClass}
                    value={form.data.jenis_sensor}
                    onChange={(e) =>
                        form.setData('jenis_sensor', e.target.value)
                    }
                >
                    <option value="">Pilih jenis sensor</option>
                    {jenisOptions.map((j) => (
                        <option key={j} value={j}>
                            {j}
                        </option>
                    ))}
                </select>
            </Field>

            <Field label="Lokasi lahan" error={form.errors.lokasi_lahan}>
                <input
                    className={inputClass}
                    value={form.data.lokasi_lahan}
                    onChange={(e) =>
                        form.setData('lokasi_lahan', e.target.value)
                    }
                />
            </Field>

            <Field
                label="Ambang batas (angka)"
                error={form.errors.ambang_batas}
            >
                <input
                    className={inputClass}
                    inputMode="numeric"
                    value={form.data.ambang_batas}
                    onChange={(e) =>
                        form.setData('ambang_batas', e.target.value)
                    }
                />
            </Field>

            <Field label="Deskripsi" error={form.errors.deskripsi}>
                <textarea
                    rows={4}
                    className={inputClass}
                    value={form.data.deskripsi}
                    onChange={(e) => form.setData('deskripsi', e.target.value)}
                />
            </Field>

            <div className="flex flex-wrap gap-3">
                <Button
                    type="submit"
                    disabled={form.processing}
                    className="bg-green-700 text-white hover:bg-green-800"
                >
                    {form.processing ? 'Menyimpan…' : 'Simpan sensor'}
                </Button>
                <Button asChild variant="outline">
                    <Link href={sensorsIndex.url()}>Batal</Link>
                </Button>
            </div>
        </form>
    );
}
