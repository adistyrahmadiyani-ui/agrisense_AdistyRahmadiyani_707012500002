<?php

namespace Modules\Laporan\Providers;

use Illuminate\View\FileViewFinder;
use Nwidart\Modules\Support\ModuleServiceProvider;

class LaporanServiceProvider extends ModuleServiceProvider
{
    /**
     * The name of the module.
     */
    protected string $name = 'Laporan';

    /**
     * The lowercase version of the module name.
     */
    protected string $nameLower = 'laporan';

    /**
     * Provider classes to register.
     *
     * @var string[]
     */
    protected array $providers = [
        EventServiceProvider::class,
        RouteServiceProvider::class,
    ];

    public function boot(): void
    {
        parent::boot();

        $this->app->extend('inertia.view-finder', function (FileViewFinder $finder): FileViewFinder {
            $finder->addNamespace($this->name, module_path($this->name, 'resources/js/pages'));

            return $finder;
        });
    }
}
