import { describe, expect, it } from 'vitest';
import { emptyDraft, initialDraft, validateDetails, makeMessage, whatsappQuoteUrl, validateName } from './model';

const delivery = { ...emptyDraft, service: 'delivery' as const, task: 'Packages and parcels', pickup: 'Pinetown', destination: 'Durban', details: 'Two small boxes', name: 'Sam' };
describe('quote journey', () => {
  it('accepts a valid service and task deep link', () => expect(initialDraft(new URLSearchParams('service=pest-control&task=Ants'))).toMatchObject({service:'pest-control',task:'Ants'}));
  it('rejects an unknown or mismatched task', () => expect(initialDraft(new URLSearchParams('service=delivery&task=Ants')).task).toBe(''));
  it('requires delivery locations and description', () => expect(validateDetails({...emptyDraft,service:'delivery'})).toMatchObject({pickup:expect.any(String),destination:expect.any(String),details:expect.any(String)}));
  it('uses suburb for maintenance rather than a delivery address', () => expect(validateDetails({...emptyDraft,service:'property-maintenance',task:'Painting and touch-ups',suburb:'Durban',details:'Paint two doors'})).toEqual({}));
  it('rejects empty names', () => expect(validateName(' ')).toBeDefined());
  it('validates a completed delivery request', () => expect(validateDetails(delivery)).toEqual({}));
  it('encodes a real WhatsApp destination and the summary', () => {
    const url = new URL(whatsappQuoteUrl(delivery));
    expect(url.hostname).toBe('wa.me');
    expect(url.pathname).toBe('/27650342662');
    expect(url.searchParams.get('text')).toContain('Collection: Pinetown');
  });
  it('will not prepare an incomplete request', () => expect(() => makeMessage(emptyDraft)).toThrow());
});
