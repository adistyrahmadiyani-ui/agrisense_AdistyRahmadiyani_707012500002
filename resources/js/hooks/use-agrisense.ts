import { usePage } from '@inertiajs/react';

export type Role = 'admin' | 'petani';

type Shared = {
    auth: {
        user: { id: number; name: string; email: string; role: Role } | null;
        role: Role | null; // dikirim dari HandleInertiaRequests::share()
    };
    flash: { success?: string | null };
};

export function useAgri() {
    const { auth, flash } = usePage<Shared>().props;
    return {
        user: auth.user,
        role: auth.role,
        isAdmin: auth.role === 'admin',
        isPetani: auth.role === 'petani',
        flash,
    };
}
