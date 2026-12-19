import type { Service, ServiceId } from '@/lib/services';
import { deliveryOptions, maintenanceOptions, pestOptions } from './content';

type OverviewContent<Id extends ServiceId> = {
  headline: readonly [string, string];
  summary: string;
  explore: string;
  hero: string;
  mobilePosition: string;
  directoryPhoto: { src: string; position: string; width: number; height: number };
  tasks: readonly { task: Extract<Service, { id: Id }>['tasks'][number]; title: string }[];
};

type OverviewByService = { [Id in ServiceId]: OverviewContent<Id> };

/** Hero imagery is campaign illustration; it does not depict verified personnel or jobs. */
export const serviceOverview = {
  delivery: {
    headline: ['Delivery,', 'made simple.'],
    summary: 'Parcels, documents and small-to-medium loads. Get your items moving around Durban and surrounding areas.',
    explore: 'Explore delivery',
    hero: '/media/service-overview/delivery.webp',
    mobilePosition: '70% 50%',
    directoryPhoto: { src: '/media/services/delivery-hero.webp', position: '68% 50%', width: 1600, height: 682 },
    tasks: deliveryOptions,
  },
  'property-maintenance': {
    headline: ['Care for', 'your property.'],
    summary: 'From everyday repairs to painting and outdoor upkeep, find practical help for the jobs that need attention.',
    explore: 'Explore maintenance',
    hero: '/media/service-overview/property-maintenance.webp',
    mobilePosition: '77% 52%',
    directoryPhoto: { src: '/media/services/maintenance-hero.webp', position: '65% 58%', width: 950, height: 1187 },
    tasks: maintenanceOptions,
  },
  'pest-control': {
    headline: ['Take back', 'your space.'],
    summary: 'Enquire about help with ants, cockroaches, rodents and other pest concerns around your property.',
    explore: 'Explore pest control',
    hero: '/media/service-overview/pest-control.webp',
    mobilePosition: '70% 68%',
    directoryPhoto: { src: '/media/services/pest-hero.webp', position: '50% 56%', width: 1600, height: 800 },
    tasks: pestOptions,
  },
} as const satisfies OverviewByService;
