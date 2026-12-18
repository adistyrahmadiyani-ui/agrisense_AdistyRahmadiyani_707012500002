import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { Card, Field, inputClass } from '@/components/agrisense/ui';
import AgrisenseLayout from '@/layouts/agrisense-layout';
import { update } from '@/routes/user-password';

type Props = {
    passwordRules: string;
};

export default function Security({ passwordRules }: Props) {
    const form = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.put(update.url(), {
            onSuccess: () => form.reset(),
        });
    };

    return (
        <AgrisenseLayout title="Keamanan">
            <Head title="Keamanan" />
            <h1 className="mb-4 text-2xl font-semibold">Keamanan akun</h1>
            <Card>
                <h2 className="mb-4 font-medium">Ubah kata sandi</h2>
                <form onSubmit={submit} className="space-y-5">
                    <Field
                        label="Kata sandi saat ini"
                        error={form.errors.current_password}
                    >
                        <input
                            id="current_password"
                            type="password"
                            value={form.data.current_password}
                            onChange={(event) =>
                                form.setData(
                                    'current_password',
                                    event.target.value,
                                )
                            }
                            autoComplete="current-password"
                            required
                            className={inputClass}
                        />
                    </Field>
                    <Field label="Kata sandi baru" error={form.errors.password}>
                        <input
                            id="password"
                            type="password"
                            value={form.data.password}
                            onChange={(event) =>
                                form.setData('password', event.target.value)
                            }
                            autoComplete="new-password"
                            required
                            className={inputClass}
                        />
                    </Field>
                    <Field
                        label="Konfirmasi kata sandi baru"
                        error={form.errors.password_confirmation}
                    >
                        <input
                            id="password_confirmation"
                            type="password"
                            value={form.data.password_confirmation}
                            onChange={(event) =>
                                form.setData(
                                    'password_confirmation',
                                    event.target.value,
                                )
                            }
                            autoComplete="new-password"
                            required
                            className={inputClass}
                        />
                    </Field>
                    {passwordRules && (
                        <p className="text-sm text-muted-foreground">
                            Ketentuan kata sandi: {passwordRules}
                        </p>
                    )}
                    <Button type="submit" disabled={form.processing}>
                        {form.processing ? 'Memperbarui...' : 'Ubah kata sandi'}
                    </Button>
                </form>
            </Card>
        </AgrisenseLayout>
    );
}
