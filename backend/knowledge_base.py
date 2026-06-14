import json
from pathlib import Path

from models import Ingredient, Menu

DATA_FILE = Path(__file__).resolve().parent.parent / 'menu_rules.json'

def load_menus():
    with open(DATA_FILE, 'r', encoding='utf-8') as f:
        data = json.load(f)

    menus = []
    for menu_data in data:
        ingredients = [
            Ingredient(
                code=str(item.get('code', '')).strip().upper(),
                weight=float(item.get('weight', 0.0)),
            )
            for item in menu_data.get('ingredients', [])
        ]

        menus.append(
            Menu(
                code=str(menu_data.get('code', '')).strip().upper(),
                name=str(menu_data.get('name', '')).strip(),
                threshold=float(menu_data.get('threshold', 0.0)),
                ingredients=ingredients,
            )
        )

    return menus
