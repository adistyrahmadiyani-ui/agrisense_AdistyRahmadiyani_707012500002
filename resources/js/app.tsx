import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import AuthLayout from './layouts/auth-layout';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';
const appPages = import.meta.glob('./pages/**/*.tsx');
const modulePages = import.meta.glob(
    '../../Modules/*/resources/js/pages/**/*.tsx',
);

const initializeTheme = () => {
    if (typeof window === 'undefined') return;

    const appearance = localStorage.getItem('appearance') || 'system';
    const isDark =
        appearance === 'dark' ||
        (appearance === 'system' &&
            window.matchMedia('(prefers-color-scheme: dark)').matches);

    document.documentElement.classList.toggle('dark', isDark);
};

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) => {
        if (name.includes('::')) {
            const [module, page] = name.split('::');
            return resolvePageComponent(
                `../../Modules/${module}/resources/js/pages/${page}.tsx`,
                modulePages,
            ) as any;
        }
        return resolvePageComponent(`./pages/${name}.tsx`, appPages) as any;
    },
    strictMode: true,
    withApp(app, { page }) {
        return page.component.startsWith('auth/') ? (
            <AuthLayout>{app}</AuthLayout>
        ) : (
            app
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();
