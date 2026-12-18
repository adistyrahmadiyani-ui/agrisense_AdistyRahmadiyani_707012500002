import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { Card, Field, inputClass } from '@/components/agrisense/ui';
import { useAgri } from '@/hooks/use-agrisense';
import AgrisenseLayout from '@/layouts/agrisense-layout';
import { destroy, update } from '@/routes/profile';

type Props = {
    mustVerifyEmail: boolean;
    status?: string | null;
};

export default function Profile({ mustVerifyEmail, status }: Props) {
    const { user } = useAgri();
    const profile = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
    });
    const deletion = useForm({ password: '' });

    const saveProfile = (event: FormEvent) => {
        event.preventDefault();
        profile.patch(update.url());
    };

    const deleteProfile = (event: FormEvent) => {
        event.preventDefault();
        deletion.delete(destroy.url());
    };

    return (
        <AgrisenseLayout title="Profile">
            <Head title="Profile" />
            <h1 className="mb-4 text-2xl font-semibold">Profile</h1>

            {status && (
                <p
                    role="status"
                    className="mb-4 text-sm text-green-700 dark:text-green-400"
                >
                    {status}
                </p>
            )}

            <Card className="mb-6">
                <h2 className="mb-4 font-medium">Informasi profile</h2>
                <form onSubmit={saveProfile} className="space-y-5">
                    <Field label="Nama" error={profile.errors.name}>
                        <input
                            id="name"
                            value={profile.data.name}
                            onChange={(event) =>
                                profile.setData('name', event.target.value)
                            }
                            autoComplete="name"
                            required
                            className={inputClass}
                        />
                    </Field>
                    <Field label="Email" error={profile.errors.email}>
                        <input
                            id="email"
                            type="email"
                            value={profile.data.email}
                            onChange={(event) =>
                                profile.setData('email', event.target.value)
                            }
                            autoComplete="email"
                            required
                            className={inputClass}
                        />
                    </Field>
                    {mustVerifyEmail && (
                        <p className="text-sm text-muted-foreground">
                            Perubahan email mungkin memerlukan verifikasi ulang.
                        </p>
                    )}
                    <Button type="submit" disabled={profile.processing}>
                        {profile.processing ? 'Menyimpan...' : 'Simpan profile'}
                    </Button>
                </form>
            </Card>

            <Card className="border-red-600/30">
                <h2 className="mb-2 font-medium">Hapus akun</h2>
                <p className="mb-4 text-sm text-muted-foreground">
                    Tindakan ini tidak dapat dibatalkan. Masukkan kata sandi
                    untuk mengonfirmasi.
                </p>
                <form onSubmit={deleteProfile} className="space-y-5">
                    <Field label="Kata sandi" error={deletion.errors.password}>
                        <input
                            id="delete-password"
                            type="password"
                            value={deletion.data.password}
                            onChange={(event) =>
                                deletion.setData('password', event.target.value)
                            }
                            autoComplete="current-password"
                            required
                            className={inputClass}
                        />
                    </Field>
                    <Button
                        type="submit"
                        variant="destructive"
                        disabled={deletion.processing}
                    >
                        {deletion.processing ? 'Menghapus...' : 'Hapus akun'}
                    </Button>
                </form>
            </Card>
        </AgrisenseLayout>
    );
}
