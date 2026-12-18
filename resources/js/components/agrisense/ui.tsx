import { PropsWithChildren } from 'react';

export const inputClass =
    'w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-green-600';

export function Card({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
    return <section className={`rounded-lg border bg-card p-4 text-card-foreground shadow-sm sm:p-6 ${className}`}>{children}</section>;
}

/** Label + input + pesan error tepat di bawah input. */
export function Field({ label, error, children }: PropsWithChildren<{ label: string; error?: string }>) {
    return (
        <label className="block space-y-1.5">
            <span className="text-sm font-medium">{label}</span>
            {children}
            {error && (
                <span role="alert" className="block text-sm text-red-600 dark:text-red-400">
                    {error}
                </span>
            )}
        </label>
    );
}
