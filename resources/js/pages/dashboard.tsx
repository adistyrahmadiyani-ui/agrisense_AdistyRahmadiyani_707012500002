import { Link } from '@inertiajs/react';

import { Card } from '@/components/agrisense/ui';
import { useAgri } from '@/hooks/use-agrisense';
import AgrisenseLayout from '@/layouts/agrisense-layout';
import { index as laporanIndex } from '@/routes/laporan';
import { create as sensorCreate, index as sensorIndex } from '@/routes/sensor';

type Row = {
    id: number;
    sensor: { nama_sensor: string; lokasi_lahan: string } | null;
    user: { name: string } | null;
    deskripsi_laporan: string;
    url_bukti: string | null;
    created_at: string;
};

type SensorSummary = {
    jenis_sensor: string;
    total: number;
};

type SensorInfo = {
    id: number;
    nama_sensor: string;
    jenis_sensor: string;
    lokasi_lahan: string;
    ambang_batas: number | null;
};

type Props = {
    stats: {
        sensors: number;
        laporans?: number;
        myLaporans?: number;
    };
    sensorSummary: SensorSummary[];
    sensors: SensorInfo[];
    laporans: Row[];
};

export default function Dashboard({
    stats,
    sensorSummary,
    sensors,
    laporans,
}: Props) {
    const { isAdmin, user } = useAgri();

    return (
        <AgrisenseLayout title="Dashboard">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-semibold">
                        {isAdmin ? 'Dashboard Admin' : 'Dashboard Petani'}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Halo, {user?.name}.{' '}
                        {isAdmin
                            ? 'Pantau total sensor, ringkasan perangkat, dan seluruh laporan lapangan.'
                            : 'Pantau laporan milik Anda dan informasi sensor pertanian yang tersedia.'}
                    </p>
                </div>
                {isAdmin ? (
                    <Link
                        href={sensorCreate.url()}
                        className="rounded-md bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800"
                    >
                        Tambah Sensor
                    </Link>
                ) : (
                    <Link
                        href={laporanIndex.url()}
                        className="rounded-md bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800"
                    >
                        Buat Laporan
                    </Link>
                )}
            </div>

            {isAdmin ? (
                <div className="mb-6 grid gap-4 sm:grid-cols-2">
                    <Card>
                        <p className="text-sm text-muted-foreground">
                            Total sensor
                        </p>
                        <p className="mt-1 text-4xl font-bold">
                            {stats.sensors}
                        </p>
                        <Link
                            href={sensorIndex.url()}
                            className="mt-2 inline-block text-sm text-green-700 underline dark:text-green-400"
                        >
                            Kelola data sensor
                        </Link>
                    </Card>
                    <Card>
                        <p className="text-sm text-muted-foreground">
                            Total laporan
                        </p>
                        <p className="mt-1 text-4xl font-bold">
                            {stats.laporans ?? 0}
                        </p>
                        <Link
                            href={laporanIndex.url()}
                            className="mt-2 inline-block text-sm text-green-700 underline dark:text-green-400"
                        >
                            Lihat semua laporan
                        </Link>
                    </Card>
                </div>
            ) : (
                <div className="mb-6 grid gap-4 sm:grid-cols-2">
                    <Card>
                        <p className="text-sm text-muted-foreground">
                            Jumlah laporan yang dibuat
                        </p>
                        <p className="mt-1 text-4xl font-bold">
                            {stats.myLaporans ?? 0}
                        </p>
                        <Link
                            href={laporanIndex.url()}
                            className="mt-2 inline-block text-sm text-green-700 underline dark:text-green-400"
                        >
                            Kelola laporan saya
                        </Link>
                    </Card>
                    <Card>
                        <p className="text-sm text-muted-foreground">
                            Sensor tersedia di lahan
                        </p>
                        <p className="mt-1 text-4xl font-bold">
                            {stats.sensors}
                        </p>
                        <Link
                            href={sensorIndex.url()}
                            className="mt-2 inline-block text-sm text-green-700 underline dark:text-green-400"
                        >
                            Lihat daftar sensor
                        </Link>
                    </Card>
                </div>
            )}

            <div className="mb-6 grid gap-6 lg:grid-cols-2">
                <Card>
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="font-medium">
                            {isAdmin
                                ? 'Ringkasan data sensor'
                                : 'Informasi sensor yang tersedia'}
                        </h2>
                        <Link
                            href={sensorIndex.url()}
                            className="text-xs text-green-700 underline dark:text-green-400"
                        >
                            Lihat semua
                        </Link>
                    </div>

                    {sensorSummary.length > 0 && (
                        <div className="mb-4 grid grid-cols-2 gap-2">
                            {sensorSummary.map((item) => (
                                <div
                                    key={item.jenis_sensor}
                                    className="rounded-md border bg-muted/40 p-3"
                                >
                                    <p className="text-xs text-muted-foreground">
                                        {item.jenis_sensor}
                                    </p>
                                    <p className="text-lg font-semibold">
                                        {item.total} unit
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}

                    {sensors.length === 0 ? (
                        <p className="py-4 text-center text-sm text-muted-foreground">
                            Belum ada data sensor terdaftar.
                        </p>
                    ) : (
                        <ul className="divide-y text-sm">
                            {sensors.map((s) => (
                                <li
                                    key={s.id}
                                    className="flex items-center justify-between gap-3 py-2.5"
                                >
                                    <div className="min-w-0">
                                        <Link
                                            href={sensorIndex.url({
                                                query: {
                                                    search: s.nama_sensor,
                                                },
                                            })}
                                            className="font-medium hover:text-green-700 hover:underline dark:hover:text-green-400"
                                        >
                                            {s.nama_sensor}
                                        </Link>
                                        <p className="truncate text-xs text-muted-foreground">
                                            {s.lokasi_lahan}
                                        </p>
                                    </div>
                                    <span className="shrink-0 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/40 dark:text-green-300">
                                        {s.jenis_sensor}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>

                <Card>
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="font-medium">
                            {isAdmin
                                ? 'Daftar laporan terbaru'
                                : 'Daftar laporan milik sendiri'}
                        </h2>
                        <Link
                            href={laporanIndex.url()}
                            className="text-xs text-green-700 underline dark:text-green-400"
                        >
                            Buka laporan
                        </Link>
                    </div>
                    {laporans.length === 0 ? (
                        <p className="py-6 text-center text-sm text-muted-foreground">
                            {isAdmin
                                ? 'Belum ada laporan masuk.'
                                : 'Anda belum mengirim laporan.'}{' '}
                            {!isAdmin && (
                                <Link
                                    href={laporanIndex.url()}
                                    className="text-green-700 underline dark:text-green-400"
                                >
                                    Kirim laporan pertama
                                </Link>
                            )}
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[420px] text-left text-sm">
                                <thead className="border-b text-muted-foreground">
                                    <tr>
                                        <th className="py-2 pr-3">Sensor</th>
                                        {isAdmin && (
                                            <th className="py-2 pr-3">
                                                Pelapor
                                            </th>
                                        )}
                                        <th className="py-2 pr-3">Kondisi</th>
                                        <th className="py-2 pr-3">Bukti</th>
                                        <th className="py-2">Dikirim</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {laporans.map((l) => (
                                        <tr
                                            key={l.id}
                                            className="border-b last:border-0"
                                        >
                                            <td className="py-2 pr-3 font-medium">
                                                {l.sensor?.nama_sensor ?? '-'}
                                            </td>
                                            {isAdmin && (
                                                <td className="py-2 pr-3">
                                                    {l.user?.name}
                                                </td>
                                            )}
                                            <td className="py-2 pr-3">
                                                {l.deskripsi_laporan}
                                            </td>
                                            <td className="py-2 pr-3">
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
                                            <td className="py-2 whitespace-nowrap">
                                                {l.created_at}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </Card>
            </div>
        </AgrisenseLayout>
    );
}
