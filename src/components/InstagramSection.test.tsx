import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import InstagramSection from './InstagramSection';

describe('InstagramSection', () => {
  it('links to the official Instagram profile', () => {
    render(<InstagramSection />);

    const link = screen.getByRole('link', { name: '@ropa.usada.maipu' });
    expect(link).toHaveAttribute(
      'href',
      'https://www.instagram.com/ropa.usada.maipu/',
    );
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByText('Pronto en Instagram')).not.toBeInTheDocument();
  });
});
