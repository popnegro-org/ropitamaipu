import { useEffect, useRef, useState } from 'react';
import { Menu, X, Instagram } from 'lucide-react';
import { site, whatsappLink, whatsappGeneralMessage } from '@/data/site';

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Comprar y entregas', href: '#comprar' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-forest-900/10 bg-cream-100/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <a href="#inicio" className="flex min-w-0 items-center gap-3" aria-label={`Inicio — ${site.fullName}`}>
          <img
            src="/ropa-maipu-logo.webp"
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-full object-cover"
            decoding="async"
          />
          <span className="flex min-w-0 max-w-[190px] flex-col leading-tight sm:max-w-none">
            <span className="font-display text-sm text-forest-900 sm:text-lg">{site.name}</span>
            <span className="mt-0.5 text-[10px] tracking-wide text-forest-800/80 sm:text-xs">{site.byline}</span>
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-forest-800">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-olive-600">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {site.instagram.url && (
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram de ${site.fullName}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-900/15 text-forest-800 transition-colors hover:bg-forest-800 hover:text-cream-100"
            >
              <Instagram size={16} />
            </a>
          )}
          <a
            href={whatsappLink(whatsappGeneralMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-forest-800 px-5 py-2.5 text-sm font-medium text-cream-100 transition-colors hover:bg-forest-700"
          >
            Escribinos
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className="flex h-10 w-10 items-center justify-center rounded-full text-forest-900 md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className="border-t border-forest-900/10 bg-cream-100 md:hidden"
        >
          <ul className="space-y-1 px-6 py-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-forest-900 transition-colors hover:bg-forest-50"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href={whatsappLink(whatsappGeneralMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full bg-forest-800 px-5 py-3 text-center text-sm font-medium text-cream-100"
              >
                Escribinos por WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
