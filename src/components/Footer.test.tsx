import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Footer from './Footer';

describe('Footer', () => {
  it('provides the contact anchor used by the main navigation', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toHaveAttribute('id', 'contacto');
    expect(screen.getByRole('link', { name: /WhatsApp \+54 9 261 670-6710/ })).toHaveAttribute(
      'href',
      'https://wa.me/5492616706710',
    );
  });
});
