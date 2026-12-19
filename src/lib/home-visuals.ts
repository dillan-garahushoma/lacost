import type { ServiceId } from './services';

export interface HomeVisual {
  src: string;
  alt: string;
  position: string;
  mobilePosition?: string;
  width?: number;
  height?: number;
}

interface HomeServiceVisuals {
  /** Portrait campaign image for the hero fan. */
  fan: HomeVisual;
  /** Independent wide editorial composition for the service explorer. */
  feature: HomeVisual;
}

function campaignVisual(
  file: string,
  alt: string,
  position: string,
  aspect: 'portrait' | 'landscape',
  mobilePosition?: string,
): HomeVisual {
  return {
    src: `/media/home/${file}.webp`,
    alt,
    position,
    mobilePosition,
    width: aspect === 'portrait' ? 864 : 1400,
    height: aspect === 'portrait' ? 1152 : 700,
  };
}

/** Illustrative AI-generated campaign images, not depictions of verified employees or completed work. */
export const homeVisuals = {
  delivery: {
    fan: campaignVisual('delivery-fan', 'Courier carrying a parcel beside a white delivery van', '50% 8%', 'portrait', '50% 45%'),
    feature: campaignVisual('delivery-feature', 'Courier handing a parcel to a customer outside a home beside a van', '52% 50%', 'landscape'),
  },
  'property-maintenance': {
    fan: campaignVisual('maintenance-fan', 'Tradesperson painting the outside wall of a home with a roller', '50% 40%', 'portrait', '50% 34%'),
    feature: campaignVisual('maintenance-feature', 'Tradesperson pressure-washing paving outside a home', '42% 50%', 'landscape'),
  },
  'pest-control': {
    fan: campaignVisual('pest-fan', 'Inspector using a flashlight beside a closed rodent monitoring station', '50% 15%', 'portrait', '50% 72%'),
    feature: campaignVisual('pest-feature', 'Inspector checking an under-sink cabinet with a flashlight', '57% 50%', 'landscape'),
  },
} satisfies Record<ServiceId, HomeServiceVisuals>;

/** Retain the original schematic coverage illustration for a lighter composition. */
export const homeCoverageVisual: HomeVisual | null = null;
