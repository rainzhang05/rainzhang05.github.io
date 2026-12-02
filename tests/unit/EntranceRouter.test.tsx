import { afterEach, describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { EntranceRouter } from '@/components/site/EntranceRouter';

const pathname = vi.hoisted(() => ({ current: '/' }));
vi.mock('next/navigation', () => ({ usePathname: () => pathname.current }));

const root = document.documentElement;

afterEach(() => {
  delete root.dataset.entrance;
  window.location.hash = '';
  pathname.current = '/';
});

/**
 * The inline script decides what arrives on a first load; this is what keeps
 * the answer right once the router is the one moving between pages.
 */
describe('EntranceRouter', () => {
  it('renders nothing', () => {
    const { container } = render(<EntranceRouter />);

    expect(container).toBeEmptyDOMElement();
  });

  it('names the section a home page was opened at', () => {
    window.location.hash = '#work';
    render(<EntranceRouter />);

    expect(root.dataset.entrance).toBe('work');
  });

  it('is the first screen when there is no section in the address', () => {
    render(<EntranceRouter />);

    expect(root.dataset.entrance).toBe('intro');
  });

  it('clears a section behind it on the way to the resume', () => {
    window.location.hash = '#contact';
    const { rerender } = render(<EntranceRouter />);
    expect(root.dataset.entrance).toBe('contact');

    pathname.current = '/resume';
    rerender(<EntranceRouter />);

    expect(root.dataset.entrance).toBe('intro');
  });
});
