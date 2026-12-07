import { whatsappLink, whatsappGeneralMessage } from '@/data/site';
import { MessageCircle, MapPin, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="grain relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-12 sm:px-10 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24 lg:pt-20">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-olive-500/30 bg-olive-50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-olive-700">
            <MapPin size={13} aria-hidden />
            Maipú, Mendoza
          </p>

          <h1 className="mt-6 max-w-[650px] font-display text-[2.65rem] leading-[1.08] text-forest-900 sm:text-6xl">
            Ropa usada en Maipú,
            <br />
            <span className="italic text-olive-600">nuevas oportunidades.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-forest-800/80 sm:text-lg">
            Prendas de segunda mano seleccionadas en Maipú, Mendoza. Mirá el catálogo,
            escribinos por WhatsApp y coordinamos cómo llegar a vos.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
            <a href="#catalogo" className="rounded-full bg-forest-800 px-7 py-3.5 text-sm font-medium text-cream-100 transition-colors hover:bg-forest-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-600">
              Ver el catálogo
            </a>
            <a
              href={whatsappLink(whatsappGeneralMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest-800/25 px-6 py-3.5 text-sm font-medium text-forest-800 transition-colors hover:border-forest-800/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-600 sm:px-7"
            >
              <MessageCircle size={17} aria-hidden />
              Consultar por WhatsApp
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
          <div aria-hidden className="absolute -right-3 -top-3 h-full w-full rounded-t-[48%] rounded-b-[2rem] bg-olive-200/70 sm:-right-5 sm:-top-5" />
          <div className="relative overflow-hidden rounded-t-[48%] rounded-b-[2rem] border border-forest-900/10 bg-cream-100 shadow-[0_30px_60px_-30px_rgba(31,48,40,0.35)]">
            <img
              src="/prendas/blusa-bordó-fim.jpeg"
              alt="Blusa bordó de encaje, una de las prendas seleccionadas de Ropa Maipú"
              width="768"
              height="1376"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-center sm:aspect-[5/4] lg:aspect-[4/5]"
            />
          </div>
          <p className="absolute bottom-4 left-4 rounded-full border border-white/60 bg-cream-50/95 px-4 py-2 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-forest-800 shadow-sm sm:bottom-5 sm:left-5 sm:text-xs">
            Prendas seleccionadas · Segunda mano
          </p>
        </div>
      </div>

      <div className="border-y border-forest-900/10 bg-cream-200/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-4 text-sm text-forest-800/80 sm:px-10">
          <span className="inline-flex items-center gap-2">
            <MessageCircle size={15} aria-hidden className="text-olive-600" />
            Consultas por WhatsApp
          </span>
          <span className="inline-flex items-center gap-2">
            <Truck size={15} aria-hidden className="text-olive-600" />
            Entrega personal a domicilio
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} aria-hidden className="text-olive-600" />
            Retiro coordinado en Maipú
          </span>
        </div>
      </div>
    </section>
  );
}
