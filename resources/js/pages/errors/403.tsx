import { Link } from '@inertiajs/react';

import { Card } from '@/components/agrisense/ui';
import AgrisenseLayout from '@/layouts/agrisense-layout';
import { dashboard } from '@/routes';

export default function Forbidden({ message }: { message?: string }) {
    return (
        <AgrisenseLayout title="403 – Akses ditolak">
            <Card className="mx-auto max-w-lg text-center">
                <p className="text-6xl font-bold text-red-600">403</p>
                <h1 className="mt-2 text-xl font-semibold">Akses ditolak</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    {message ?? 'Anda tidak memiliki hak akses ke halaman ini.'}
                </p>
                <Link
                    href={dashboard.url()}
                    className="mt-5 inline-block text-sm text-green-700 underline dark:text-green-400"
                >
                    Kembali ke dashboard
                </Link>
            </Card>
        </AgrisenseLayout>
    );
}
