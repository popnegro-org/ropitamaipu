import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

describe('FloatingWhatsApp', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    window.scrollTo(0, 0);
  });

  it('stays hidden before the first scroll', () => {
    render(<FloatingWhatsApp />);
    expect(screen.queryByRole('link', { name: 'Consultar por WhatsApp' })).not.toBeInTheDocument();
  });

  it('appears after scrolling and links to the configured WhatsApp number', () => {
    render(<FloatingWhatsApp />);

    act(() => {
      Object.defineProperty(window, 'scrollY', { configurable: true, value: 100 });
      window.dispatchEvent(new Event('scroll'));
    });

    const link = screen.getByRole('link', { name: 'Consultar por WhatsApp' });
    expect(link).toHaveAttribute('href', expect.stringContaining('https://wa.me/5492616706710'));
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
