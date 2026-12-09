import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import Hero from '@/components/Hero';

afterEach(() => cleanup());

describe('Hero', () => {
  it('shows the local headline, supporting copy and catalog action', () => {
    render(<Hero />);

    expect(screen.getByRole('heading', { level: 1, name: /ropa usada y moda circular en maipú,\s*mendoza/i })).toBeInTheDocument();
    expect(screen.getByText(/más de 100 prendas de segunda mano seleccionadas/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver el catálogo' })).toHaveAttribute('href', '#catalogo');
  });

  it('opens the pre-sale dialog and closes it with Escape', async () => {
    const user = userEvent.setup();
    render(<Hero />);

    const trigger = screen.getByRole('button', { name: 'Conocé la preventa' });
    await user.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Se viene la preventa' });
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveTextContent(/más de 100 prendas de segunda mano/i);
    expect(screen.getByRole('link', { name: 'Consultar preventa por WhatsApp' })).toHaveAttribute(
      'href', expect.stringContaining('wa.me/5492616706710'),
    );

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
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
    expect(screen.getByRole('heading', { name: 'Prendas seleccionadas' })).toBeInTheDocument();
  });
});
