import { afterEach, describe, expect, it } from 'vitest';
import { prefersReducedMotion } from '@/lib/reducedMotion';
import { mockMatchMedia, type MatchMediaController } from '@/tests/setup/dom-mocks';

let media: MatchMediaController | null = null;

afterEach(() => {
  media?.restore();
  media = null;
});

describe('prefersReducedMotion', () => {
  it('answers for the preference as it is when asked', () => {
    media = mockMatchMedia(true);
    expect(prefersReducedMotion()).toBe(true);

    media.restore();
    media = mockMatchMedia(false);
    expect(prefersReducedMotion()).toBe(false);
  });
});
