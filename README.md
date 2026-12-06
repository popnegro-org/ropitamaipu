# Ropero Circular — Sitio web PMV

Landing comercial de **Ropero Circular**, emprendimiento de ropa usada y prendas de segunda mano de Maipú, Mendoza, Argentina.

- Eslogan: *Ropa usada, nuevas oportunidades.*
- WhatsApp: [+54 9 261 670-6710](https://wa.me/5492616706710)
- Instagram: [@ropa.usada.maipu](https://www.instagram.com/ropa.usada.maipu/).
- Sitio: https://ropitamaipu.vercel.app

## Alcance actual

PMV estático para presentar el emprendimiento, mostrar fichas preliminares y derivar consultas a WhatsApp. No incluye backend, base de datos, carrito, pagos ni autenticación.

El catálogo contiene 16 fichas preliminares asociadas a imágenes de `public/prendas/`. Sus nombres, categorías, talles, condición, precios y disponibilidad comercial no deben considerarse confirmados. Todas permanecen en estado `pending` hasta que el propietario revise y complete la información real.

**No publicar una prenda como disponible ni habilitar su consulta individual hasta verificar su identidad, fotografía, datos y disponibilidad.** Las imágenes con nombres `Gemini_Generated_Image_*` requieren revisión humana para confirmar que representan fielmente los productos ofrecidos.

## Stack

Vite + React + TypeScript + Tailwind CSS. Tests con Vitest y Testing Library. Despliegue en Vercel y CI en GitHub Actions.

## Arquitectura

- `src/data/site.ts`: datos comerciales y configuración de Instagram.
- `src/data/garments.ts`: modelo tipado, estados y catálogo editable.
- `src/components`: navegación, portada, catálogo, compra, información y contacto.
- `public/prendas/`: fotografías utilizadas por las fichas del catálogo.

## Actualizar el catálogo

### Importación desde Excel (.xls / .xlsx)

El importador está en `scripts/import_catalog.py` y admite encabezados en español o inglés. Columnas reconocidas:

| Campo | Obligatorio | Encabezados habituales |
|---|---:|---|
| ID | Sí | Código, SKU |
| Nombre | Sí | Prenda |
| Imagen | Sí | Foto, URL imagen |
| Categoría | No | Categoría |
| Talle | No | Talle, Talla |
| Condición | No | Condición, Estado de conservación |
| Descripción | No | Notas, Observaciones |
| Precio | No | Precio ARS |
| Disponibilidad | No | Disponibilidad |

Categorías, talles, condiciones y estados deben coincidir con los valores permitidos en el modelo. Si la disponibilidad está vacía, se importa como `pending`. Las imágenes locales deben existir dentro de `public/prendas/`; también se aceptan URLs HTTPS.

Instalar la dependencia del importador:

```bash
python -m pip install -r requirements-import.txt
```

Primero ejecutar una previsualización (no modifica archivos):

```bash
python scripts/import_catalog.py productos.xls
# También admite .xlsx y selección de hoja:
python scripts/import_catalog.py productos.xlsx --hoja Inventario
```

Solo después de revisar el resumen y corregir errores, generar el módulo que consume el catálogo:

```bash
python scripts/import_catalog.py productos.xls --apply --overwrite
```

La escritura reemplaza `src/data/garments.imported.ts`; requiere ambos flags explícitos. El catálogo importado reemplaza las 16 fichas preliminares en la aplicación. Revisar manualmente nombres, fotografías, precios y disponibilidad antes de integrar/publicar el archivo generado. No usar valores estimados.

Pruebas del importador:

```bash
python -m unittest discover -s scripts -p 'test_*.py'
```

### Edición manual

Editar `src/data/garments.ts` cuando no se use Excel. Cada prenda utiliza el siguiente modelo:

```ts
{
  id: 'RC-001',                    // identificador único
  name: 'Nombre real de la prenda',
  category: 'Vestidos',            // atributo confirmado
  size: 'M',                       // S | M | L | XL
  condition: 'Muy bueno',          // Impecable | Muy bueno | Bueno
  notes: 'Descripción comprobada.',
  priceArs: 15000,                 // opcional; precio confirmado en ARS
  imageUrl: '/prendas/foto.jpeg',  // imagen revisada y existente
  availability: 'available',      // available | reserved | sold | pending
}
```

Los atributos comerciales opcionales deben agregarse solo cuando estén confirmados. Para una ficha aún no validada, mantener `availability: 'pending'` y no inventar datos.

## Integraciones

- **WhatsApp:** enlaces `wa.me` con mensajes prearmados. No existe integración con WhatsApp Business API ni registro automático de consultas.
- **Instagram:** perfil oficial configurado: [@ropa.usada.maipu](https://www.instagram.com/ropa.usada.maipu/). El enlace se centraliza en `src/data/site.ts`.
- **Vercel:** hosting y despliegue del frontend.
- **GitHub Actions:** tests, lint, typecheck y build.
- **Backend / base de datos / pagos:** no incluidos en este PMV.
- **Analítica:** no configurada en el código actual.

## Configuración comercial

`src/data/site.ts` contiene el número de WhatsApp, ubicación general y enlaces sociales. No agregar dirección residencial ni horarios no confirmados. La entrega a domicilio y el retiro se coordinan previamente por WhatsApp.

## Comandos

```bash
npm install
npm run dev
npm test
npm run lint
npm run typecheck
npm run build
```

El repositorio no contiene actualmente `package-lock.json`; la instalación reproducible con `npm ci` queda pendiente de incorporar un lockfile revisado.

## CI

`.github/workflows/ci.yml` ejecuta tests del importador Excel con Python 3.12, tests de aplicación, lint, typecheck y build con Node.js 22 en cada PR hacia `main` y en pushes a `main`.

## Pendientes de validación humana

- Revisar que cada imagen corresponda a una prenda real ofrecida y autorizar su publicación.
- Completar nombre, categoría, talle, condición, descripción, precio y disponibilidad reales.
- [x] Configurar la URL oficial de Instagram compartida por el propietario.
- Confirmar las condiciones de entrega, retiro, cambios y devoluciones.
- Autorizar la publicación comercial de cada ficha una vez verificada.

## Estado del PMV

- [x] Landing responsive e identidad visual.
- [x] 16 fichas preliminares con sus imágenes.
- [x] Estados para fichas pendientes, disponibles, reservadas y vendidas.
- [x] Consultas por WhatsApp para prendas confirmadas como disponibles.
- [x] Entrega a domicilio y retiro coordinado descritos en la landing.
- [x] Importador Excel `.xls` / `.xlsx` con previsualización, validación y protección contra sobrescritura.
- [x] Tests, lint, typecheck y build configurados en CI.
- [x] CI verificada en `main` (commit `b8e6b5c`, run `47454084315`).
- [ ] QA visual y funcional de producción posterior a los últimos cambios.
- [ ] Validación humana de fotos y datos comerciales.
