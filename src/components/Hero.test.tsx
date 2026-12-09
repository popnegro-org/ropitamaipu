import { act, cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import Hero from '@/components/Hero';

afterEach(() => {
  cleanup();
  window.sessionStorage.clear();
});

describe('Hero', () => {
  it('shows the local headline, supporting copy and catalog action', () => {
    render(<Hero />);

    expect(screen.getByRole('heading', { level: 1, name: /ropa usada y moda circular en maipú,\\s*mendoza/i })).toBeInTheDocument();
    expect(screen.getByText(/más de 100 prendas de segunda mano seleccionadas/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver el catálogo' })).toHaveAttribute('href', '#catalogo');
    expect(screen.queryByRole('button', { name: 'Conocé la preventa' })).not.toBeInTheDocument();
  });

  it('opens the pre-sale dialog automatically once per session and closes it with Escape', async () => {
    const user = userEvent.setup();
    render(<Hero />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 650));
    });

    const dialog = screen.getByRole('dialog', { name: 'Más de 100 prendas, muy pronto' });
    expect(dialog).toHaveTextContent(/catálogo se publicará por etapas/i);
    expect(within(dialog).getByRole('link', { name: 'Consultar por WhatsApp' })).toHaveAttribute(
      'href', expect.stringContaining('wa.me/5492616706710'),
    );
    expect(window.sessionStorage.getItem('ropamaipu-preventa-modal-seen')).toBe('true');

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('does not reopen the pre-sale dialog after it was seen in this session', async () => {
    window.sessionStorage.setItem('ropamaipu-preventa-modal-seen', 'true');
    render(<Hero />);
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 650));
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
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
