import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HowToBuy from './HowToBuy';

describe('HowToBuy', () => {
  it('explains how to review published products and coordinate by WhatsApp', () => {
    render(<HowToBuy />);
    expect(screen.getByText(/Revisá las fotos, talles, estados y precios publicados/)).toBeInTheDocument();
    expect(screen.queryByText(/Estamos preparando las fichas del catálogo/)).not.toBeInTheDocument();
    expect(screen.getByText(/Consultanos por WhatsApp/)).toBeInTheDocument();
    expect(screen.getByText(/Día y horario se acuerdan por WhatsApp/)).toBeInTheDocument();
    expect(screen.queryByText(/Cada una tiene su talle y su estado publicado/)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Iniciar conversación/ })).toHaveAttribute(
      'href',
      'https://wa.me/5492616706710',
    );
  });
});
