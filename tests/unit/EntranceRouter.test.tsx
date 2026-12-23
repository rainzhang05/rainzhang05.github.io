import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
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

describe('EntranceRouter focus', () => {
  const work = document.createElement('section');
  work.id = 'work';
  work.tabIndex = -1;

  beforeEach(() => {
    document.body.append(work);
    pathname.current = '/resume';
    window.history.replaceState({}, '', '/resume');
  });

  afterEach(() => {
    work.blur();
    work.remove();
    window.history.replaceState(null, '', '/');
  });

  /** The router commits the new address and the new pathname together. */
  const arriveAtWork = (rerender: (ui: React.ReactNode) => void, step = false) => {
    window.history.replaceState({}, '', '/#work');
    if (step) window.dispatchEvent(new PopStateEvent('popstate', { state: {} }));
    pathname.current = '/';
    rerender(<EntranceRouter />);
  };

  it('follows a link into the section it named', () => {
    const { rerender } = render(<EntranceRouter />);
    arriveAtWork(rerender);

    expect(work).toHaveFocus();
  });

  it('stays where it is on a first load', () => {
    pathname.current = '/';
    window.history.replaceState({}, '', '/#work');
    render(<EntranceRouter />);

    expect(work).not.toHaveFocus();
  });

  it('stays where it is on a history step', () => {
    const { rerender } = render(<EntranceRouter />);
    arriveAtWork(rerender, true);

    expect(work).not.toHaveFocus();
  });

  it.each([
    ['an in-page link', '/resume#main', {}],
    ['an entry the router ignores', '/', null],
  ])('follows a link after a popstate from %s', (_, address, state) => {
    const { rerender } = render(<EntranceRouter />);
    window.history.replaceState(state, '', address);
    window.dispatchEvent(new PopStateEvent('popstate', { state }));
    arriveAtWork(rerender);

    expect(work).toHaveFocus();
  });
});
