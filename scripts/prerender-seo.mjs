import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { importedGarments } from '../src/data/garments.imported.ts';

const origin = 'https://ropamaipu.vercel.app';
const htmlPath = new URL('../dist/index.html', import.meta.url);
const serverEntry = new URL('../dist/server/entry-server.js', import.meta.url);
const { render } = await import(pathToFileURL(serverEntry.pathname).href);
const html = await readFile(htmlPath, 'utf8');
const renderedApp = render();

if (!renderedApp || !renderedApp.includes('id="catalogo"')) {
  throw new Error('El render SSR no produjo el catálogo esperado.');
}

const garments = importedGarments.map((garment) => ({
  ...garment,
  imageUrl: garment.imageUrl?.replace('/prendas/', '/optimized/').replace('.jpeg', '.webp').replace('.jpg', '.webp').replace('.png', '.webp'),
}));

const organization = {
  '@context': 'https://schema.org', '@type': 'Organization',
  name: 'Ropa Maipú', alternateName: 'Ropa Maipú by Ivana Racca', url: origin,
  description: 'Prendas de segunda mano seleccionadas en Maipú, Mendoza, Argentina. Consultas y coordinación de entregas por WhatsApp.',
  areaServed: { '@type': 'City', name: 'Maipú', containedInPlace: { '@type': 'AdministrativeArea', name: 'Mendoza, Argentina' } },
  sameAs: ['https://www.instagram.com/ropa.usada.maipu/'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+5492616706710', availableLanguage: ['Spanish'], url: 'https://wa.me/5492616706710' },
};
const itemList = {
  '@context': 'https://schema.org', '@type': 'ItemList',
  name: 'Catálogo de ropa de segunda mano de Ropa Maipú', numberOfItems: garments.length,
  itemListElement: garments.map((garment, index) => ({
    '@type': 'ListItem', position: index + 1, name: garment.name,
    description: [garment.notes, garment.category, garment.size ? `Talle ${garment.size}` : ''].filter(Boolean).join(' · '),
    image: garment.imageUrl ? new URL(garment.imageUrl.replace('/prendas/', '/optimized/').replace('.jpeg', '.webp').replace('.jpg', '.webp').replace('.png', '.webp'), origin).href : undefined,
    url: origin,
  })),
};
const jsonLd = [organization, itemList].map((schema) => `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\u003c')}</script>`).join('');
if (!html.includes('<div id="root"></div>')) throw new Error('No se encontró el root vacío de Vite; se evita sobrescribir HTML inesperado.');
const output = html.replace('<div id="root"></div>', `<div id="root">${renderedApp}</div>`).replace('</head>', `${jsonLd}</head>`);
await writeFile(htmlPath, output);
console.log(`React SSR: ${garments.length} prendas; HTML inicial listo para hydrateRoot; 2 JSON-LD`);