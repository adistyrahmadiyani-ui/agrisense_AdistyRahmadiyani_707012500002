import { Card } from '@/components/agrisense/ui';
import AgrisenseLayout from '@/layouts/agrisense-layout';

import SensorForm, { SensorData } from '../components/sensor-form';

export default function Edit({
    sensor,
    jenisOptions,
}: {
    sensor: SensorData;
    jenisOptions: string[];
}) {
    return (
        <AgrisenseLayout title="Ubah sensor">
            <h1 className="mb-4 text-2xl font-semibold">Ubah sensor</h1>
            <Card>
                <SensorForm sensor={sensor} jenisOptions={jenisOptions} />
            </Card>
        </AgrisenseLayout>
    );
}
