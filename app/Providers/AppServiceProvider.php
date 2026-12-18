<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;
use Illuminate\View\FileViewFinder;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->registerModulePageNamespaces();
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }

    private function registerModulePageNamespaces(): void
    {
        $this->app->extend(
            'inertia.view-finder',
            function (FileViewFinder $viewFinder): FileViewFinder {
                $viewFinder->addNamespace(
                    'Sensor',
                    base_path('Modules/Sensor/resources/assets/js/pages'),
                );
                $viewFinder->addNamespace(
                    'Laporan',
                    base_path('Modules/Laporan/resources/assets/js/pages'),
                );

                return $viewFinder;
            },
        );
    }
}
