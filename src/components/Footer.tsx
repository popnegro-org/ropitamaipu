import { site } from '@/data/site';
import { Instagram, MapPin } from 'lucide-react';

export default function Footer() {
  const waHref = `https://wa.me/${site.whatsappNumber}`;

  return (
    <footer id="contacto" className="bg-forest-950 text-cream-200">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-2xl text-cream-100">{site.name}</p>
            <p className="mt-1 text-xs tracking-wide text-cream-300/70">{site.byline}</p>
            <p className="mt-3 text-sm leading-relaxed text-cream-300/80">
              {site.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-300">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-cream-100"
                >
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-olive-400" />
                  WhatsApp {site.whatsappDisplay}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-cream-300/80">
                <MapPin size={14} aria-hidden />
                {site.location}
              </li>
              <li>
                {site.instagram.url ? (
                  <a
                    href={site.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-cream-100"
                  >
                    <Instagram size={14} aria-hidden />
                    Instagram: {site.instagram.handle}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-cream-300/60">
                    <Instagram size={14} aria-hidden />
                    Instagram: disponible próximamente
                  </span>
                )}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-300">
              Cómo comprar
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-cream-300/80">
              Mirá las prendas publicadas en el catálogo. Para consultar disponibilidad,
              medidas o coordinar la entrega a domicilio o el retiro en Maipú,
              escribinos por WhatsApp.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream-100/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-cream-300/60">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.name}. Maipú, Mendoza, Argentina.
          </p>
          <div className="flex flex-col gap-3 sm:items-end">
            <a
              href="https://ivanaracca.vercel.app/"
              className="text-xs text-cream-200/80 underline underline-offset-4 transition-colors hover:text-white"
            >
              Conocé el atelier de Ivana Racca
            </a>
            <p className="flex items-center gap-1 font-serif text-sm italic lowercase tracking-normal text-cream-200/75">
            <span>creada con</span>
            <span className="not-italic text-red-400" aria-label="amor">❤️</span>
            <span>por</span>
            <a
              href="https://wa.me/5492616706710"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium not-italic text-cream-100 underline underline-offset-2 transition-colors hover:text-white"
            >
              smartweb
            </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}