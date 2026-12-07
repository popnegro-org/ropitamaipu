import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Hero from '@/components/Hero';

afterEach(() => cleanup());

describe('Hero', () => {
  it('shows the local headline, supporting copy and catalog action', () => {
    render(<Hero />);

    expect(screen.getByRole('heading', { level: 1, name: /ropa usada en maipú,\s*mendoza,\s*nuevas oportunidades/i })).toBeInTheDocument();
    expect(screen.getByText(/prendas de segunda mano seleccionadas en maipú, mendoza/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver el catálogo' })).toHaveAttribute('href', '#catalogo');
  });

  it('renders the selected garment image as the hero visual', () => {
    render(<Hero />);

    const image = screen.getAllByRole('img', { name: /blusa bordó de encaje/i })[0];
    expect(image).toHaveAttribute('src', '/optimized/blusa-bordó-fim.webp');
    expect(image).toHaveAttribute('loading', 'eager');
    expect(image).toHaveAttribute('fetchpriority', 'high');
    expect(screen.queryByText('Prendas seleccionadas · Segunda mano')).not.toBeInTheDocument();
  });

  it('highlights all four shopping and delivery benefits', () => {
    render(<Hero />);

    expect(screen.getByRole('heading', { name: 'Consultas por WhatsApp' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Entrega personal a domicilio' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Retiro coordinado en Maipú' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Prendas de primeras marcas' })).toBeInTheDocument();
  });
});
