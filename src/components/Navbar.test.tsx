import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Navbar from './Navbar';

afterEach(() => cleanup());

describe('Navbar mobile disclosure', () => {
  it('renders the brand logo as a circular image before the brand name', () => {
    render(<Navbar />);
    const logo = screen.getByRole('link', { name: /Inicio — Ropa Maipú/i }).querySelector('img');
    expect(logo).toHaveAttribute('src', '/ropa-maipu-logo.webp');
    expect(logo).toHaveClass('rounded-full', 'object-cover', 'shrink-0');
    expect(logo).toHaveAttribute('width', '40');
    expect(logo).toHaveAttribute('height', '40');
  });

  it('closes with Escape and restores focus to the toggle', () => {
    render(<Navbar />);
    const toggle = screen.getByRole('button', { name: 'Abrir menú' });
    expect(toggle).toHaveAttribute('aria-controls', 'mobile-navigation');
    fireEvent.click(toggle);
    expect(screen.getByRole('navigation', { name: 'Navegación móvil' })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('navigation', { name: 'Navegación móvil' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveFocus();
  });

  it('closes after selecting an in-page destination', () => {
    render(<Navbar />);
    fireEvent.click(screen.getByRole('button', { name: 'Abrir menú' }));
    fireEvent.click(screen.getByRole('navigation', { name: 'Navegación móvil' }).querySelector('a[href="#catalogo"]')!);
    expect(screen.queryByRole('navigation', { name: 'Navegación móvil' })).not.toBeInTheDocument();
  });
});
