[stdout cut: the last 4000 of 7159 bytes]
o después de revisar el resumen y corregir errores, generar el módulo que consume el catálogo:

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
- **Analítica:** no configurada en el código actual.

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