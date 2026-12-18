import { Truck, Wrench, ShieldCheck } from 'lucide-react';

export const PHONE = '065 034 2662';
export const PHONE_URI = 'tel:+27650342662';
export const WA_NUMBER = '27650342662';
export const WA_URL = 'https://wa.me/' + WA_NUMBER;

export const services = [
  { id: 'delivery', title: 'Delivery services', short: 'Delivery', icon: Truck,
    headline: 'From here to there, made easy.',
    description: 'Get your packages, documents and small-to-medium loads moving around Durban and surrounding areas.',
    image: '/media/delivery.webp', alt: 'Cardboard packages being loaded into a yellow delivery van', position: 'center 50%',
    tasks: ['Packages and parcels', 'Document delivery', 'Small to medium loads', 'Other delivery'],
    detail: 'Tell us what needs moving, where it is being collected and where it needs to go. Elias can confirm availability and the cost before you arrange the delivery.',
    notes: ['Include both collection and destination suburbs.', 'Share the approximate size or weight of the load.', 'Confirm collection times directly before making arrangements.'] },
  { id: 'property-maintenance', title: 'Property maintenance', short: 'Maintenance', icon: Wrench,
    headline: 'Keep your space working for you.',
    description: 'Practical help with everyday repairs, painting, outdoor upkeep and property maintenance.',
    image: '/media/maintenance.webp', alt: 'A worker using a power tool on a timber deck', position: 'center 48%',
    tasks: ['General repairs and handyman work', 'Painting and touch-ups', 'Minor plumbing', 'Minor electrical enquiry', 'Garden and outdoor maintenance', 'Pressure washing', 'Other maintenance'],
    detail: 'From a small repair to a list of maintenance tasks, explain what needs attention and request a quote for the work.',
    notes: ['Describe the issue and whether materials are needed.', 'Send photos to Elias on WhatsApp if they help explain the job.', 'Electrical and other regulated work must be confirmed with a suitably authorised provider.'] },
  { id: 'pest-control', title: 'Pest control', short: 'Pest control', icon: ShieldCheck,
    headline: 'Feel more at ease in your space.',
    description: 'Enquire about assistance with common household pests, including ants, cockroaches, rodents, termites and mosquitoes.',
    image: '/media/protection.webp', alt: 'A cared-for residential entrance with green foliage', position: 'center 55%',
    tasks: ['Ants', 'Cockroaches', 'Rodents', 'Termites', 'Mosquitoes', 'Other pest concern'],
    detail: 'Let us know what you have noticed, where it is happening and whether the issue is ongoing. Confirm the appropriate treatment, operator credentials and any precautions before work begins.',
    notes: ['Describe where you have noticed pest activity.', 'Let Elias know about children, pets or any specific concerns.', 'Confirm registered pest control operator details and treatment scope before booking.'] },
] as const;

export type ServiceId = (typeof services)[number]['id'];
export type Service = (typeof services)[number];
export function getService(id: string | undefined): Service | undefined {
  return services.find(s => s.id === id);
}
export function serviceUrl(id: ServiceId): string { return '/services/' + id; }
export function quoteUrl(id?: ServiceId, task?: string): string {
  const p = new URLSearchParams();
  if (id) p.set('service', id);
  if (task) p.set('task', task);
  return '/quote' + (p.size ? '?' + p.toString() : '');
}
