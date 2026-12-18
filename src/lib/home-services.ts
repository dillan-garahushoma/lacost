import type { Service, ServiceId } from './services';

type FeaturedTasks = {
  [Id in ServiceId]: readonly Extract<Service,{id:Id}>['tasks'][number][];
};

/** Curated examples, validated against each service's real quote options by TypeScript. */
export const featuredTasks = {
  delivery: ['Packages and parcels', 'Document delivery', 'Small to medium loads'],
  'property-maintenance': ['General repairs and handyman work', 'Painting and touch-ups', 'Garden and outdoor maintenance'],
  'pest-control': ['Ants', 'Cockroaches', 'Rodents', 'Termites'],
} as const satisfies FeaturedTasks;

/** Roving tab selection for keyboard access. Null means the key should retain its usual browser behaviour. */
export function nextServiceTab(key: string, current: number, count: number): number | null {
  if (count <= 0) return null;
  switch (key) {
    case 'ArrowDown': case 'ArrowRight': return (current + 1) % count;
    case 'ArrowUp': case 'ArrowLeft': return (current - 1 + count) % count;
    case 'Home': return 0;
    case 'End': return count - 1;
    default: return null;
  }
}
