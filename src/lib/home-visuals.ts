import { getService, type ServiceId } from './services';

export interface HomeVisual {
  src: string;
  alt: string;
  position: string;
}

interface HomeServiceVisuals {
  /** Portrait crop. Separate slot for campaign-specific photography. */
  fan: HomeVisual;
  /** Wide editorial crop. Independent from the fan so the image can tell a different story. */
  feature: HomeVisual;
}

function stockFallback(id: ServiceId, position?: string): HomeVisual {
  const service = getService(id);
  if (!service) throw new Error('Missing homepage visual source for '+id);
  return { src: service.image, alt: service.alt, position: position ?? service.position };
}

/**
 * Each cell is independently replaceable with the approved local asset's src, alt and crop position.
 * Existing local stock assets are intentional temporary fallbacks.
 */
export const homeVisuals = {
  delivery: {
    fan: stockFallback('delivery'),
    feature: stockFallback('delivery', '50% 52%'),
  },
  'property-maintenance': {
    fan: stockFallback('property-maintenance'),
    feature: stockFallback('property-maintenance', '50% 47%'),
  },
  'pest-control': {
    fan: stockFallback('pest-control'),
    feature: stockFallback('pest-control', '50% 48%'),
  },
} satisfies Record<ServiceId, HomeServiceVisuals>;

/** Optional wide local campaign visual; the original schematic is the current fallback. */
export const homeCoverageVisual: HomeVisual | null = null;
