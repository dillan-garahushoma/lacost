import { useParams } from 'react-router-dom';
import { getService } from '@/lib/services';
import { DeliveryJourney, MaintenanceJourney, PestJourney } from '@/features/services/ServiceJourneys';
import { NotFound } from './NotFound';
import '@/features/services/service-pages.css';

export function ServicePage() {
  const { id } = useParams();
  const service = getService(id);
  if (!service) return <NotFound />;
  switch (service.id) {
    case 'delivery': return <DeliveryJourney key={service.id}/>;
    case 'property-maintenance': return <MaintenanceJourney key={service.id}/>;
    case 'pest-control': return <PestJourney key={service.id}/>;
  }
}
