import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactSection } from '@/components/site/ContactSection';
import { en } from '@/lib/content';
import { site } from '@/lib/site';

describe('ContactSection', () => {
  it('anchors itself at the id the nav links to', () => {
    const { container } = render(<ContactSection copy={en} onCopyEmail={() => {}} />);

    expect(container.querySelector('section')).toHaveAttribute('id', 'contact');
  });

  it('offers every way to get in touch', () => {
    render(<ContactSection copy={en} onCopyEmail={() => {}} />);

    expect(screen.getByRole('link', { name: site.email })).toHaveAttribute(
      'href',
      `mailto:${site.email}`
    );
    expect(screen.getByRole('link', { name: /linkedin\.com/ })).toHaveAttribute(
      'href',
      site.linkedin
    );
    expect(screen.getByRole('link', { name: /github\.com/ })).toHaveAttribute('href', site.github);
  });

  it('writes each address out as it is read, with no scheme and no www', () => {
    render(<ContactSection copy={en} onCopyEmail={() => {}} />);

    const text = (href: string) =>
      screen.getAllByRole('link').find((link) => link.getAttribute('href') === href)?.textContent;

    // Derived from the address itself, so the two cannot come apart.
    expect(text(site.linkedin)).toBe('linkedin.com/in/rainzhang05');
    expect(text(site.github)).toBe('github.com/rainzhang05');
  });

  it('hands the copy action back to the page', async () => {
    const onCopyEmail = vi.fn();
    const user = userEvent.setup();
    render(<ContactSection copy={en} onCopyEmail={onCopyEmail} />);

    await user.click(screen.getByRole('button', { name: en.contact.copy }));

    expect(onCopyEmail).toHaveBeenCalledTimes(1);
  });

  it('answers a copy on the button itself, without renaming it', () => {
    const { rerender } = render(<ContactSection copy={en} onCopyEmail={() => {}} />);
    const glyph = () =>
      screen.getByRole('button', { name: en.contact.copy }).querySelector('svg')!.innerHTML;

    const resting = glyph();
    rerender(<ContactSection copy={en} copied onCopyEmail={() => {}} />);
    expect(glyph()).not.toBe(resting);
  });

  it('labels each address, as a list of terms', () => {
    render(<ContactSection copy={en} onCopyEmail={() => {}} />);

    const terms = [...document.querySelectorAll('#contact dt')].map((term) => term.textContent);
    expect(terms).toEqual([
      en.contact.channels.email,
      en.contact.channels.linkedin,
      en.contact.channels.github,
    ]);
    expect(screen.getByText(en.contact.channels.form)).toBeInTheDocument();
  });

  it('embeds the contact form', () => {
    render(<ContactSection copy={en} onCopyEmail={() => {}} />);

    expect(screen.getByLabelText(en.contact.form.name)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: en.contact.form.submit })).toBeInTheDocument();
  });
});
