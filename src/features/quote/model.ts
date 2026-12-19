import { readDeliveryRoute } from '@/features/services/route-request';
import { getService, WA_URL, type ServiceId } from '@/lib/services';

export interface QuoteDraft {
  service: ServiceId | '';
  task: string;
  pickup: string;
  destination: string;
  suburb: string;
  details: string;
  preferredDate: string;
  name: string;
}
export type QuoteErrors = Partial<Record<keyof QuoteDraft, string>>;
export const emptyDraft: QuoteDraft = { service: '', task: '', pickup: '', destination: '', suburb: '', details: '', preferredDate: '', name: '' };
export function initialDraft(query: URLSearchParams, state?: unknown): QuoteDraft {
  const service = getService(query.get('service') ?? undefined);
  const task = query.get('task') ?? '';
  return { ...emptyDraft, ...(service?.id === 'delivery' ? readDeliveryRoute(state) : {}), service: service?.id ?? '', task: service && (service.tasks as readonly string[]).includes(task) ? task : '' };
}
export function validateDetails(draft: QuoteDraft): QuoteErrors {
  const errors: QuoteErrors = {};
  const service = getService(draft.service);
  if (!service) errors.service = 'Choose a service.';
  if (!service || !(service.tasks as readonly string[]).includes(draft.task)) errors.task = 'Choose what you need help with.';
  if (draft.service === 'delivery') {
    if (draft.pickup.trim().length < 2 || draft.pickup.length > 100) errors.pickup = 'Enter a collection suburb (2–100 characters).';
    if (draft.destination.trim().length < 2 || draft.destination.length > 100) errors.destination = 'Enter a destination suburb (2–100 characters).';
  } else if (draft.suburb.trim().length < 2 || draft.suburb.length > 100) errors.suburb = 'Enter your suburb (2–100 characters).';
  if (draft.details.trim().length < 5 || draft.details.length > 1000) errors.details = 'Describe the job (5–1,000 characters).';
  if (draft.preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(draft.preferredDate)) errors.preferredDate = 'Choose a valid date.';
  return errors;
}
export function validateName(name: string): string | undefined {
  return name.trim().length < 2 || name.length > 80 ? 'Enter your name (2–80 characters).' : undefined;
}
export function makeMessage(draft: QuoteDraft): string {
  const service = getService(draft.service);
  if (!service || Object.keys(validateDetails(draft)).length || validateName(draft.name)) {
    throw new Error('Cannot prepare an incomplete service request.');
  }
  return [
    'Hi Elias, I’d like to request a quote from LA COST.',
    '', 'Name: ' + draft.name.trim(), 'Service: ' + service.title, 'Request: ' + draft.task,
    ...(draft.service === 'delivery' ? ['Collection: ' + draft.pickup.trim(), 'Destination: ' + draft.destination.trim()] : ['Suburb: ' + draft.suburb.trim()]),
    ...(draft.preferredDate ? ['Preferred date: ' + draft.preferredDate] : []),
    'Details: ' + draft.details.trim(), '', 'Please confirm availability and pricing. Thank you!',
  ].join('\n');
}
export function whatsappQuoteUrl(draft: QuoteDraft): string {
  return WA_URL + '?text=' + encodeURIComponent(makeMessage(draft));
}
