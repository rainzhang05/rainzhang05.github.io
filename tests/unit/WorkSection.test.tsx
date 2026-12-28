import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WorkSection } from '@/components/site/WorkSection';
import { en, ja } from '@/lib/content';

function setup(openId: string | null = null, copy = en) {
  const onToggle = vi.fn();
  const onShow = vi.fn();
  const { container } = render(
    <WorkSection copy={copy} openId={openId} onToggle={onToggle} onShow={onShow} />
  );
  return { container, onToggle, onShow };
}

const card = (id: string) => document.getElementById(`row-${id}`)!;
const panel = (id: string) => document.getElementById(`panel-${id}`)!;
const tile = (id: string) => card(id).querySelector<HTMLElement>('.work-tile')!;
const place = (el: Element, name: string) =>
  el.closest<HTMLElement>('.work-item')!.style.getPropertyValue(name);

/** Whether `a` comes before `b` in the document, which is the order it is read in. */
const before = (a: Element, b: Element) =>
  (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;

describe('WorkSection', () => {
  it('anchors itself at the id the nav links to', () => {
    const { container } = setup();

    expect(container.querySelector('section')).toHaveAttribute('id', 'work');
  });

  it('renders one list under one heading, a project to an item', () => {
    const { container } = setup();

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(en.sections.work);
    const lists = container.querySelectorAll('ul');
    expect(lists).toHaveLength(1);
    expect(lists[0].children).toHaveLength(en.projects.length);
  });

  it('gives every project a card with a toggle, named for the project', () => {
    setup();

    en.projects.forEach((project) => {
      expect(screen.getByRole('article', { name: project.title })).toBe(card(project.id));
      expect(
        screen.getByRole('button', { name: `${en.labels.expand} ${project.title}` })
      ).toBeInTheDocument();
    });
  });

  it('gives every project the same heading level', () => {
    setup();

    en.projects.forEach((project) => {
      expect(screen.getByRole('heading', { level: 3, name: project.title })).toBeInTheDocument();
    });
    expect(screen.queryAllByRole('heading', { level: 4 })).toHaveLength(0);
  });

  it('badges exactly the projects that are still maintained, outside the heading', () => {
    setup();

    const maintained = en.projects.filter((p) => p.maintained).map((p) => p.title);
    expect(maintained).toEqual(['WebAuthn Developer Platform', 'FIDO2 Software Authenticator']);

    en.projects.forEach((project) => {
      const badge = within(card(project.id)).queryByText(en.labels.maintained);
      if (project.maintained) {
        expect(badge).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: project.title })).not.toContainElement(badge);
      } else {
        expect(badge).toBeNull();
      }
    });
  });

  it('keeps the projects in the order the content lists them', () => {
    setup();

    const shown = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(shown).toEqual(en.projects.map((p) => p.title));
  });

  it('shows the primary marks and every project link without being opened', () => {
    setup();

    en.projects.forEach((project) => {
      const shown = within(card(project.id));
      project.primary.forEach((name) => {
        expect(shown.queryAllByText(name).length).toBeGreaterThan(0);
      });
      project.links.forEach((link) => {
        expect(shown.getByRole('link', { name: `${link.label} ${project.title}` })).toHaveAttribute(
          'href',
          link.href
        );
      });
      expect(card(project.id).querySelectorAll('a')).toHaveLength(project.links.length);
    });
  });

  it('gives no two links the same name for different places', () => {
    setup();

    const links = screen.getAllByRole('link');
    const names = links.map((link) => link.textContent!.replace(/\s+/g, ' '));
    expect(new Set(names).size).toBe(names.length);
  });

  it('leaves no links in the panel — they all sit on the card', () => {
    setup();

    en.projects.forEach((project) => {
      expect(panel(project.id).querySelectorAll('a')).toHaveLength(0);
    });
  });

  it('fills a panel with the write-up, stack and status, and no picture', () => {
    const project = en.projects[0];
    setup(project.id);
    const details = panel(project.id);

    project.sections.forEach((section) => {
      expect(within(details).getByText(section.label)).toBeInTheDocument();
      // Not getByText: a name that must not be cut in half is a span of its own.
      expect(details).toHaveTextContent(section.text);
    });
    expect(within(details).getByText(en.labels.stack)).toBeInTheDocument();
    expect(within(details).getByText(project.status)).toBeInTheDocument();
    // The card above is showing it already.
    expect(details.querySelector('img[src*="projects"]')).toBeNull();
  });
});

describe('a project’s picture', () => {
  it('is on the card for every project: a screenshot, or a drawing of what it is', () => {
    setup();

    en.projects.forEach((project) => {
      // One or the other, never both and never neither.
      expect(Boolean(project.image), project.id).toBe(!project.diagram);
      const shown = within(tile(project.id));
      if (project.image) {
        expect(shown.getByAltText(project.image.alt)).toBeInTheDocument();
      } else {
        expect(shown.getAllByRole('listitem').map((step) => step.textContent)).toEqual(
          project.diagram!.map(({ part, note }) => part + note)
        );
      }
    });
  });

  it('is one sheet, with no box and no colour around it', () => {
    setup();

    en.projects.forEach((project) => {
      const [sheet, ...rest] = tile(project.id).children;

      expect(rest, project.id).toHaveLength(0);
      expect(sheet).toHaveClass('work-sheet');
      for (const el of [tile(project.id), sheet]) {
        expect(el.className).not.toMatch(/\b(?:border|ring|shadow)\b/);
      }
      expect(tile(project.id).className).not.toMatch(/\bbg-/);
      // A screenshot brings its own ground; only a drawing needs to be given one.
      expect(/\bbg-sheet\b/.test(sheet.className)).toBe(Boolean(project.diagram));
    });
  });

  it('is read after the heading, though it stands above it', () => {
    setup();

    en.projects.forEach((project) => {
      const heading = screen.getByRole('heading', { name: project.title });
      expect(before(heading, tile(project.id))).toBe(true);
      expect(tile(project.id)).toHaveClass('row-start-1');
      expect(heading).toHaveClass('row-start-2');
    });
  });

  it('asks next/image for a larger file only where it is drawn larger', () => {
    setup();
    const widest = (id: string) =>
      Number(
        tile(id)
          .querySelector('img')!
          .sizes.match(/(\d+)px$/)![1]
      );

    // 476px of tile, less the tenth of it left open beside the sheet.
    expect(widest('work-mnt-platform')).toBe(428);
    expect(widest('work-webauthn')).toBe(756);
    const drawn = (id: string) => tile(id).querySelector('img')!.parentElement!.style.width;
    // The whole window, but for the one product that is all small type.
    expect(drawn('work-mnt-platform')).toBe('100%');
    expect(drawn('work-webauthn')).toBe('176.5%');
  });

  it('opens the project, as a shortcut to the toggle and not a second control', async () => {
    const user = userEvent.setup();
    const { onShow, onToggle } = setup();
    const project = en.projects[0];

    await user.click(tile(project.id));

    expect(onShow).toHaveBeenCalledWith(project.id);
    expect(onToggle).not.toHaveBeenCalled();
    // One tab stop for it, not two.
    expect(tile(project.id)).not.toHaveAttribute('tabindex');
    expect(within(card(project.id)).getAllByRole('button')).toHaveLength(1);
  });

  it('is not what the toggle reports', async () => {
    const user = userEvent.setup();
    const { onShow, onToggle } = setup();
    const project = en.projects[0];

    await user.click(screen.getByRole('button', { name: `${en.labels.expand} ${project.title}` }));

    expect(onToggle).toHaveBeenCalledWith(project.id);
    expect(onShow).not.toHaveBeenCalled();
  });
});

describe('two projects to a line', () => {
  it('puts a pair side by side on the same rows, and the next pair below it', () => {
    setup();
    const at = (index: number, name: string) => place(card(en.projects[index].id), name);

    expect([0, 1, 2, 3].map((i) => at(i, '--card-column'))).toEqual(['1', '2', '1', '2']);
    expect(at(0, '--card-row')).toBe(at(1, '--card-row'));
    expect(at(2, '--card-row')).toBe(at(3, '--card-row'));
    expect(Number(at(2, '--card-row'))).toBeGreaterThan(Number(at(0, '--panel-row')));
  });

  it('opens both of a pair in one place, under the pair', () => {
    setup();
    const [left, right] = en.projects;
    const row = (id: string) => Number(place(panel(id), '--panel-row'));

    expect(row(left.id)).toBe(row(right.id));
    // The six rows the cards share come first.
    expect(row(left.id)).toBe(Number(place(card(left.id), '--card-row')) + 6);
  });

  it('has a row for each where no script runs and both stand open', () => {
    setup();
    const alone = en.projects.map((p) => place(panel(p.id), '--panel-row-alone'));

    expect(new Set(alone).size).toBe(en.projects.length);
  });

  it('says so to the panel whose neighbour is the open one, and to no other', () => {
    const [left, right] = en.projects;
    setup(right.id);

    expect(panel(left.id)).toHaveAttribute('data-beside', 'open');
    en.projects
      .filter((p) => p.id !== left.id)
      .forEach((p) => expect(panel(p.id)).not.toHaveAttribute('data-beside'));
  });

  it('names the panel under the pair without saying the name twice to a screen reader', () => {
    const project = ja.projects[1];
    setup(project.id, ja);

    const title = within(panel(project.id)).getByText(project.title);
    expect(title).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getAllByRole('heading', { name: project.title })).toHaveLength(1);
    expect(panel(project.id)).toHaveAttribute('aria-labelledby', `title-${project.id}`);
  });
});
