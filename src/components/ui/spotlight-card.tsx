import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

interface GlowCardProps {
  children?: ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange';
  size?: 'sm' | 'md' | 'lg';
  width?: string | number;
  height?: string | number;
  customSize?: boolean;
}
const colors = {
  blue: '37 99 235', purple: '147 51 234', green: '22 163 74',
  red: '220 38 38', orange: '234 88 12',
};
const sizeMap = { sm: 'w-48 min-h-64', md: 'w-64 min-h-80', lg: 'w-80 min-h-96' };

/** Adapted from the supplied GlowCard: localized pointer tracking, fixed brand hue, no global listeners,
 * no touch-action suppression, and no injected stylesheet per instance. */
export function GlowCard({ children, className, glowColor = 'blue', size = 'md', width, height, customSize = false }: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--spot-x', (event.clientX - rect.left) + 'px');
    ref.current.style.setProperty('--spot-y', (event.clientY - rect.top) + 'px');
  }
  const style = { '--spot-color': colors[glowColor], width, height } as CSSProperties;
  return <div ref={ref} data-glow onPointerMove={trackPointer} style={style}
    className={cn('spotlight-card', !customSize && sizeMap[size], className)}>{children}</div>;
}
