import { Card } from '@/components/agrisense/ui';
import AgrisenseLayout from '@/layouts/agrisense-layout';

import SensorForm from '../components/sensor-form';

export default function Create({ jenisOptions }: { jenisOptions: string[] }) {
    return (
        <AgrisenseLayout title="Tambah sensor">
            <h1 className="mb-4 text-2xl font-semibold">Tambah sensor</h1>
            <Card>
                <SensorForm jenisOptions={jenisOptions} />
            </Card>
        </AgrisenseLayout>
    );
}
