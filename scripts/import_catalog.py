#!/usr/bin/env python3
"""Importa productos desde Excel al catálogo estático de Ropero Circular.

Por seguridad, la ejecución predeterminada solo valida y previsualiza. Para escribir
el archivo consumido por la web se requieren --apply y --overwrite explícitos.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "src" / "data" / "garments.imported.ts"
CATEGORIES = {"Vestidos", "Blusas y camisas", "Abrigos", "Pantalones", "Faldas", "Tejidos"}
SIZES = {"S", "M", "L", "XL"}
CONDITIONS = {"Impecable", "Muy bueno", "Bueno"}
AVAILABILITY = {"available", "reserved", "sold", "pending"}
ALIASES = {
    "id": {"id", "codigo", "codigo prenda", "sku"},
    "name": {"nombre", "prenda", "name"},
    "category": {"categoria", "categoria prenda", "category"},
    "size": {"talle", "talla", "size"},
    "condition": {"condicion", "estado de conservacion", "condition"},
    "notes": {"descripcion", "observaciones", "notas", "description"},
    "priceArs": {"precio", "precio ars", "price", "pricears"},
    "imageUrl": {"imagen", "foto", "image", "imageurl", "url imagen"},
    "availability": {"disponibilidad", "availability", "estado comercial"},
}


def normalize_header(value: Any) -> str:
    text = unicodedata.normalize("NFKD", str(value or ""))
    text = "".join(char for char in text if not unicodedata.combining(char))
    return re.sub(r"\s+", " ", text.strip().lower())


def parse_price(value: Any) -> float | None:
    if value is None or str(value).strip() == "":
        return None
    if isinstance(value, (int, float)):
        amount = float(value)
    else:
        raw = re.sub(r"[^0-9,.-]", "", str(value).strip())
        if not raw:
            raise ValueError("precio vacío o inválido")
        if "," in raw and "." in raw:
            raw = raw.replace(".", "").replace(",", ".")
        elif "," in raw:
            raw = raw.replace(",", ".")
        elif raw.count(".") == 1 and len(raw.rsplit(".", 1)[1]) == 3:
            raw = raw.replace(".", "")
        amount = float(raw)
    if amount <= 0:
        raise ValueError("el precio debe ser mayor que cero")
    return round(amount, 2)


def map_headers(headers: list[Any]) -> dict[str, int]:
    mapped: dict[str, int] = {}
    normalized = [normalize_header(value) for value in headers]
    for field, aliases in ALIASES.items():
        matches = [index for index, header in enumerate(normalized) if header in aliases]
        if len(matches) > 1:
            raise ValueError(f"hay más de una columna para '{field}'")
        if matches:
            mapped[field] = matches[0]
    missing = [field for field in ("id", "name", "imageUrl") if field not in mapped]
    if missing:
        raise ValueError("faltan columnas obligatorias: " + ", ".join(missing))
    return mapped


def cell(row: list[Any], columns: dict[str, int], field: str) -> Any:
    index = columns.get(field)
    return row[index] if index is not None and index < len(row) else None


def clean(value: Any) -> str:
    return str(value).strip() if value is not None else ""


def validate_rows(rows: list[list[Any]], root: Path = ROOT) -> tuple[list[dict[str, Any]], list[str]]:
    if not rows:
        return [], ["La hoja está vacía."]
    try:
        columns = map_headers(rows[0])
    except ValueError as error:
        return [], [str(error)]

    products: list[dict[str, Any]] = []
    errors: list[str] = []
    seen_ids: set[str] = set()

    for row_number, row in enumerate(rows[1:], start=2):
        if not any(clean(value) for value in row):
            continue
        try:
            product: dict[str, Any] = {
                "id": clean(cell(row, columns, "id")),
                "name": clean(cell(row, columns, "name")),
                "imageUrl": clean(cell(row, columns, "imageUrl")),
                "availability": clean(cell(row, columns, "availability")) or "pending",
            }
            if not product["id"]:
                raise ValueError("falta código/ID")
            if product["id"] in seen_ids:
                raise ValueError(f"ID duplicado: {product['id']}")
            seen_ids.add(product["id"])
            if not product["name"]:
                raise ValueError("falta nombre")
            if not (product["imageUrl"].startswith("/prendas/") or product["imageUrl"].startswith("https://")):
                raise ValueError("la imagen debe usar /prendas/... o una URL https://")
            if product["imageUrl"].startswith("/prendas/"):
                image_path = (root / "public" / product["imageUrl"].lstrip("/")).resolve()
                image_root = (root / "public" / "prendas").resolve()
                if image_root not in image_path.parents or not image_path.is_file():
                    raise ValueError(f"no existe la imagen dentro de public/prendas: {product['imageUrl']}")

            category = clean(cell(row, columns, "category"))
            size = clean(cell(row, columns, "size")).upper()
            condition = clean(cell(row, columns, "condition"))
            notes = clean(cell(row, columns, "notes"))
            availability = product["availability"]

            if category:
                if category not in CATEGORIES:
                    raise ValueError(f"categoría no permitida: {category}")
                product["category"] = category
            if size:
                if size not in SIZES:
                    raise ValueError(f"talle no permitido: {size}")
                product["size"] = size
            if condition:
                if condition not in CONDITIONS:
                    raise ValueError(f"condición no permitida: {condition}")
                product["condition"] = condition
            if notes:
                product["notes"] = notes
            price = parse_price(cell(row, columns, "priceArs"))
            if price is not None:
                product["priceArs"] = price
            if availability not in AVAILABILITY:
                raise ValueError(f"disponibilidad no permitida: {availability}")
            products.append(product)
        except (ValueError, TypeError) as error:
            errors.append(f"Fila {row_number}: {error}")

    if not products and not errors:
        errors.append("No se encontraron productos para importar.")
    return products, errors


def read_excel(path: Path, sheet_name: str | None) -> list[list[Any]]:
    try:
        from python_calamine import CalamineWorkbook
    except ImportError as error:
        raise RuntimeError("Falta python-calamine. Ejecutá: python -m pip install -r requirements-import.txt") from error

    workbook = CalamineWorkbook.from_path(str(path))
    sheet = workbook.get_sheet_by_name(sheet_name) if sheet_name else workbook.get_sheet_by_index(0)
    if sheet is None:
        raise ValueError(f"No se encontró la hoja: {sheet_name}")
    return sheet.to_python()


def main() -> int:
    parser = argparse.ArgumentParser(description="Valida e importa productos XLS/XLSX al catálogo.")
    parser.add_argument("archivo", type=Path, help="Archivo .xls o .xlsx")
    parser.add_argument("--hoja", help="Nombre de hoja; por defecto se usa la primera")
    parser.add_argument("--apply", action="store_true", help="Escribe el catálogo validado")
    parser.add_argument("--overwrite", action="store_true", help="Permite reemplazar el archivo generado existente")
    args = parser.parse_args()

    if args.archivo.suffix.lower() not in {".xls", ".xlsx"}:
        parser.error("el archivo debe tener extensión .xls o .xlsx")
    if args.overwrite and not args.apply:
        parser.error("--overwrite requiere --apply")

    try:
        rows = read_excel(args.archivo, args.hoja)
        products, errors = validate_rows(rows)
    except Exception as error:
        print(f"ERROR: {error}", file=sys.stderr)
        return 1

    print(f"Productos válidos: {len(products)}")
    for product in products:
        print(f"  {product['id']} | {product['name']} | {product['availability']}")
    if errors:
        print("Errores:")
        for error in errors:
            print(f"  - {error}")
        print("No se escribió ningún archivo.")
        return 1

    if not args.apply:
        print("\nPrevisualización únicamente. No se modificó el catálogo.")
        print("Para aplicar: agregá --apply --overwrite.")
        return 0

    if OUTPUT.exists() and not args.overwrite:
        print(f"ERROR: {OUTPUT.relative_to(ROOT)} ya existe; usá --overwrite explícitamente.", file=sys.stderr)
        return 1

    source = (
        "// Archivo generado por scripts/import_catalog.py. No editar manualmente.\n"
        "export const importedGarments = "
        + json.dumps(products, ensure_ascii=False, indent=2)
        + " satisfies import('./garments').Garment[];\n"
    )
    OUTPUT.write_text(source, encoding="utf-8")
    print(f"Catálogo generado: {OUTPUT.relative_to(ROOT)} ({len(products)} productos).")
    print("Revisá los datos y las imágenes antes de publicar.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
