# Ropa Maipú — Sitio web PMV

Landing comercial de **Ropa Maipú** (by Ivana Racca), emprendimiento de ropa usada y prendas de segunda mano de Maipú, Mendoza, Argentina.

- Eslogan: *Ropa usada, nuevas oportunidades.*
- WhatsApp: [+54 9 261 670-6710](https://wa.me/5492616706710)
- Instagram: [@ropa.usada.maipu](https://www.instagram.com/ropa.usada.maipu/).
- Sitio: https://ropamaipu.vercel.app

## Alcance actual

PMV estático para presentar el emprendimiento, mostrar el catálogo publicado y derivar consultas a WhatsApp. No incluye backend, base de datos, carrito, pagos ni autenticación.

El catálogo publicado contiene 13 prendas (códigos RC-001 a RC-013), con fotografías, categorías, talle, condición, descripción, precio y disponibilidad importados desde el inventario validado. En el estado actual, las 13 prendas figuran como disponibles. Antes de cambiar precios o disponibilidad, confirmar la información comercial vigente con el propietario.

Las fotografías y los datos publicados deben mantenerse sincronizados con el inventario real. Si una prenda deja de estar disponible, actualizar su estado antes de continuar ofreciendo consultas individuales.

## Stack

Vite + React + TypeScript + Tailwind CSS. Tests unitarios con Vitest y Testing Library, QA de navegador con Playwright y auditoría de accesibilidad con axe-core. Despliegue en Vercel y CI en GitHub Actions.

## Arquitectura

- `src/data/site.ts`: identidad de marca, datos comerciales y configuración de Instagram.
- `src/data/garments.ts`: modelo tipado, estados y catálogo editable.
- `src/components`: navegación, portada, catálogo, compra, información y contacto.
- `public/prendas/`: fotografías originales utilizadas como fuente del catálogo.
- `scripts/optimize-images.mjs`: genera variantes WebP de hasta 1200×1600 para servir imágenes optimizadas sin alterar los originales. Las variantes se generan automáticamente antes de `dev` y `build`, y no se versionan.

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

La escritura reemplaza `src/data/garments.imported.ts`; requiere ambos flags explícitos. El catálogo importado reemplaza el conjunto de prendas publicado en la aplicación. Revisar el resumen del importador y confirmar nombres, fotografías, precios y disponibilidad antes de integrar/publicar el archivo generado. No usar valores estimados.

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
- **Analítica:** Google Tag Manager (`GTM-M8B2C32L`) y Google Analytics 4 (`G-8S3NN63DVG`) están cargados desde `index.html`. El código actual no define eventos de conversión propios. Antes de instrumentar eventos adicionales, revisar la configuración del contenedor GTM para evitar duplicar mediciones de GA4.

## Configuración comercial

`src/data/site.ts` contiene el nombre de marca, número de WhatsApp, ubicación general y enlaces sociales. No agregar dirección residencial ni horarios no confirmados. La entrega a domicilio y el retiro se coordinan previamente por WhatsApp.

## Comandos

```bash
npm ci
npm run dev
npm test
npm run test:e2e
npm run lint
npm run typecheck
npm run build
```

El repositorio incluye `package-lock.json` (lockfile v3). Para instalaciones reproducibles utilizar `npm ci`; evitar `npm install` en CI.

## CI

`.github/workflows/ci.yml` ejecuta tests del importador Excel con Python 3.12, tests unitarios, lint, typecheck, build, Chromium/Playwright, validación responsive de 320/390/1440 px y auditoría WCAG 2.1 AA con axe-core en cada PR hacia `main` y en pushes a `main`.

## Pendientes de validación humana

- [x] Configurar la URL oficial de Instagram compartida por el propietario.
- Confirmar las condiciones de entrega, retiro, cambios y devoluciones.
- Autorizar la publicación comercial de cada ficha una vez verificada.

## Estado del PMV

- [x] Landing responsive e identidad visual.
- [x] 13 prendas publicadas con sus imágenes, datos comerciales y estado disponible.
- [x] Estados para fichas pendientes, disponibles, reservadas y vendidas.
- [x] Consultas por WhatsApp para prendas confirmadas como disponibles.
- [x] Entrega a domicilio y retiro coordinado descritos en la landing.
- [x] Importador Excel `.xls` / `.xlsx` con previsualización, validación y protección contra sobrescritura.
- [x] Tests, lint, typecheck y build configurados en CI.
- [x] CI con `npm ci`, tests, lint, typecheck y build.
- [x] Variantes WebP automáticas para las 13 prendas (compresión verificada durante el build).
- [x] QA de navegador con carga de imágenes, responsive, navegación móvil y axe-core.
- [x] QA funcional del catálogo en navegador: 13 fichas renderizadas y enlaces de consulta individual a WhatsApp.
- [ ] Validación humana de fotos y datos comerciales.
