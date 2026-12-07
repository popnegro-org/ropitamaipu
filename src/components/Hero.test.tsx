import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Hero from '@/components/Hero';

describe('Hero', () => {
  it('shows the local headline, supporting copy and catalog action', () => {
    render(<Hero />);

    expect(screen.getByRole('heading', { level: 1, name: /ropa usada en maipú,\s*nuevas oportunidades/i })).toBeInTheDocument();
    expect(screen.getByText(/prendas de segunda mano seleccionadas en maipú, mendoza/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver el catálogo' })).toHaveAttribute('href', '#catalogo');
  });

  it('renders the selected garment image as the hero visual', () => {
    render(<Hero />);

    const image = screen.getAllByRole('img', { name: /blusa bordó de encaje/i })[0];
    expect(image).toHaveAttribute('src', '/prendas/blusa-bordó-fim.jpeg');
    expect(screen.queryByText('Prendas seleccionadas · Segunda mano')).not.toBeInTheDocument();
  });
});
