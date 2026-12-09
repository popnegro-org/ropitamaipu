import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const heroHeading = /Ropa usada y moda circular en Maipú, Mendoza/;

test('server-rendered content is available before JavaScript runs', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: heroHeading })).toBeVisible();
  await expect(page.locator('#catalogo article')).toHaveCount(13);
  await expect(page.getByText('13 prendas encontradas · 13 disponibles en total.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Antes de elegir tu próxima prenda' })).toBeVisible();
  await context.close();
});

test('catalog, brand, responsive layouts, and all product images work', async ({ page }) => {
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  page.on('response', (response) => { if (response.status() >= 400) consoleErrors.push(`${response.status()} ${response.url()}`); });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: heroHeading })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Catálogo de ropa usada en Maipú' })).toBeVisible();
  await expect(page.locator('#catalogo article')).toHaveCount(13);
  await expect(page.getByText('13 prendas encontradas · 13 disponibles en total.')).toBeVisible();

  const productImages = page.locator('#catalogo article img');
  await expect(productImages).toHaveCount(13);
  for (let index = 0; index < await productImages.count(); index += 1) {
    const image = productImages.nth(index);
    await expect(image).toHaveAttribute('src', /\.webp$/);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
  }

  const heroImage = page.getByRole('img', { name: /blusa bordó de encaje/i }).first();
  await expect(heroImage).toHaveAttribute('src', '/optimized/blusa-bordó-fim.webp');
  await expect(heroImage).toHaveAttribute('fetchpriority', 'high');
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.getByText('Ropa Maipú', { exact: true }).first()).toBeVisible();
    await expect(heroImage).toBeVisible();
    await expect.poll(() => heroImage.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    if (width === 1440) {
      const [headingBox, imageBox] = await Promise.all([
        page.getByRole('heading', { level: 1 }).boundingBox(),
        heroImage.boundingBox(),
      ]);
      expect(headingBox).not.toBeNull();
      expect(imageBox).not.toBeNull();
      expect(imageBox!.x).toBeGreaterThan(headingBox!.x + headingBox!.width);
    }
  }

  const productWhatsappLinks = page.locator('#catalogo a[href^="https://wa.me/5492616706710"]');
  await expect(productWhatsappLinks).toHaveCount(13);
  await expect(page.locator('a[aria-label="Consultar por WhatsApp"]')).toHaveAttribute('href', /^https:\/\/wa\.me\/5492616706710/);
  // 13 product CTAs plus six site-wide contact entry points.
  await expect(page.locator('a[href^="https://wa.me/5492616706710"]')).toHaveCount(19);
  await expect(page.locator('a[href="https://www.instagram.com/ropa.usada.maipu/"]').first()).toHaveAttribute('target', '_blank');
  await expect(page.getByRole('heading', { name: 'Antes de elegir tu próxima prenda' })).toBeVisible();
  expect(pageErrors).toEqual([]);
  expect(consoleErrors, consoleErrors.join('\n')).toEqual([]);
});

test('mobile navigation supports keyboard dismissal and in-page links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Abrir menú' });
  await expect(toggle).toHaveAttribute('aria-controls', 'mobile-navigation');
  await toggle.click();
  await expect(page.getByRole('navigation', { name: 'Navegación móvil' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('navigation', { name: 'Navegación móvil' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Abrir menú' })).toBeFocused();
  await page.getByRole('button', { name: 'Abrir menú' }).click();
  await page.getByRole('navigation', { name: 'Navegación móvil' }).getByRole('link', { name: 'Catálogo' }).click();
  await expect(page.getByRole('navigation', { name: 'Navegación móvil' })).toHaveCount(0);
  await expect(page).toHaveURL(/#catalogo$/);
});


test('pre-sale modal is responsive, accessible, and routes inquiries to WhatsApp', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/');

  const trigger = page.getByRole('button', { name: 'Conocé la preventa' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Se viene la preventa' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(/más de 100 prendas de segunda mano/i)).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Consultar preventa por WhatsApp' }))
    .toHaveAttribute('href', /^https:\/\/wa\.me\/5492616706710/);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  const results = await new AxeBuilder({ page })
    .include('[role="dialog"]')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(results.violations).toEqual([]);

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('page has no automated WCAG 2.1 AA violations', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(results.violations).toEqual([]);
});
