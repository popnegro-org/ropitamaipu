import { access, readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
assert.match(html, /<meta name="google-site-verification" content="Qtgoe6BJn0QoT-4Uz74Bz3eCTM1VTPg9g-XrNf0iSgY"/);
assert.match(html, /googletagmanager\.com\/gtm\.js\?id=/);
assert.match(html, /googletagmanager\.com\/ns\.html\?id=GTM-M8B2C32L/);
assert.equal((html.match(/GTM-M8B2C32L/g) || []).length, 2, 'GTM instalado una vez en script y fallback noscript');
assert.match(html, /googletagmanager\.com\/gtag\/js\?id=G-8S3NN63DVG/);
assert.match(html, /gtag\('config', 'G-8S3NN63DVG'\)/);
assert.equal((html.match(/G-8S3NN63DVG/g) || []).length, 2, 'GA4 instalado una vez en loader y config');
assert.match(html, /<link rel="canonical" href="https:\/\/ropamaipu\.vercel\.app\//);
assert.match(html, /<meta name="description" content="Comprá ropa usada en Maipú, Mendoza\. Encontrá prendas seleccionadas y consultá talles y disponibilidad por WhatsApp\."/);
const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
assert.ok(description && description.length <= 160, 'Meta description debe tener 160 caracteres o menos');
const ogTitle = html.match(/<meta property="og:title" content="([^"]+)"/)?.[1];
const twitterTitle = html.match(/<meta name="twitter:title" content="([^"]+)"/)?.[1];
assert.ok(ogTitle, 'og:title presente');
assert.equal(twitterTitle, ogTitle, 'og:title y twitter:title deben coincidir');
assert.match(html, /<div id="root"><div class="min-h-screen">/);
assert.match(html, /<h1[^>]*>Ropa usada y moda circular en Maipú, Mendoza<\/h1>/);
assert.match(html, /nuevas oportunidades\./);
assert.equal((html.match(/class="group"/g) || []).length, 13, '13 fichas React renderizadas en servidor');
assert.equal((html.match(/loading="lazy"/g) || []).length, 13, '13 imágenes del catálogo con carga diferida');
assert.equal((html.match(/width="480" height="640"/g) || []).length, 13, '13 imágenes con dimensiones explícitas');
const images = [...html.matchAll(/src="(\/optimized\/[^\"]+\.webp)"/g)].map((match) => match[1]);
assert.equal(images.length, 14, '13 imágenes WebP del catálogo SSR más la imagen principal del hero');
assert.ok(images.includes('/optimized/blusa-bordó-fim.webp'), 'La imagen principal del hero debe usar WebP optimizado');
for (const image of images) await access(new URL(`../dist${image}`, import.meta.url));
assert.equal((html.match(/type="application\/ld\+json"/g) || []).length, 2, 'Organization e ItemList JSON-LD');
assert.match(html, /Antes de elegir tu próxima prenda/);
assert.doesNotMatch(html, /id="seo-content"/, 'No debe existir contenido SEO duplicado fuera de React');
for (const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) JSON.parse(match[1]);

// Sitemap and robots.txt are copied from public/ into the production build.
const sitemap = await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const robots = await readFile(new URL('../dist/robots.txt', import.meta.url), 'utf8');
const canonicalUrl = 'https://ropamaipu.vercel.app/';
assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>\s*<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">[\s\S]*<\/urlset>\s*$/, 'Sitemap debe ser XML con el namespace oficial y raíz urlset');
assert.doesNotMatch(sitemap, /<!(?:DOCTYPE|ENTITY)/i, 'Sitemap no debe declarar DTD ni entidades externas');
const sitemapEntries = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)];
assert.ok(sitemapEntries.length > 0, 'Sitemap debe incluir al menos una URL');
assert.equal((sitemap.match(/<url>/g) || []).length, sitemapEntries.length, 'Todas las entradas url deben tener estructura reconocible');
const sitemapUrls = sitemapEntries.map(([, loc]) => loc.trim());
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Sitemap no debe repetir URLs');
for (const url of sitemapUrls) {
  assert.match(url, /^https:\/\//, `URL absoluta HTTPS requerida: ${url}`);
  assert.ok(!/[?#]/.test(url), `URL no debe incluir query ni fragmento: ${url}`);
  assert.ok(url.startsWith(canonicalUrl), `URL debe pertenecer al dominio canónico: ${url}`);
}
assert.deepEqual(sitemapUrls, [canonicalUrl], 'El sitio de una sola página debe listar únicamente su URL canónica');
assert.match(sitemap, /<changefreq>weekly<\/changefreq>/, 'Frecuencia declarada weekly');

assert.match(robots, /^User-agent: \*\s*$/m, 'robots.txt debe declarar reglas para todos los agentes');
assert.match(robots, /^Allow: \/\s*$/m, 'La página pública debe permitir rastreo');
const robotsSitemaps = [...robots.matchAll(/^Sitemap:\s*(\S+)\s*$/gm)].map(([, url]) => url);
assert.deepEqual(robotsSitemaps, ['https://ropamaipu.vercel.app/sitemap.xml'], 'robots.txt debe declarar una única URL de sitemap de producción');
assert.ok(!/\bDisallow:\s*\//i.test(robots), 'robots.txt no debe bloquear todo el sitio');
console.log('SEO/SSR QA: canonical, meta description, títulos sociales, HTML React inicial, 13 prendas, 13 WebP, 2 JSON-LD, sitemap y robots.txt: PASS');
