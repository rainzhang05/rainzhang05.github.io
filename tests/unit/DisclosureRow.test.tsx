import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DisclosureRow } from '@/components/site/DisclosureRow';

const labels = { expand: 'Show details', collapse: 'Hide details' };

function renderRow(overrides: Partial<Parameters<typeof DisclosureRow>[0]> = {}) {
  const onToggle = vi.fn();
  const props = {
    id: 'work-travel',
    meta: 'Jan 2025',
    title: 'Travel advisor',
    summary: 'A trip planner.',
    open: false,
    onToggle,
    labels,
    children: <p>Panel body</p>,
    ...overrides,
  };
  render(
    <ul>
      <DisclosureRow {...props} />
    </ul>
  );
  return { onToggle };
}

describe('DisclosureRow', () => {
  it('wires the button to its panel', () => {
    renderRow();

    const button = screen.getByRole('button', { name: 'Show details Travel advisor' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-controls', 'panel-work-travel');
    expect(document.getElementById('panel-work-travel')).toHaveAttribute(
      'aria-labelledby',
      'title-work-travel'
    );
    expect(document.getElementById('title-work-travel')).toHaveTextContent('Travel advisor');
  });

  it('gives the row an id the page can scroll to', () => {
    renderRow();

    expect(document.getElementById('row-work-travel')).toBeInTheDocument();
  });

  it('hides a closed panel from the tab order', () => {
    renderRow();

    expect(document.getElementById('panel-work-travel')).toHaveAttribute('data-open', 'false');
  });

  it('reveals the panel when open', () => {
    renderRow({ open: true });

    const button = screen.getByRole('button', { name: 'Hide details Travel advisor' });
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('panel-work-travel')).toHaveAttribute('data-open', 'true');
  });

  it('keeps panel content in the DOM while closed, so opening is instant', () => {
    renderRow();

    expect(screen.getByText('Panel body')).toBeInTheDocument();
  });

  it('reports a toggle when the chevron is pressed', async () => {
    const user = userEvent.setup();
    const { onToggle } = renderRow();

    await user.click(screen.getByRole('button', { name: 'Show details Travel advisor' }));
    expect(onToggle).toHaveBeenCalledWith('work-travel');
  });

  it('opens only from its chevron, never from the text of the row', async () => {
    const user = userEvent.setup();
    const { onToggle } = renderRow({ subtitle: 'MNT Realty · Vancouver, BC' });

    await user.click(screen.getByRole('heading', { name: 'Travel advisor' }));
    await user.click(screen.getByText(/MNT Realty/));
    await user.click(screen.getByText('A trip planner.'));
    expect(onToggle).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Show details Travel advisor' }));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('is the only control in a collapsed row', () => {
    renderRow();

    const row = document.getElementById('row-work-travel')!;
    const panel = document.getElementById('panel-work-travel')!;
    const controls = Array.from(row.querySelectorAll('button')).filter((el) => !panel.contains(el));
    expect(controls).toHaveLength(1);
    expect(controls[0]).toHaveAttribute('id', 'button-work-travel');
  });

  it('swaps its affordance label with its state', () => {
    const { rerender } = render(
      <ul>
        <DisclosureRow
          id="a"
          meta="2025"
          title="A"
          summary="s"
          open={false}
          onToggle={() => {}}
          labels={labels}
        >
          <p>body</p>
        </DisclosureRow>
      </ul>
    );
    expect(document.getElementById('button-a')).toHaveTextContent('Show details');
    expect(screen.getByRole('button', { name: 'Show details A' })).toBeInTheDocument();

    rerender(
      <ul>
        <DisclosureRow
          id="a"
          meta="2025"
          title="A"
          summary="s"
          open
          onToggle={() => {}}
          labels={labels}
        >
          <p>body</p>
        </DisclosureRow>
      </ul>
    );
    expect(document.getElementById('button-a')).toHaveTextContent('Hide details');
    expect(screen.getByRole('button', { name: 'Hide details A' })).toBeInTheDocument();
  });

  it('draws both labels in one place, and gives the reader only the one that shows', () => {
    renderRow();
    const button = document.getElementById('button-work-travel')!;
    const [shown, hidden] = [screen.getByText('Show details'), screen.getByText('Hide details')];

    // One on top of the other, so the toggle is the same width open and shut
    // and nothing beside it moves when it is pressed.
    expect(button).toContainElement(shown);
    expect(button).toContainElement(hidden);
    for (const word of [shown, hidden]) expect(word).toHaveClass('col-start-1', 'row-start-1');
    expect(shown).not.toHaveAttribute('aria-hidden');
    expect(hidden).toHaveAttribute('aria-hidden', 'true');
    expect(hidden).toHaveClass('opacity-0');
  });

  it('renders the date column, subtitle and summary', () => {
    renderRow({ subtitle: 'MNT Realty · Vancouver, BC' });
    const row = document.getElementById('row-work-travel')!;

    expect(screen.getByText('Jan 2025')).toBeInTheDocument();
    expect(row).toHaveTextContent('MNT Realty · Vancouver, BC');
    expect(screen.getByText('A trip planner.')).toBeInTheDocument();
  });

  it('keeps the title to itself: the mark stands with the dates', () => {
    renderRow({ mark: <img src="/logos/x.png" alt="Company" /> });

    const mark = screen.getByAltText('Company');
    expect(screen.getByRole('heading', { name: 'Travel advisor' })).not.toContainElement(mark);
    expect(screen.getByText('Jan 2025').parentElement).toContainElement(mark);
  });

  it('titles a sub-list row at the level it is given', () => {
    renderRow({ headingLevel: 'h4' });

    expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent('Travel advisor');
  });
});
