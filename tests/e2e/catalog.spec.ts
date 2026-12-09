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
  await expect(page.locator('a[href^="https://wa.me/5492616706710"]')).toHaveCount(19);
  await expect(page.locator('a[href="https://www.instagram.com/ropa.usada.maipu/"]').first()).toHaveAttribute('target', '_blank');
  await expect(page.getByRole('heading', { name: 'Antes de elegir tu próxima prenda' })).toBeVisible();
  expect(pageErrors).toEqual([]);
  expect(consoleErrors, consoleErrors.join('\n')).toEqual([]);
});

test('primary calls to action use the available mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.keyboard.press('Escape');

  const checks = [
    page.locator('#inicio').getByRole('link', { name: 'Ver el catálogo' }),
    page.locator('#inicio').getByRole('link', { name: 'Consultar por WhatsApp' }),
    page.locator('#comprar').getByRole('link', { name: 'Iniciar conversación' }),
    page.locator('#ivana-racca').getByRole('link', { name: 'Descubrir Ivana Racca' }),
  ];

  for (const button of checks) {
    const [buttonBox, parentContentWidth] = await Promise.all([
      button.boundingBox(),
      button.locator('..').evaluate((element) => {
        const style = getComputedStyle(element);
        return element.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight);
      }),
    ]);
    expect(buttonBox).not.toBeNull();
    expect(buttonBox!.width).toBeCloseTo(parentContentWidth, 0);
  }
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

test('pre-sale modal opens on page load, stays compact, and routes inquiries to WhatsApp', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  const dialog = page.getByRole('dialog', { name: 'Más de 100 prendas, muy pronto' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(/catálogo se publicará por etapas/i)).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Consultar por WhatsApp' }))
    .toHaveAttribute('href', /^https:\/\/wa\.me\/5492616706710/);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  const mobileBox = await dialog.boundingBox();
  expect(mobileBox).not.toBeNull();
  expect(Math.abs(mobileBox!.x + mobileBox!.width / 2 - 160)).toBeLessThanOrEqual(2);
  expect(mobileBox!.y + mobileBox!.height).toBeLessThanOrEqual(628);

  const results = await new AxeBuilder({ page })
    .include('[role="dialog"]')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(results.violations).toEqual([]);

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await page.reload();
  await expect(dialog).toHaveCount(0);

  await page.evaluate(() => sessionStorage.removeItem('ropamaipu-preventa-modal-seen'));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.reload();
  await expect(dialog).toBeVisible();
  const desktopBox = await dialog.boundingBox();
  expect(desktopBox).not.toBeNull();
  expect(desktopBox!.x).toBeGreaterThanOrEqual(24);
  expect(desktopBox!.x).toBeLessThanOrEqual(26);
  expect(desktopBox!.y + desktopBox!.height).toBeLessThanOrEqual(876);
});
