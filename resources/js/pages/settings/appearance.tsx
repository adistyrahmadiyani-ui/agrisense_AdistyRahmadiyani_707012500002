import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/agrisense/ui';
import AgrisenseLayout from '@/layouts/agrisense-layout';

type Appearance = 'light' | 'dark' | 'system';

const isAppearance = (value: string | null): value is Appearance =>
    value === 'light' || value === 'dark' || value === 'system';

export default function AppearanceSettings() {
    const [appearance, setAppearance] = useState<Appearance>('system');

    useEffect(() => {
        const savedAppearance = localStorage.getItem('appearance');

        if (isAppearance(savedAppearance)) {
            setAppearance(savedAppearance);
        }
    }, []);

    const chooseAppearance = (value: Appearance) => {
        const prefersDark = window.matchMedia(
            '(prefers-color-scheme: dark)',
        ).matches;
        const isDark = value === 'dark' || (value === 'system' && prefersDark);

        document.documentElement.classList.toggle('dark', isDark);
        document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
        localStorage.setItem('appearance', value);
        document.cookie = `appearance=${value};path=/;max-age=31536000;SameSite=Lax`;
        setAppearance(value);
    };

    return (
        <AgrisenseLayout title="Tampilan">
            <Head title="Tampilan" />
            <h1 className="mb-4 text-2xl font-semibold">Tampilan</h1>
            <Card>
                <h2 className="mb-4 font-medium">Tema aplikasi</h2>
                <div className="flex flex-wrap gap-3">
                    {(['light', 'dark', 'system'] as const).map((value) => (
                        <Button
                            key={value}
                            type="button"
                            variant={
                                appearance === value ? 'default' : 'outline'
                            }
                            aria-pressed={appearance === value}
                            onClick={() => chooseAppearance(value)}
                        >
                            {value === 'light'
                                ? 'Terang'
                                : value === 'dark'
                                  ? 'Gelap'
                                  : 'Sistem'}
                        </Button>
                    ))}
                </div>
            </Card>
        </AgrisenseLayout>
    );
}
