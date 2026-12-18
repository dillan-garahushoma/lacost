import { describe, expect, it } from 'vitest';
import { featuredTasks, nextServiceTab } from './home-services';
import { homeVisuals } from './home-visuals';
import { services, quoteUrl } from './services';

describe('homepage service discovery', () => {
  it('maps every curated task to a valid service-specific enquiry', () => {
    for (const service of services) {
      for (const task of featuredTasks[service.id]) {
        expect(service.tasks).toContain(task);
        const url = new URL(quoteUrl(service.id,task),'https://example.test');
        expect(url.searchParams.get('service')).toBe(service.id);
        expect(url.searchParams.get('task')).toBe(task);
      }
    }
  });
  it('keeps independently replaceable local art-direction slots for all services', () => {
    for (const service of services) {
      expect(homeVisuals[service.id].fan.src).toMatch(/^\/media\//);
      expect(homeVisuals[service.id].feature.src).toMatch(/^\/media\//);
      expect(homeVisuals[service.id].fan).not.toBe(homeVisuals[service.id].feature);
    }
  });
  it('wraps selection in both directions with arrow keys', () => {
    expect(nextServiceTab('ArrowDown',2,3)).toBe(0);
    expect(nextServiceTab('ArrowUp',0,3)).toBe(2);
  });
  it('supports Home, End, and normal browser navigation', () => {
    expect(nextServiceTab('Home',2,3)).toBe(0);
    expect(nextServiceTab('End',0,3)).toBe(2);
    expect(nextServiceTab('Tab',0,3)).toBeNull();
    expect(nextServiceTab('ArrowDown',0,0)).toBeNull();
  });
});
