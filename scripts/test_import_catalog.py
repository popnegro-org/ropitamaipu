import unittest
from pathlib import Path

from import_catalog import map_headers, normalize_header, parse_price, validate_rows


class ImportCatalogTests(unittest.TestCase):
    def test_normalizes_accents_and_spaces(self):
        self.assertEqual(normalize_header("  CATEGORÍA   "), "categoria")

    def test_maps_spanish_headers(self):
        mapped = map_headers(["Código   prenda", "Nombre", "Imagen", "Talle"])
        self.assertEqual(mapped["id"], 0)
        self.assertEqual(mapped["imageUrl"], 2)
        self.assertEqual(mapped["size"], 3)

    def test_parses_argentine_price_formats(self):
        self.assertEqual(parse_price("$ 15.000"), 15000)
        self.assertEqual(parse_price("15.000,50"), 15000.5)
        self.assertEqual(parse_price(12000), 12000)

    def test_rejects_duplicate_ids_and_invalid_values(self):
        rows = [
            ["Código", "Nombre", "Imagen", "Categoría", "Disponibilidad"],
            ["RC-101", "Camisa", "https://example.com/camisa.jpg", "Blusas y camisas", "pending"],
            ["RC-101", "Pantalón", "https://example.com/pantalon.jpg", "Calzado", "available"],
        ]
        products, errors = validate_rows(rows, Path("/tmp/nonexistent-catalog-root"))
        self.assertEqual(len(products), 1)
        self.assertEqual(len(errors), 1)
        self.assertIn("ID duplicado", errors[0])


if __name__ == "__main__":
    unittest.main()
