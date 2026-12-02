import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SkipLink } from '@/components/site/SkipLink';

describe('SkipLink', () => {
  it('goes to the main content, under the name it is given', () => {
    render(<SkipLink label="Skip to content" />);

    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
  });

  it('is out of sight until it takes focus', () => {
    render(<SkipLink label="Skip to content" />);

    expect(screen.getByRole('link')).toHaveClass('sr-only', 'focus:not-sr-only');
  });

  it('carries a class from the page it is on', () => {
    render(<SkipLink label="本文へ" className="resume-chrome" />);

    expect(screen.getByRole('link', { name: '本文へ' })).toHaveClass('resume-chrome', 'sr-only');
  });
});
