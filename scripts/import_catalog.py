≤◊h∫◊.∂ÿ^ï´-„M4°˝v€Õ ◊¨   except (ValueError, TypeError) as error:
            errors.append(f"Fila {row_number}: {error}")

    if not products and not errors:
        errors.append("No se encontraron productos para importar.")
    return products, errors


def read_excel(path: Path, sheet_name: str | None) -> list[list[Any]]:
    try:
        from python_calamine import CalamineWorkbook
    except ImportError as error:
        raise RuntimeError("Falta python-calamine. Ejecut√°: python -m pip install -r requirements-import.txt") from error

    workbook = CalamineWorkbook.from_path(str(path))
    sheet = workbook.get_sheet_by_name(sheet_name) if sheet_name else workbook.get_sheet_by_index(0)
    if sheet is None:
        raise ValueError(f"No se encontr√≥ la hoja: {sheet_name}")
    return sheet.to_python()


def main() -> int:
    parser = argparse.ArgumentParser(description="Valida e importa productos XLS/XLSX al cat√°logo.")
    parser.add_argument("archivo", type=Path, help="Archivo .xls o .xlsx")
    parser.add_argument("--hoja", help="Nombre de hoja; por defecto se usa la primera")
    parser.add_argument("--apply", action="store_true", help="Escribe el cat√°logo validado")
    parser.add_argument("--overwrite", action="store_true", help="Permite reemplazar el archivo generado existente")
    args = parser.parse_args()

    if args.archivo.suffix.lower() not in {".xls", ".xlsx"}:
        parser.error("el archivo debe tener extensi√≥n .xls o .xlsx")
    if args.overwrite and not args.apply:
        parser.error("--overwrite requiere --apply")

    try:
        rows = read_excel(args.archivo, args.hoja)
        products, errors = validate_rows(rows)
    except Exception as error:
        print(f"ERROR: {error}", file=sys.stderr)
        return 1

    print(f"Productos v√°lidos: {len(products)}")
    for product in products:
        print(f"  {product['id']} | {product['name']} | {product['availability']}")
    if errors:
        print("Errores:")
        for error in errors:
            print(f"  - {error}")
        print("No se escribi√≥ ning√∫n archivo.")
        return 1

    if not args.apply:
        print("\nPrevisualizaci√≥n √∫nicamente. No se modific√≥ el cat√°logo.")
        print("Para aplicar: agreg√° --apply --overwrite.")
        return 0

    if OUTPUT.exists() and not args.overwrite:
        print(f"ERROR: {OUTPUT.relative_to(ROOT)} ya existe; us√° --overwrite expl√≠citamente.", file=sys.stderr)
        return 1

    source = (
        "// Archivo generado por scripts/import_catalog.py. No editar manualmente.\n"
        "export const importedGarments = "
        + json.dumps(products, ensure_ascii=False, indent=2)
        + " satisfies import('./garments').Garment[];\n"
    )
    OUTPUT.write_text(source, encoding="utf-8")
    print(f"Cat√°logo generado: {OUTPUT.relative_to(ROOT)} ({len(products)} productos).")
    print("Revis√° los datos y las im√°genes antes de publicar.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
