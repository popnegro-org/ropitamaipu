import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { MessageCircle, X } from 'lucide-react';
import { site, whatsappLink } from '@/data/site';

interface PreSaleModalProps {
  open: boolean;
  onClose: () => void;
}

const preSaleMessage =
  '¡Hola! Vi la preventa de Ropa Maipú en la web y quisiera recibir información sobre las prendas y cómo participar.';

export default function PreSaleModal({ open, onClose }: PreSaleModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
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
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-forest-950/65 p-4 backdrop-blur-sm"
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
        className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-3xl border border-forest-900/10 bg-cream-100 p-6 shadow-2xl sm:p-9"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar preventa"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-forest-800 transition-colors hover:bg-forest-900/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-600"
        >
          <X size={20} aria-hidden />
        </button>

        <p className="pr-10 text-xs font-semibold uppercase tracking-[0.2em] text-olive-700">
          {site.name} · Próximamente
        </p>
        <h2 id="preventa-title" className="mt-5 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
          Se viene la preventa
        </h2>
        <p id="preventa-description" className="mt-4 text-base leading-relaxed text-forest-800/80">
          Estamos preparando una selección de más de 100 prendas de segunda mano.
          El catálogo se irá publicando a medida que cada prenda esté lista y verificada.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-forest-800/70">
          ¿Querés conocer las novedades o consultar cómo participar? Escribinos y te contamos.
        </p>

        <a
          href={whatsappLink(preSaleMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#007a52] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#006b47] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007a52]"
        >
          <MessageCircle size={18} aria-hidden />
          Consultar preventa por WhatsApp
        </a>
        <p className="mt-4 text-center text-xs text-forest-800/60">
          Atención personalizada en Maipú, Mendoza.
        </p>
      </section>
    </div>,
    document.body,
  );
}
