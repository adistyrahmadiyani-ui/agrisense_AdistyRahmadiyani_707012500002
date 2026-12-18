<?php

namespace Modules\Sensor\Providers;

use Illuminate\View\FileViewFinder;
use Nwidart\Modules\Support\ModuleServiceProvider;

class SensorServiceProvider extends ModuleServiceProvider
{
    /**
     * The name of the module.
     */
    protected string $name = 'Sensor';

    /**
     * The lowercase version of the module name.
     */
    protected string $nameLower = 'sensor';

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
