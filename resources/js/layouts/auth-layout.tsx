import { PropsWithChildren } from 'react';

export default function AuthLayout({ children }: PropsWithChildren) {
    return (
        <main className="auth-photo-background min-h-dvh">
            <div className="grid min-h-dvh lg:grid-cols-2">
                <section className="relative hidden min-h-dvh flex-col justify-between overflow-hidden bg-black/10 p-10 text-white lg:flex xl:p-14">
                    <div className="relative flex items-center gap-3">
                        <div className="grid size-12 place-items-center rounded-2xl border border-white/20 bg-white/10 text-xl font-bold">
                            A
                        </div>
                        <div>
                            <p className="font-semibold tracking-wide">
                                AgriSense
                            </p>
                            <p className="text-sm text-green-100/75">
                                Monitoring pertanian
                            </p>
                        </div>
                    </div>

                    <div className="relative max-w-2xl space-y-6">
                        <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-green-100">
                            PLATFORM MONITORING PERTANIAN
                        </p>
                        <h1 className="text-4xl leading-tight font-semibold tracking-tight xl:text-6xl">
                            Data sensor untuk keputusan yang lebih baik.
                        </h1>
                        <p className="max-w-xl text-base leading-relaxed text-green-100/80 xl:text-lg">
                            Pantau kondisi lahan, lihat informasi sensor, dan
                            sampaikan laporan dari satu tempat.
                        </p>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                                <p className="font-medium">Pantau sensor</p>
                                <p className="mt-1 text-sm text-green-100/75">
                                    Informasi perangkat dan lokasi lahan.
                                </p>
                            </div>
                            <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                                <p className="font-medium">Laporan lapangan</p>
                                <p className="mt-1 text-sm text-green-100/75">
                                    Catat kondisi dan sertakan bukti.
                                </p>
                            </div>
                        </div>
                    </div>

                    <p className="relative text-sm text-green-100/60">
                        AgriSense · Kabupaten Bandung
                    </p>
                </section>

                <section className="flex min-h-dvh items-center justify-center bg-black/10 px-4 py-8 sm:px-8 lg:px-12">
                    <div className="w-full max-w-md">{children}</div>
                </section>
            </div>
        </main>
    );
}
