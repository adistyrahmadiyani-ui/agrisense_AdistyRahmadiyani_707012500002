import { Link, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

import ConfirmDialog from '@/components/agrisense/confirm-dialog';
import { Card } from '@/components/agrisense/ui';
import { Button } from '@/components/ui/button';
import { useAgri } from '@/hooks/use-agrisense';
import AgrisenseLayout from '@/layouts/agrisense-layout';
import {
    create as createSensor,
    destroy as destroySensor,
    edit as editSensor,
    index as sensorsIndex,
} from '@/routes/sensor';

import type { SensorData } from '../components/sensor-form';

type Paginated<T> = {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
    from: number | null;
    to: number | null;
    total: number;
};

export default function Index({
    sensors,
    filters,
}: {
    sensors: Paginated<SensorData>;
    filters: { search?: string };
}) {
    const { isAdmin } = useAgri();
    const [search, setSearch] = useState(filters.search ?? '');
    const [target, setTarget] = useState<SensorData | null>(null);
    const [deleting, setDeleting] = useState(false);

    const doSearch = (e: FormEvent) => {
        e.preventDefault();
        router.get(
            sensorsIndex.url(),
            { search },
            { preserveState: true, replace: true },
        );
    };

    const doDelete = () => {
        if (!target) return;
        router.delete(destroySensor.url({ sensor: target.id }), {
            preserveScroll: true,
            onStart: () => setDeleting(true),
            onFinish: () => {
                setDeleting(false);
                setTarget(null);
            },
        });
    };

    return (
        <AgrisenseLayout title="Sensor">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-semibold">Daftar sensor</h1>
                {isAdmin && (
                    <Button
                        asChild
                        className="bg-green-700 text-white hover:bg-green-800"
                    >
                        <Link href={createSensor.url()}>Tambah sensor</Link>
                    </Button>
                )}
            </div>

            <Card>
                <form onSubmit={doSearch} className="mb-4 flex gap-2">
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari nama, jenis, atau lokasi lahan"
                        className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                    />
                    <Button type="submit" variant="outline">
                        Cari
                    </Button>
                </form>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left text-sm">
                        <thead className="border-b text-muted-foreground">
                            <tr>
                                <th className="py-2 pr-3">Nama sensor</th>
                                <th className="py-2 pr-3">Jenis</th>
                                <th className="py-2 pr-3">Lokasi lahan</th>
                                <th className="py-2 pr-3">Ambang batas</th>
                                {isAdmin && (
                                    <th className="py-2 text-right">Aksi</th>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {sensors.data.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={isAdmin ? 5 : 4}
                                        className="py-8 text-center text-muted-foreground"
                                    >
                                        Belum ada sensor yang cocok. Coba kata
                                        kunci lain
                                        {isAdmin
                                            ? ' atau tambahkan sensor baru.'
                                            : '.'}
                                    </td>
                                </tr>
                            )}
                            {sensors.data.map((s) => (
                                <tr
                                    key={s.id}
                                    className="border-b last:border-0"
                                >
                                    <td className="py-3 pr-3 font-medium">
                                        {s.nama_sensor}
                                    </td>
                                    <td className="py-3 pr-3">
                                        {s.jenis_sensor}
                                    </td>
                                    <td className="py-3 pr-3">
                                        {s.lokasi_lahan}
                                    </td>
                                    <td className="py-3 pr-3">
                                        {s.ambang_batas ?? '-'}
                                    </td>
                                    {isAdmin && (
                                        <td className="py-3 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    variant="outline"
                                                >
                                                    <Link
                                                        href={editSensor.url({
                                                            sensor: s.id,
                                                        })}
                                                    >
                                                        Ubah
                                                    </Link>
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() => setTarget(s)}
                                                >
                                                    Hapus
                                                </Button>
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <span className="text-muted-foreground">
                        {sensors.total > 0
                            ? `Menampilkan ${sensors.from}–${sensors.to} dari ${sensors.total} sensor`
                            : '0 sensor'}
                    </span>
                    <nav
                        className="flex flex-wrap gap-1"
                        aria-label="Pagination"
                    >
                        {sensors.links.map((l, i) =>
                            l.url ? (
                                <Link
                                    key={i}
                                    href={l.url}
                                    preserveScroll
                                    className={`rounded border px-3 py-1 ${l.active ? 'border-green-700 bg-green-700 text-white' : 'hover:bg-muted'}`}
                                    dangerouslySetInnerHTML={{
                                        __html: l.label,
                                    }}
                                />
                            ) : (
                                <span
                                    key={i}
                                    className="rounded border px-3 py-1 opacity-40"
                                    dangerouslySetInnerHTML={{
                                        __html: l.label,
                                    }}
                                />
                            ),
                        )}
                    </nav>
                </div>
            </Card>

            <ConfirmDialog
                open={!!target}
                title="Hapus sensor?"
                message={`Sensor "${target?.nama_sensor}" akan dihapus permanen.`}
                confirmLabel="Hapus sensor"
                loading={deleting}
                onConfirm={doDelete}
                onCancel={() => setTarget(null)}
            />
        </AgrisenseLayout>
    );
}
