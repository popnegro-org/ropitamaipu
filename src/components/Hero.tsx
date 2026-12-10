import { useCallback, useEffect, useState } from 'react';
import { whatsappLink, whatsappGeneralMessage } from '@/data/site';
import { BadgeCheck, MapPin, MessageCircle, Truck } from 'lucide-react';
import PreSaleModal from '@/components/PreSaleModal';

const benefits = [
  { number: '01', title: 'Consultas por WhatsApp', description: 'Escribinos y consultá por las prendas que te interesan.', Icon: MessageCircle },
  { number: '02', title: 'Entrega personal a domicilio', description: 'Coordinamos la entrega para que recibas tu compra.', Icon: Truck },
  { number: '03', title: 'Retiro coordinado en Maipú', description: 'Coordiná previamente el retiro de tu compra.', Icon: MapPin },
  { number: '04', title: 'Prendas seleccionadas', description: 'Una selección de ropa de segunda mano para descubrir.', Icon: BadgeCheck },
];

const PRE_SALE_SEEN_KEY = 'ropamaipu-preventa-modal-seen';

export default function Hero() {
  const [preSaleOpen, setPreSaleOpen] = useState(false);
  const closePreSale = useCallback(() => setPreSaleOpen(false), []);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    try {
      if (window.sessionStorage.getItem(PRE_SALE_SEEN_KEY)) return;
      timeoutId = setTimeout(() => {
        setPreSaleOpen(true);
        window.sessionStorage.setItem(PRE_SALE_SEEN_KEY, 'true');
      }, 600);
    } catch {
      // If storage is unavailable, keep the announcement accessible on this visit.
      timeoutId = setTimeout(() => setPreSaleOpen(true), 600);
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      <section id="inicio" className="grain relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-12 sm:px-10 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24 lg:pt-20">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-olive-500/30 bg-olive-50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-olive-700">
              <MapPin size={13} aria-hidden />
              Maipú, Mendoza
            </p>

            <h1 className="mt-6 max-w-[650px] font-display text-[2.65rem] leading-[1.08] text-forest-900 sm:text-6xl">
              Ropa usada y moda circular en Maipú, Mendoza
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-forest-800/80 sm:text-lg">
              Más de 100 prendas de segunda mano seleccionadas. Estamos preparando la preventa: conocé las novedades y consultá cómo participar.
            </p>

            <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              <a href="#catalogo" className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-forest-800 px-6 py-3.5 text-center text-sm font-semibold text-cream-100 transition-colors hover:bg-forest-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-600 sm:w-auto sm:px-7">
                Ver el catálogo
              </a>
              <a
                href={whatsappLink(whatsappGeneralMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-forest-800/25 px-5 py-3.5 text-center text-sm font-semibold text-forest-800 transition-colors hover:border-forest-800/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-600 sm:w-auto sm:px-7"
              >
                <MessageCircle size={17} aria-hidden />
                Consultar por WhatsApp
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
            <div aria-hidden className="absolute -right-3 -top-3 h-full w-full rounded-b-2xl sm:-right-5 sm:-top-5" />
            <div className="relative overflow-hidden rounded-b-2xl border border-forest-900/10 shadow-[0_30px_60px_-30px_rgba(31,48,40,0.35)]">
              <img
                src="/optimized/blusa-bordó-fim.webp"
                alt="Blusa bordó de encaje, una de las prendas seleccionadas de Ropa Maipú"
                width="768"
                height="1376"
                decoding="async"
                loading="eager"
                // @ts-expect-error React 18 DOM typings do not include the standardized fetchpriority attribute yet.
                fetchpriority="high"
                className="aspect-[4/5] w-full object-cover object-center sm:aspect-[5/4] lg:aspect-[4/5]"
              />
            </div>
          </div>
        </div>

        <div className="border-y border-forest-900/10 bg-cream-200/80">
          <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-14 lg:py-16">
            <div className="mb-8 flex flex-col gap-3 pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-olive-700">
                  Ropa Maipú · by Ivana Racca
                </p>
                <h2 className="mt-2 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
                  Elegí cómo disfrutar <span className="italic text-olive-600">tu próxima prenda.</span>
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-forest-800/70 sm:text-right">
                Una experiencia de compra simple, con atención cercana.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map(({ number, title, description, Icon }) => (
                <article
                  key={number}
                  className="group border-t border-forest-900/20 py-6 first:border-t-0 sm:first:border-t lg:border-t"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl italic text-olive-600/80">{number}</span>
                    <Icon size={22} strokeWidth={1.5} aria-hidden className="text-olive-700 transition-transform duration-300 group-hover:-translate-y-1" />
                  </div>
                  <h3 className="mt-5 max-w-[15rem] font-display text-xl leading-snug text-forest-900">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-[17rem] text-sm leading-relaxed text-forest-800/70">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <PreSaleModal open={preSaleOpen} onClose={closePreSale} />
    </>
  );
}
