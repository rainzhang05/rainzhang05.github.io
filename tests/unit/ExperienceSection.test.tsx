import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExperienceSection } from '@/components/site/ExperienceSection';
import { en } from '@/lib/content';

function setup(openId: string | null = null) {
  const onToggle = vi.fn();
  const onOpenProject = vi.fn();
  render(
    <ExperienceSection
      copy={en}
      openId={openId}
      onToggle={onToggle}
      onOpenProject={onOpenProject}
    />
  );
  return { onToggle, onOpenProject };
}

describe('ExperienceSection', () => {
  it('anchors itself at the id the nav links to', () => {
    const { container } = render(
      <ExperienceSection copy={en} openId={null} onToggle={() => {}} onOpenProject={() => {}} />
    );

    expect(container.querySelector('section')).toHaveAttribute('id', 'experience');
  });

  it('renders a row per experience, with its role, org line and dates', () => {
    setup();

    en.experiences.forEach((item) => {
      expect(
        screen.getByRole('button', { name: `${en.labels.expand} ${item.role}` })
      ).toBeInTheDocument();
      expect(document.getElementById(`row-${item.id}`)).toHaveTextContent(item.orgLine);
      expect(screen.getByText(item.dates)).toBeInTheDocument();
    });
  });

  it('shows each company mark with the organisation as its alt text', () => {
    setup();

    en.experiences
      .filter((item) => item.mark)
      .forEach((item) => {
        const mark = screen.getByAltText(item.org);
        const { width, height } = item.mark!;
        expect(mark).toHaveAttribute('src', item.mark!.src);
        // One cap height for every mark, whatever shape the source file is,
        // give or take a declared optical scale.
        const h = Math.round(18 * (item.mark!.scale ?? 1));
        expect(mark).toHaveAttribute('height', String(h));
        expect(mark).toHaveAttribute('width', String(Math.round((width / height) * h)));
      });
  });

  it('stands each mark under its dates, so every title starts on the content line', () => {
    setup();

    en.experiences
      .filter((item) => item.mark)
      .forEach((item) => {
        const mark = screen.getByAltText(item.org);
        const heading = screen.getByRole('heading', { name: item.role });

        // The marks are 26 and 74px wide. In front of the titles they gave the
        // two rows two different left edges.
        expect(heading).not.toContainElement(mark);
        expect(heading).toHaveTextContent(new RegExp(`^${item.role}$`));
        expect(screen.getByText(item.dates).parentElement).toContainElement(mark);
      });
  });

  it('reports which row was clicked', async () => {
    const user = userEvent.setup();
    const { onToggle } = setup();
    const first = en.experiences[0];

    await user.click(screen.getByRole('button', { name: `${en.labels.expand} ${first.role}` }));

    expect(onToggle).toHaveBeenCalledWith(first.id);
  });

  it('lists the technologies of an open row', () => {
    const withTech = en.experiences[0];
    setup(withTech.id);

    const panel = document.getElementById(`panel-${withTech.id}`)!;
    withTech.tech.forEach((name) => {
      expect(within(panel).getByText(name)).toBeInTheDocument();
    });
  });

  it('opens a related project by its title rather than its id', async () => {
    const user = userEvent.setup();
    const withRelated = en.experiences.find((e) => e.related.length > 0)!;
    const { onOpenProject } = setup(withRelated.id);

    const targetId = withRelated.related[0];
    const target = en.projects.find((p) => p.id === targetId)!;
    const panel = document.getElementById(`panel-${withRelated.id}`)!;

    await user.click(within(panel).getByRole('button', { name: target.title }));

    expect(onOpenProject).toHaveBeenCalledWith(targetId);
  });

  it('drops the related-work block for a role that has none', () => {
    const withoutRelated = en.experiences.find((e) => e.related.length === 0);
    if (!withoutRelated) return;

    setup(withoutRelated.id);
    const panel = document.getElementById(`panel-${withoutRelated.id}`)!;

    expect(within(panel).queryByText(en.labels.relatedWork)).toBeNull();
  });
});
