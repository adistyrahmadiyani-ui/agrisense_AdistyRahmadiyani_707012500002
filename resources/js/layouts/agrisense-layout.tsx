import { Head, Link, usePage } from '@inertiajs/react';
import { Loader2, Menu, Moon, Sun, X } from 'lucide-react';
import { PropsWithChildren, useEffect, useState } from 'react';

import { useAgri } from '@/hooks/use-agrisense';
import { dashboard, logout } from '@/routes';
import { edit as appearanceEdit } from '@/routes/appearance';
import { index as laporanIndex } from '@/routes/laporan';
import { edit as profileEdit } from '@/routes/profile';
import { edit as securityEdit } from '@/routes/security';
import { create as sensorCreate, index as sensorIndex } from '@/routes/sensor';

type Props = PropsWithChildren<{ title?: string }>;

export default function AgrisenseLayout({ title, children }: Props) {
    const { url } = usePage();
    const { user, role, isAdmin, flash } = useAgri();
    const [open, setOpen] = useState(false);
    const [dark, setDark] = useState(false);
    const [navigating, setNavigating] = useState(false);

    const links = [
        { label: 'Dashboard', href: dashboard.url() },
        { label: 'Sensor', href: sensorIndex.url() },
        ...(isAdmin
            ? [{ label: 'Tambah Sensor', href: sensorCreate.url() }]
            : []),
        { label: 'Laporan', href: laporanIndex.url() },
        { label: 'Profile', href: profileEdit.url() },
        { label: 'Keamanan', href: securityEdit.url() },
        { label: 'Tampilan', href: appearanceEdit.url() },
    ];

    useEffect(
        () => setDark(document.documentElement.classList.contains('dark')),
        [],
    );

    // tanda loading global saat berpindah halaman Inertia
    useEffect(() => {
        const start = () => setNavigating(true);
        const end = () => setNavigating(false);
        document.addEventListener('inertia:start', start);
        document.addEventListener('inertia:finish', end);
        return () => {
            document.removeEventListener('inertia:start', start);
            document.removeEventListener('inertia:finish', end);
        };
    }, []);

    const toggleDark = () => {
        const next = !dark;
        document.documentElement.classList.toggle('dark', next);
        document.documentElement.style.colorScheme = next ? 'dark' : 'light';
        localStorage.setItem('appearance', next ? 'dark' : 'light');
        document.cookie = `appearance=${next ? 'dark' : 'light'};path=/;max-age=31536000;SameSite=Lax`;
        setDark(next);
    };

    const active = (href: string) => {
        if (href === sensorIndex.url()) {
            return (
                url === href ||
                (url.startsWith(href + '/') &&
                    !url.startsWith(sensorCreate.url())) ||
                url.startsWith(href + '?')
            );
        }
        return (
            url === href ||
            url.startsWith(href + '/') ||
            url.startsWith(href + '?')
        );
    };

    return (
        <div className="app-photo-background flex min-h-dvh flex-col text-foreground">
            <Head title={title ? `${title} – AgriSense` : 'AgriSense'} />

            <header className="app-photo-header border-b text-white">
                <div className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
                    <p className="text-sm leading-tight font-semibold sm:text-base">
                        AgriSense – Monitoring Sensor Pertanian Kabupaten
                        Bandung
                    </p>
                    <div className="flex items-center gap-1">
                        {navigating && (
                            <Loader2
                                className="size-4 animate-spin"
                                aria-label="Memuat"
                            />
                        )}
                        <button
                            onClick={toggleDark}
                            className="rounded p-2 hover:bg-white/10"
                            aria-label="Ganti mode terang/gelap"
                        >
                            {dark ? (
                                <Sun className="size-5" />
                            ) : (
                                <Moon className="size-5" />
                            )}
                        </button>
                        <button
                            onClick={() => setOpen(!open)}
                            className="rounded p-2 hover:bg-white/10 md:hidden"
                            aria-label="Menu"
                        >
                            {open ? (
                                <X className="size-5" />
                            ) : (
                                <Menu className="size-5" />
                            )}
                        </button>
                    </div>
                </div>

                <nav
                    className={`${open ? 'block' : 'hidden'} border-t border-white/15 md:block`}
                    aria-label="Navigasi utama"
                >
                    <ul className="flex w-full flex-col px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
                        {links.map((l) => (
                            <li key={l.href}>
                                <Link
                                    href={l.href}
                                    onClick={() => setOpen(false)}
                                    className={`block px-3 py-2.5 text-sm hover:bg-white/10 ${active(l.href) ? 'border-b-2 border-white font-semibold' : ''}`}
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                        <li className="md:ml-auto">
                            <Link
                                href={logout.url()}
                                method="post"
                                as="button"
                                className="block w-full px-3 py-2.5 text-left text-sm hover:bg-white/10"
                            >
                                Logout{user ? ` (${user.name} · ${role})` : ''}
                            </Link>
                        </li>
                    </ul>
                </nav>
            </header>

            <main className="w-full flex-1 px-4 py-6 sm:px-6 lg:px-8 xl:px-10">
                {flash?.success && (
                    <div
                        role="status"
                        className="mb-4 rounded-md border border-green-600/40 bg-green-600/10 px-4 py-3 text-sm text-green-800 dark:text-green-300"
                    >
                        {flash.success}
                    </div>
                )}
                {children}
            </main>

            <footer className="w-full border-t px-4 py-4 text-center text-sm text-muted-foreground">
                © 2025 AgriSense Bandung
            </footer>
        </div>
    );
}
