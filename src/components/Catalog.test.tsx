import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Catalog from './Catalog';

afterEach(() => cleanup());

describe('Catalog', () => {
  it('renders the 13 approved products with their commercial information', () => {
    render(<Catalog />);

    expect(screen.getByRole('heading', { name: 'Catálogo de ropa usada en Maipú' })).toBeInTheDocument();
    expect(screen.getByText('13 prendas encontradas · 13 disponibles en total.')).toBeInTheDocument();
    expect(screen.queryByText(/Estamos verificando la información de las prendas/)).not.toBeInTheDocument();
    const productImages = screen.getAllByRole('img');
    expect(productImages).toHaveLength(13);
    expect(productImages.every((image) => image.getAttribute('loading') === 'lazy')).toBe(true);
    expect(productImages.every((image) => image.getAttribute('decoding') === 'async')).toBe(true);
    expect(productImages.every((image) => image.getAttribute('width') === '480' && image.getAttribute('height') === '640')).toBe(true);
    expect(screen.getAllByRole('link', { name: 'CONSULTAR' })).toHaveLength(13);
    expect(screen.getByRole('heading', { name: 'Vestido negro con volados' })).toBeInTheDocument();
    expect(screen.getByText('Sweater tejido nórdico')).toBeInTheDocument();
    expect(screen.getAllByText(/25\.000/)).toHaveLength(2);
    expect(screen.getAllByText('Talle M')).toHaveLength(13);
    expect(screen.queryByText('Datos pendientes')).not.toBeInTheDocument();
    expect(screen.queryByText('Precio pendiente')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Mostrar solo disponibles')).toBeInTheDocument();
  });

  it('filters products by category and resets the result when selecting all categories', () => {
    render(<Catalog />);

    const categoryGroup = screen.getByRole('group', { name: 'Filtrar por categoría' });
    fireEvent.click(within(categoryGroup).getByRole('button', { name: 'Vestidos' }));

    expect(screen.getAllByRole('img')).toHaveLength(2);
    expect(screen.getByText('2 prendas encontradas · 13 disponibles en total.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Vestido negro con volados' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Pollera corta naranja' })).not.toBeInTheDocument();

    fireEvent.click(within(categoryGroup).getByRole('button', { name: 'Todas' }));
    expect(screen.getAllByRole('img')).toHaveLength(13);
    expect(screen.getByText('13 prendas encontradas · 13 disponibles en total.')).toBeInTheDocument();
  });

  it('filters products by search text and allows clearing an empty result', () => {
    render(<Catalog />);

    fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar prendas' }), {
      target: { value: 'nórdico' },
    });
    expect(screen.getAllByRole('img')).toHaveLength(1);
    expect(screen.getByText('1 prenda encontrada · 13 disponibles en total.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Sweater tejido nórdico' })).toBeInTheDocument();

    fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar prendas' }), {
      target: { value: 'producto inexistente' },
    });
    expect(screen.getByRole('heading', { name: 'No encontramos prendas' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Limpiar búsqueda y filtros' }));
    expect(screen.getAllByRole('img')).toHaveLength(13);
  });

  it('exposes only the available filter values present in the imported catalog', () => {
    render(<Catalog />);

    const sizeGroup = screen.getByRole('group', { name: 'Filtrar por talle' });
    expect(within(sizeGroup).getByRole('button', { name: 'Todos' })).toBeInTheDocument();
    expect(within(sizeGroup).getByRole('button', { name: 'M' })).toBeInTheDocument();
    expect(within(sizeGroup).queryByRole('button', { name: 'S' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Mostrar solo disponibles'));
    expect(screen.getAllByRole('link', { name: 'CONSULTAR' })).toHaveLength(13);
  });
});
