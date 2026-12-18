import { Form, Head, Link } from '@inertiajs/react';

import { Field, inputClass } from '@/components/agrisense/ui';
import { store as register } from '@/routes/register';
import { login } from '@/routes';

export default function Register() {
    return (
        <>
            <Head title="Daftar" />
            <section className="w-full max-w-md rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
                <div className="mb-6 space-y-2 text-center">
                    <p className="text-sm font-semibold tracking-wide text-green-700 uppercase dark:text-green-400">
                        AgriSense
                    </p>
                    <h1 className="text-2xl font-semibold">Buat akun petani</h1>
                    <p className="text-sm text-muted-foreground">
                        Daftar untuk memantau sensor dan mengirim laporan.
                    </p>
                </div>

                <Form {...register.form()} className="space-y-4">
                    {({ errors, processing }) => (
                        <>
                            <Field label="Nama" error={errors.name}>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    autoFocus
                                    required
                                    className={inputClass}
                                />
                            </Field>
                            <Field label="Email" error={errors.email}>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className={inputClass}
                                />
                            </Field>
                            <Field label="Kata sandi" error={errors.password}>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="new-password"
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
                                {processing ? 'Mendaftarkan...' : 'Daftar'}
                            </button>
                        </>
                    )}
                </Form>

                <div className="mt-4 text-center text-sm">
                    <Link
                        href={login.url()}
                        className="text-green-700 underline underline-offset-4 dark:text-green-400"
                    >
                        Sudah punya akun? Masuk
                    </Link>
                </div>
            </section>
        </>
    );
}
