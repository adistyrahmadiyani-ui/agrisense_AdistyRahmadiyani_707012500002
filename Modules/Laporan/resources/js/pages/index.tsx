import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';

import ConfirmDialog from '@/components/agrisense/confirm-dialog';
import { Card, Field, inputClass } from '@/components/agrisense/ui';
import { Button } from '@/components/ui/button';
import { useAgri } from '@/hooks/use-agrisense';
import AgrisenseLayout from '@/layouts/agrisense-layout';
import {
    data as laporanData,
    destroy as destroyLaporan,
    store as storeLaporan,
    update as updateLaporan,
} from '@/routes/laporan';

type SensorOpt = { id: number; nama_sensor: string; lokasi_lahan: string };
type Laporan = {
    id: number;
    sensor_id: number;
    sensor: SensorOpt | null;
    user: { id: number; name: string } | null;
    deskripsi_laporan: string;
    nama_file: string | null;
    url_bukti: string | null;
    created_at: string;
};
type Errors = Record<string, string[]>;
type ApiErrorBody = { message?: string; errors?: Errors };

class ApiError extends Error {
    constructor(
        readonly status: number,
        readonly body: ApiErrorBody,
    ) {
        super(body.message ?? `Permintaan gagal (HTTP ${status}).`);
    }
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseApiErrorBody(value: unknown): ApiErrorBody {
    if (!isRecord(value)) return {};

    const errors = value.errors;
    const validErrors =
        isRecord(errors) &&
        Object.values(errors).every(
            (messages) =>
                Array.isArray(messages) &&
                messages.every((message) => typeof message === 'string'),
        );

    return {
        message: typeof value.message === 'string' ? value.message : undefined,
        errors: validErrors ? (errors as Errors) : undefined,
    };
}

const xsrf = () => {
    const m = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : '';
};

async function api<T>(url: string, init: RequestInit = {}): Promise<T> {
    const headers = new Headers(init.headers);
    headers.set('Accept', 'application/json');
    headers.set('X-Requested-With', 'XMLHttpRequest');
    headers.set('X-XSRF-TOKEN', xsrf());

    const response = await fetch(url, {
        credentials: 'same-origin',
        ...init,
        headers,
    });

    if (!response.headers.get('content-type')?.includes('application/json')) {
        const message = `Server mengirim respons non-JSON (HTTP ${response.status}).`;

        if (!response.ok) {
            throw new ApiError(response.status, { message });
        }

        throw new Error(message);
    }

    let body: unknown;

    try {
        body = await response.json();
    } catch (error) {
        throw new Error('Server mengirim JSON yang tidak valid.', {
            cause: error,
        });
    }

    if (!response.ok) {
        throw new ApiError(response.status, parseApiErrorBody(body));
    }

    return body as T;
}

export default function Index({ sensors }: { sensors: SensorOpt[] }) {
    const { isAdmin } = useAgri();

    const [items, setItems] = useState<Laporan[]>([]);
    const [loadingList, setLoadingList] = useState(true);
    const [saving, setSaving] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [sensorId, setSensorId] = useState('');
    const [deskripsi, setDeskripsi] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [errors, setErrors] = useState<Errors>({});
    const [message, setMessage] = useState<{
        type: 'success' | 'error';
        text: string;
    } | null>(null);
    const [toDelete, setToDelete] = useState<Laporan | null>(null);
    const [deleting, setDeleting] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);

    // TAMPIL (GET) saat halaman dibuka
    useEffect(() => {
        api<{ data: Laporan[] }>(laporanData.url())
            .then((r) => setItems(r.data))
            .catch((error: unknown) =>
                setMessage({
                    type: 'error',
                    text:
                        error instanceof Error
                            ? `Gagal memuat data laporan: ${error.message}`
                            : 'Gagal memuat data laporan.',
                }),
            )
            .finally(() => setLoadingList(false));
    }, []);

    const resetForm = () => {
        setEditingId(null);
        setSensorId('');
        setDeskripsi('');
        setFile(null);
        setErrors({});
        if (fileRef.current) fileRef.current.value = '';
    };

    const startEdit = (l: Laporan) => {
        setEditingId(l.id);
        setSensorId(String(l.sensor_id));
        setDeskripsi(l.deskripsi_laporan);
        setFile(null);
        setErrors({});
        setMessage(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // TAMBAH (POST) & UBAH (POST + _method=PUT) memakai FormData
    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setErrors({});
        setMessage(null);

        const fd = new FormData();
        fd.append('sensor_id', sensorId);
        fd.append('deskripsi_laporan', deskripsi);
        if (file) fd.append('file_bukti', file);
        if (editingId) fd.append('_method', 'PUT');

        try {
            const url = editingId
                ? updateLaporan.url({ laporan: editingId })
                : storeLaporan.url();
            const res = await api<{ message: string; data: Laporan }>(url, {
                method: 'POST',
                body: fd, // jangan set Content-Type; browser mengisi boundary otomatis
            });
            setItems((prev) =>
                editingId
                    ? prev.map((i) => (i.id === editingId ? res.data : i))
                    : [res.data, ...prev],
            );
            setMessage({ type: 'success', text: res.message });
            resetForm();
        } catch (error: unknown) {
            if (error instanceof ApiError && error.status === 422) {
                setErrors(error.body.errors ?? {});
            } else {
                setMessage({
                    type: 'error',
                    text:
                        error instanceof Error
                            ? error.message
                            : 'Terjadi kesalahan pada server.',
                });
            }
        } finally {
            setSaving(false);
        }
    };

    // HAPUS (DELETE)
    const confirmDelete = async () => {
        if (!toDelete) return;
        setDeleting(true);
        try {
            const res = await api<{ message: string }>(
                destroyLaporan.url({ laporan: toDelete.id }),
                { method: 'DELETE' },
            );
            setItems((prev) => prev.filter((i) => i.id !== toDelete.id));
            setMessage({ type: 'success', text: res.message });
            if (editingId === toDelete.id) resetForm();
        } catch (error: unknown) {
            setMessage({
                type: 'error',
                text:
                    error instanceof Error
                        ? error.message
                        : 'Laporan gagal dihapus.',
            });
        } finally {
            setDeleting(false);
            setToDelete(null);
        }
    };

    return (
        <AgrisenseLayout title="Laporan">
            <h1 className="mb-4 text-2xl font-semibold">
                {isAdmin ? 'Semua laporan petani' : 'Laporan kondisi sensor'}
            </h1>

            {message && (
                <div
                    role="status"
                    className={`mb-4 rounded-md border px-4 py-3 text-sm ${
                        message.type === 'success'
                            ? 'border-green-600/40 bg-green-600/10 text-green-800 dark:text-green-300'
                            : 'border-red-600/40 bg-red-600/10 text-red-800 dark:text-red-300'
                    }`}
                >
                    {message.text}
                </div>
            )}

            {!isAdmin && (
                <Card className="mb-6">
                    <h2 className="mb-4 font-medium">
                        {editingId ? 'Ubah laporan' : 'Kirim laporan baru'}
                    </h2>
                    <form onSubmit={submit} className="space-y-5" noValidate>
                        <Field label="Sensor" error={errors.sensor_id?.[0]}>
                            <select
                                className={inputClass}
                                value={sensorId}
                                onChange={(e) => setSensorId(e.target.value)}
                            >
                                <option value="">Pilih sensor</option>
                                {sensors.map((s) => (
                                    <option key={s.id} value={s.id}>
                                        {s.nama_sensor} – {s.lokasi_lahan}
                                    </option>
                                ))}
                            </select>
                        </Field>

                        <Field
                            label="Kondisi sensor"
                            error={errors.deskripsi_laporan?.[0]}
                        >
                            <textarea
                                rows={4}
                                className={inputClass}
                                placeholder="Contoh: pembacaan suhu selalu 0°C sejak kemarin"
                                value={deskripsi}
                                onChange={(e) => setDeskripsi(e.target.value)}
                            />
                        </Field>

                        <Field
                            label={
                                editingId
                                    ? 'Ganti file bukti (opsional)'
                                    : 'File bukti (jpg, png, pdf, maks. 2 MB)'
                            }
                            error={errors.file_bukti?.[0]}
                        >
                            <input
                                ref={fileRef}
                                type="file"
                                accept=".jpg,.jpeg,.png,.pdf"
                                className={inputClass}
                                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                    setFile(e.target.files?.[0] ?? null)
                                }
                            />
                        </Field>

                        <div className="flex flex-wrap gap-3">
                            <Button
                                type="submit"
                                disabled={saving}
                                className="bg-green-700 text-white hover:bg-green-800"
                            >
                                {saving
                                    ? 'Mengirim…'
                                    : editingId
                                      ? 'Simpan perubahan'
                                      : 'Kirim laporan'}
                            </Button>
                            {editingId && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={resetForm}
                                >
                                    Batal ubah
                                </Button>
                            )}
                        </div>
                    </form>
                </Card>
            )}

            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left text-sm">
                        <thead className="border-b text-muted-foreground">
                            <tr>
                                <th className="py-2 pr-3">Sensor</th>
                                {isAdmin && (
                                    <th className="py-2 pr-3">Pelapor</th>
                                )}
                                <th className="py-2 pr-3">Kondisi</th>
                                <th className="py-2 pr-3">Bukti</th>
                                <th className="py-2 pr-3">Dikirim</th>
                                <th className="py-2 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loadingList && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="py-8 text-center text-muted-foreground"
                                    >
                                        Memuat laporan…
                                    </td>
                                </tr>
                            )}
                            {!loadingList && items.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="py-8 text-center text-muted-foreground"
                                    >
                                        {isAdmin
                                            ? 'Belum ada laporan dari petani.'
                                            : 'Anda belum mengirim laporan. Isi formulir di atas untuk memulai.'}
                                    </td>
                                </tr>
                            )}
                            {items.map((l) => (
                                <tr
                                    key={l.id}
                                    className="border-b align-top last:border-0"
                                >
                                    <td className="py-3 pr-3 font-medium">
                                        {l.sensor?.nama_sensor ?? '-'}
                                    </td>
                                    {isAdmin && (
                                        <td className="py-3 pr-3">
                                            {l.user?.name ?? '-'}
                                        </td>
                                    )}
                                    <td className="max-w-xs py-3 pr-3">
                                        {l.deskripsi_laporan}
                                    </td>
                                    <td className="py-3 pr-3">
                                        {l.url_bukti ? (
                                            <a
                                                href={l.url_bukti}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-green-700 underline dark:text-green-400"
                                            >
                                                Lihat Bukti
                                            </a>
                                        ) : (
                                            '-'
                                        )}
                                    </td>
                                    <td className="py-3 pr-3 whitespace-nowrap">
                                        {l.created_at}
                                    </td>
                                    <td className="py-3 text-right">
                                        <div className="flex justify-end gap-2">
                                            {!isAdmin && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => startEdit(l)}
                                                >
                                                    Ubah
                                                </Button>
                                            )}
                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                onClick={() => setToDelete(l)}
                                            >
                                                Hapus
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            <ConfirmDialog
                open={!!toDelete}
                title="Hapus laporan?"
                message="Laporan beserta file buktinya akan dihapus permanen."
                confirmLabel="Hapus laporan"
                loading={deleting}
                onConfirm={confirmDelete}
                onCancel={() => setToDelete(null)}
            />
        </AgrisenseLayout>
    );
}
