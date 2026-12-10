import { site } from '@/data/site';
import { ArrowUpRight, Scissors } from 'lucide-react';

const ivanaRaccaUrl =
  'https://ivanaracca.vercel.app/?utm_source=ropamaipu&utm_medium=referral&utm_campaign=cross_site';

export default function InstagramSection() {
  return (
    <section id="ivana-racca" className="bg-cream-100 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 text-center sm:px-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-olive-500/30 bg-olive-50 text-olive-700">
          <Scissors size={24} aria-hidden />
        </span>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-olive-700">
          Diseño y oficio en Maipú
        </p>
        <h2 className="mt-3 font-display text-4xl text-forest-900 sm:text-5xl">
          Conocé el universo creativo de Ivana Racca
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-forest-800/75">
          Además de {site.name}, descubrí el espacio de Ivana dedicado a la alta
          costura, el diseño de autor y la confección a medida.
        </p>
        <a
          href={ivanaRaccaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3.5 text-center text-sm font-semibold text-cream-100 transition-colors hover:bg-forest-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-600 focus-visible:ring-offset-2 sm:w-auto sm:px-7"
        >
          Descubrir Ivana Racca
          <ArrowUpRight size={17} aria-hidden />
        </a>
      </div>
    </section>
  );
}
