import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Intro } from '@/components/site/Intro';
import { en } from '@/lib/content';
import { resumePage, site } from '@/lib/site';

describe('Intro', () => {
  it('carries the page heading', () => {
    render(<Intro copy={en.intro} resumeHref={resumePage.en} onCopyEmail={() => {}} />);

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(en.intro.heading);
  });

  it('states the eyebrow and the body copy', () => {
    const { container } = render(
      <Intro copy={en.intro} resumeHref={resumePage.en} onCopyEmail={() => {}} />
    );

    expect(container).toHaveTextContent(en.intro.eyebrow);
    expect(screen.getByText(en.intro.body)).toBeInTheDocument();
  });

  it('gives the label column one fact to a line, and says each of them once', () => {
    render(<Intro copy={en.intro} resumeHref={resumePage.en} onCopyEmail={() => {}} />);

    for (const fact of en.intro.eyebrow.split(' · ')) {
      // One element, laid out two ways, and not a copy for each width.
      expect(screen.getAllByText(fact)).toHaveLength(1);
      expect(screen.getByText(fact)).toHaveClass('md:block');
    }
  });

  it('sends the resume button to the resume page, not the PDF', () => {
    render(<Intro copy={en.intro} resumeHref={resumePage.en} onCopyEmail={() => {}} />);

    const resume = screen.getByRole('link', { name: en.intro.resume });

    expect(resume).toHaveAttribute('href', resumePage.en);
    expect(resume).not.toHaveAttribute('href', expect.stringContaining('.pdf'));
    expect(resume).not.toHaveAttribute('target');
  });

  it('carries no image — the hero is type only', () => {
    const { container } = render(
      <Intro copy={en.intro} resumeHref={resumePage.en} onCopyEmail={() => {}} />
    );

    expect(container.querySelector('img')).toBeNull();
  });

  it('puts the profiles beside the resume and email buttons, in the same row', () => {
    render(<Intro copy={en.intro} resumeHref={resumePage.en} onCopyEmail={() => {}} />);

    const github = screen.getByRole('link', { name: en.intro.github });
    const linkedin = screen.getByRole('link', { name: en.intro.linkedin });

    expect(github).toHaveAttribute('href', site.github);
    expect(linkedin).toHaveAttribute('href', site.linkedin);
    for (const link of [github, linkedin]) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', expect.stringContaining('noreferrer'));
    }

    // Two pairs in one row, so that a row too narrow for four breaks between
    // them: what is here, and what is elsewhere.
    const here = screen.getByRole('link', { name: en.intro.resume }).parentElement!;
    const elsewhere = github.parentElement!;
    expect(here).toContainElement(screen.getByRole('button', { name: en.intro.copyEmail }));
    expect(elsewhere).toContainElement(linkedin);
    expect(here.nextElementSibling).toBe(elsewhere);
  });

  it('hands the copy-email action back to the page', async () => {
    const onCopyEmail = vi.fn();
    const user = userEvent.setup();
    render(<Intro copy={en.intro} resumeHref={resumePage.en} onCopyEmail={onCopyEmail} />);

    await user.click(screen.getByRole('button', { name: en.intro.copyEmail }));

    expect(onCopyEmail).toHaveBeenCalledTimes(1);
  });

  it('answers the press on the button itself, without renaming it', () => {
    const draw = (copied: boolean) => (
      <Intro copy={en.intro} resumeHref={resumePage.en} copied={copied} onCopyEmail={() => {}} />
    );
    const { rerender } = render(draw(false));
    const glyph = () =>
      screen.getByRole('button', { name: en.intro.copyEmail }).querySelector('svg')!.innerHTML;

    const resting = glyph();
    rerender(draw(true));
    expect(glyph()).not.toBe(resting);
  });
});
