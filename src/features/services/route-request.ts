/** Only suburb-level values belong in this enquiry. Never persist these in URLs. */
export function validSuburb(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length >= 2 && value.length <= 100;
}

export function readDeliveryRoute(state: unknown): { pickup: string; destination: string } {
  if (typeof state !== 'object' || state === null) return { pickup: '', destination: '' };
  const value = state as Record<string, unknown>;
  return {
    pickup: validSuburb(value.pickup) ? value.pickup.trim() : '',
    destination: validSuburb(value.destination) ? value.destination.trim() : '',
  };
}
