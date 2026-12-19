import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { initialDraft } from '@/features/quote/model';
import { quoteUrl, services, serviceUrl } from '@/lib/services';
import { serviceOverview } from './overview';

describe('service overview', () => {
  it('has a unique local cinematic hero and valid directory photo for each service', () => {
    const backgrounds = services.map(service => serviceOverview[service.id].hero);
    expect(new Set(backgrounds).size).toBe(services.length);
    for (const service of services) {
      const { hero, directoryPhoto } = serviceOverview[service.id];
      expect(hero).toMatch(/^\/media\/service-overview\//);
      expect(existsSync(resolve('public', hero.slice(1)))).toBe(true);
      expect(existsSync(resolve('public', directoryPhoto.src.slice(1)))).toBe(true);
      expect(serviceUrl(service.id)).toBe('/services/' + service.id);
    }
  });

  it('exposes every actual quote task once and preselects it without adding a parallel taxonomy', () => {
    for (const service of services) {
      const tasks = serviceOverview[service.id].tasks.map(task => task.task);
      expect(tasks).toEqual([...service.tasks]);
      expect(new Set(tasks).size).toBe(tasks.length);
      for (const task of tasks) {
        const url = new URL(quoteUrl(service.id, task), 'https://example.test');
        const draft = initialDraft(url.searchParams);
        expect(draft.service).toBe(service.id);
        expect(draft.task).toBe(task);
      }
    }
  });
});
