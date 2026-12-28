import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TechTag, TechTagList } from '@/components/ui/TechTag';

describe('TechTag', () => {
  it('shows the technology mark for a name that has one', () => {
    const { container } = render(<TechTag name="Rust" />);

    const mark = container.querySelector('img');
    expect(mark).toHaveAttribute('src', '/tech/rust.png');
    expect(mark).toHaveAttribute('width', '12');
    expect(mark).toHaveAttribute('height', '12');
    expect(mark).toHaveAttribute('loading', 'eager');
    expect(screen.getByText('Rust')).toBeInTheDocument();
  });

  it('renders a plain pill when the name has no mark, rather than breaking', () => {
    const { container } = render(<TechTag name="Cypress" />);

    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByText('Cypress')).toBeInTheDocument();
  });

  it('flags a mark that needs help on the dark ground, and leaves the rest alone', () => {
    const { container, rerender } = render(<TechTag name="Rust" />);
    expect(container.querySelector('img')).toHaveAttribute('data-on-dark', 'invert');

    rerender(<TechTag name="React" />);
    expect(container.querySelector('img')).not.toHaveAttribute('data-on-dark');
  });

  it('marks are decorative — the name beside them is the accessible text', () => {
    const { container } = render(<TechTag name="Python" />);

    const mark = container.querySelector('img');
    expect(mark).toHaveAttribute('alt', '');
    expect(mark).toHaveAttribute('aria-hidden', 'true');
  });

  it('sizes the mark up in the md variant', () => {
    const { container } = render(<TechTag name="Python" size="md" />);

    expect(container.querySelector('img')).toHaveAttribute('width', '14');
  });

  it('gives a mark that is a word the width to be read at the height of the others', () => {
    const { container } = render(<TechTag name="WebAuthn / FIDO2" />);

    expect(container.querySelector('img')).toHaveAttribute('height', '12');
    expect(container.querySelector('img')).toHaveAttribute('width', '24');
  });

  it('lists every item it is given', () => {
    render(<TechTagList items={['Rust', 'Python', 'Docker']} />);

    expect(screen.getByText('Rust')).toBeInTheDocument();
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('Docker')).toBeInTheDocument();
  });
});
