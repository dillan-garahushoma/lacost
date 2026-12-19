import { describe, expect, it } from 'vitest';
import { readDeliveryRoute, validSuburb } from './route-request';
import { initialDraft } from '@/features/quote/model';

describe('service route enquiry handoff', () => {
  it('validates and trims suburb-level input', () => {
    expect(readDeliveryRoute({pickup: ' Pinetown ', destination: ' Durban Central '})).toEqual({pickup:'Pinetown',destination:'Durban Central'});
  });
  it('rejects blank, oversized and malformed values', () => {
    expect(validSuburb(' ')).toBe(false);
    expect(validSuburb('x'.repeat(101))).toBe(false);
    expect(readDeliveryRoute({pickup:42,destination:' '})).toEqual({pickup:'',destination:''});
  });
  it('prefills delivery quote but not maintenance or pest requests', () => {
    const route = { pickup:'Pinetown', destination:'Durban Central' };
    expect(initialDraft(new URLSearchParams('service=delivery&task=Document+delivery'), route)).toMatchObject({...route, task:'Document delivery'});
    expect(initialDraft(new URLSearchParams('service=pest-control&task=Ants'), route)).toMatchObject({pickup:'',destination:'',task:'Ants'});
  });
});
