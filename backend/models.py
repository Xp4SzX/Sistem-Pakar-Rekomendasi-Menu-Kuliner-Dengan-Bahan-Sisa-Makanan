from dataclasses import dataclass
from typing import List


@dataclass
class Ingredient:
    code: str
    weight: float


@dataclass
class Menu:
    code: str
    name: str
    threshold: float
    ingredients: List[Ingredient]

    def to_dict(self) -> dict:
        return {
            'code': self.code,
            'name': self.name,
            'threshold': self.threshold,
            'ingredients': [
                {'code': ingredient.code, 'weight': ingredient.weight}
                for ingredient in self.ingredients
            ],
        }
