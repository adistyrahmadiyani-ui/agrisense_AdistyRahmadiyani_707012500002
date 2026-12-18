import { Form, Head, Link } from '@inertiajs/react';

import { Card, Field, inputClass } from '@/components/agrisense/ui';
import { register } from '@/routes';
import { store as login } from '@/routes/login';
import { request as forgotPassword } from '@/routes/password';

type Props = {
    canResetPassword: boolean;
    status?: string | null;
};

export default function Login({ canResetPassword, status }: Props) {
    return (
        <>
            <Head title="Masuk" />
            <Card className="w-full max-w-md">
                <div className="mb-6 space-y-2 text-center">
                    <p className="text-sm font-semibold tracking-wide text-green-700 uppercase dark:text-green-400">
                        AgriSense
                    </p>
                    <h1 className="text-2xl font-semibold">
                        Masuk ke akun Anda
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Pantau sensor dan laporan pertanian Anda.
                    </p>
                </div>

                {status && (
                    <p
                        role="status"
                        className="mb-4 rounded-md bg-green-100 px-3 py-2 text-sm text-green-800 dark:bg-green-900/30 dark:text-green-300"
                    >
                        {status}
                    </p>
                )}

                <Form {...login.form()} className="space-y-4">
                    {({ errors, processing }) => (
                        <>
                            <Field label="Email" error={errors.email}>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="username"
                                    autoFocus
                                    required
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Kata sandi" error={errors.password}>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    className={inputClass}
                                />
                            </Field>

                            <div className="flex items-center justify-between gap-3 text-sm">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        value="1"
                                        className="size-4 rounded border-input accent-green-700"
                                    />
                                    Ingat saya
                                </label>
                                {canResetPassword && (
                                    <Link
                                        href={forgotPassword.url()}
                                        className="text-green-700 underline underline-offset-4 dark:text-green-400"
                                    >
                                        Lupa kata sandi?
                                    </Link>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-md bg-green-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {processing ? 'Memproses...' : 'Masuk'}
                            </button>

                            <p className="text-center text-sm">
                                Belum punya akun?{' '}
                                <Link
                                    href={register.url()}
                                    className="text-green-700 underline underline-offset-4 dark:text-green-400"
                                >
                                    Daftar sebagai petani
                                </Link>
                            </p>
                        </>
                    )}
                </Form>
            </Card>
        </>
    );
}
