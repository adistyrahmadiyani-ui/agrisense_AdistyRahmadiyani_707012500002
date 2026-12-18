import { Form, Head, Link } from '@inertiajs/react';

import { Card, Field, inputClass } from '@/components/agrisense/ui';
import { store as login } from '@/routes/login';
import { update as resetPassword } from '@/routes/password';

type Props = {
    email: string;
    token: string;
    passwordRules: string;
};

export default function ResetPassword({ email, token, passwordRules }: Props) {
    return (
        <>
            <Head title="Atur ulang kata sandi" />
            <Card className="w-full max-w-md">
                <div className="mb-6 space-y-2 text-center">
                    <p className="text-sm font-semibold tracking-wide text-green-700 uppercase dark:text-green-400">
                        AgriSense
                    </p>
                    <h1 className="text-2xl font-semibold">
                        Buat kata sandi baru
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Gunakan kata sandi baru untuk akun Anda.
                    </p>
                </div>

                <Form {...resetPassword.form()} className="space-y-4">
                    {({ errors, processing }) => (
                        <>
                            <input type="hidden" name="token" value={token} />
                            <Field label="Email" error={errors.email}>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="username"
                                    defaultValue={email}
                                    required
                                    className={inputClass}
                                />
                            </Field>
                            <Field
                                label="Kata sandi baru"
                                error={errors.password}
                            >
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="new-password"
                                    passwordrules={passwordRules}
                                    required
                                    className={inputClass}
                                />
                            </Field>
                            <Field
                                label="Konfirmasi kata sandi"
                                error={errors.password_confirmation}
                            >
                                <input
                                    id="password_confirmation"
                                    name="password_confirmation"
                                    type="password"
                                    autoComplete="new-password"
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
                                    ? 'Menyimpan...'
                                    : 'Simpan kata sandi'}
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
