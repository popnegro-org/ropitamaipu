import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import InstagramSection from './InstagramSection';

describe('Ivana Racca cross-site CTA', () => {
  it('links to the official Ivana Racca website', () => {
    render(<InstagramSection />);

    expect(
      screen.getByRole('heading', { name: 'Conocé el universo creativo de Ivana Racca' }),
    ).toBeInTheDocument();

    const link = screen.getByRole('link', { name: 'Descubrir Ivana Racca' });
    expect(link).toHaveAttribute(
      'href',
      'https://ivanaracca.vercel.app/?utm_source=ropamaipu&utm_medium=referral&utm_campaign=cross_site',
    );
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByText('Seguínos en Instagram')).not.toBeInTheDocument();
  });
});
