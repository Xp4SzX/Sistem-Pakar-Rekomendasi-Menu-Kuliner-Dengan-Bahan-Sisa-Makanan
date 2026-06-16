from dataclasses import dataclass
from typing import List

@dataclass
class Ingredient:
    """Model untuk bahan makanan"""
    code: str        # Kode: B01, B02, dst
    weight: float    # Bobot dalam menu (0-1)

@dataclass
class Menu:
    """Model untuk menu makanan"""
    code: str              # Kode: M1, M2, dst
    name: str              # Nama: Nasi Goreng, Mie Goreng
    threshold: float       # Threshold kecocokan (misal 0.7)
    ingredients: List[Ingredient]  # List bahan

    def to_dict(self) -> dict:
        """Konversi ke dictionary untuk JSON"""
        return {
            'code': self.code,
            'name': self.name,
            'threshold': self.threshold,
            'ingredients': [
                {'code': ing.code, 'weight': ing.weight}
                for ing in self.ingredients
            ],
        }