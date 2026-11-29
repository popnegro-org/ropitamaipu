import { describe, expect, it } from 'vitest';
import { filterGarments, garmentWhatsappMessage, type Garment } from './garments';

const sample: Garment[] = [
  { id: 'RC-001', name: 'Vestido floral', category: 'Vestidos', size: 'M', condition: 'Muy bueno', notes: 'Estampado azul', priceArs: 12000, imageUrl: '/prendas/vestido-floral.jpeg', availability: 'available' },
  { id: 'RC-002', name: 'Camisa blanca', category: 'Blusas y camisas', size: 'S', condition: 'Impecable', notes: 'Algodón', imageUrl: '/prendas/camisa-blanca.jpeg', availability: 'reserved' },
  { id: 'RC-003', name: 'Abrigo de lana', category: 'Abrigos', size: 'L', condition: 'Bueno', notes: 'Para invierno', imageUrl: '/prendas/abrigo-lana.jpeg', availability: 'sold' },
];

const pendingGarment: Garment = {
  id: 'RC-004',
  name: 'Prenda 04',
  imageUrl: '/prendas/prenda-04.jpeg',
  availability: 'pending',
};

describe('filterGarments', () => {
  it('returns all items when no filters are selected', () => {
    expect(filterGarments(sample, {})).toHaveLength(3);
  });

  it('filters by category and size together', () => {
    expect(filterGarments(sample, { category: 'Vestidos', size: 'M' }).map((item) => item.id)).toEqual(['RC-001']);
  });

  it('searches case-insensitively by name, notes, category and code', () => {
    expect(filterGarments(sample, { query: 'AZUL' }).map((item) => item.id)).toEqual(['RC-001']);
    expect(filterGarments(sample, { query: 'rc-003' }).map((item) => item.id)).toEqual(['RC-003']);
  });

  it('shows only available items when requested', () => {
    expect(filterGarments(sample, { onlyAvailable: true }).map((item) => item.id)).toEqual(['RC-001']);
  });

  it('does not match pending garments against unconfirmed category or size filters', () => {
    expect(filterGarments([pendingGarment], { category: 'Vestidos' })).toEqual([]);
    expect(filterGarments([pendingGarment], { size: 'M' })).toEqual([]);
    expect(filterGarments([pendingGarment], {})).toEqual([pendingGarment]);
  });

  it('returns an empty list when no item matches', () => {
    expect(filterGarments(sample, { query: 'inexistente' })).toEqual([]);
  });
});

describe('garmentWhatsappMessage', () => {
  it('includes the garment name, code and size without inventing price', () => {
    const message = garmentWhatsappMessage(sample[0]);
    expect(message).toContain('Vestido floral');
    expect(message).toContain('RC-001');
    expect(message).toContain('talle M');
    expect(message).not.toContain('$');
  });

  it('does not invent a size when the garment data is pending', () => {
    const message = garmentWhatsappMessage(pendingGarment);
    expect(message).toContain('Prenda 04');
    expect(message).toContain('RC-004');
    expect(message).not.toContain('talle');
  });
});
