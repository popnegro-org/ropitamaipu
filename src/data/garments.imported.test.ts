import { describe, expect, it } from 'vitest';
import { importedGarments } from './garments.imported';

describe('imported catalog from corrected spreadsheet', () => {
  it('contains the 13 spreadsheet records with unique IDs', () => {
    expect(importedGarments).toHaveLength(13);
    expect(new Set(importedGarments.map((garment) => garment.id)).size).toBe(13);
    expect(importedGarments.map((garment) => garment.id)).toEqual(
      Array.from({ length: 13 }, (_, index) => `RC-${String(index + 1).padStart(3, '0')}`),
    );
  });

  it('marks every item available after publication gates are approved', () => {
    expect(importedGarments.every((garment) => garment.availability === 'available')).toBe(true);
  });

  it('preserves commercial fields from the spreadsheet', () => {
    expect(importedGarments[0]).toMatchObject({
      name: 'Vestido negro con volados',
      category: 'Vestidos',
      size: 'M',
      condition: 'Muy bueno',
      priceArs: 25000,
    });
    expect(importedGarments[12]).toMatchObject({
      id: 'RC-013',
      name: 'Sweater tejido nórdico',
      category: 'Tejidos',
      priceArs: 20000,
    });
  });

  it('references images under the public prendas directory', () => {
    expect(importedGarments.every((garment) => garment.imageUrl.startsWith('/prendas/'))).toBe(true);
  });
});
