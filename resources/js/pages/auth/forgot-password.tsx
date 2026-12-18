import { Form, Head, Link } from '@inertiajs/react';

import { Card, Field, inputClass } from '@/components/agrisense/ui';
import { store as login } from '@/routes/login';
import { email as sendResetLink } from '@/routes/password';

type Props = {
    status?: string | null;
};

export default function ForgotPassword({ status }: Props) {
    return (
        <>
            <Head title="Lupa kata sandi" />
            <Card className="w-full max-w-md">
                <div className="mb-6 space-y-2 text-center">
                    <p className="text-sm font-semibold tracking-wide text-green-700 uppercase dark:text-green-400">
                        AgriSense
                    </p>
                    <h1 className="text-2xl font-semibold">
                        Atur ulang kata sandi
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Masukkan email akun Anda untuk menerima tautan
                        pengaturan ulang.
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

                <Form {...sendResetLink.form()} className="space-y-4">
                    {({ errors, processing }) => (
                        <>
                            <Field label="Email" error={errors.email}>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    autoFocus
                                    required
                                    className={inputClass}
                                />
                            </Field>
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-md bg-green-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {processing
                                    ? 'Mengirim...'
                                    : 'Kirim tautan reset'}
                            </button>
                        </>
                    )}
                </Form>

                <div className="mt-4 text-center text-sm">
                    <Link
                        href={login.url()}
                        className="text-green-700 underline underline-offset-4 dark:text-green-400"
                    >
                        Kembali ke halaman masuk
                    </Link>
                </div>
            </Card>
        </>
    );
}
