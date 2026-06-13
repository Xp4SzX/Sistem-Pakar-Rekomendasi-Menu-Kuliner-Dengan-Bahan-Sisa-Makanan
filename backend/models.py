from dataclasses import dataclass


@dataclass
class Ingredient:
    name: str
    weight: float
    required: bool = False


@dataclass
class Menu:
    name: str
    ingredients: list[Ingredient]