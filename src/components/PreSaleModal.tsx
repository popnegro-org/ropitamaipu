import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { MessageCircle, X } from 'lucide-react';
import { site, whatsappLink } from '@/data/site';

interface PreSaleModalProps {
  open: boolean;
  onClose: () => void;
}

const preSaleMessage =
  '¡Hola! Vi la preventa de Ropa Maipú y quisiera recibir información para participar.';

export default function PreSaleModal({ open, onClose }: PreSaleModalProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousActiveElement = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center overflow-y-auto bg-forest-950/65 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:justify-start sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="preventa-title"
        aria-describedby="preventa-description"
        className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-md overflow-y-auto rounded-3xl border border-forest-900/10 bg-cream-100 p-6 shadow-2xl sm:max-h-[calc(100dvh-3rem)] sm:p-8"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar preventa"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-forest-800 transition-colors hover:bg-forest-900/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-600"
        >
          <X size={20} aria-hidden />
        </button>

        <p className="pr-10 text-xs font-semibold uppercase tracking-[0.16em] text-olive-700">
          {site.name} · Preventa
        </p>
        <h2 id="preventa-title" className="mt-3 font-display text-2xl leading-tight text-forest-900 sm:text-3xl">
          Más de 100 prendas, muy pronto
        </h2>
        <p id="preventa-description" className="mt-3 pr-2 text-sm leading-relaxed text-forest-800">
          Estamos preparando la preventa. El catálogo se publicará por etapas, con cada prenda lista y verificada.
        </p>

        <a
          href={whatsappLink(preSaleMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#007a52] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#006b47] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007a52]"
        >
          <MessageCircle size={18} aria-hidden />
          Consultar por WhatsApp
        </a>
      </section>
    </div>,
    document.body,
  );
}
