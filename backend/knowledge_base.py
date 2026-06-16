import json
from pathlib import Path
from models import Ingredient, Menu

# PERBAIKAN: Naik 1 tingkat ke folder utama proyek (keluar dari folder backend)
BACKEND_FOLDER = Path(__file__).resolve().parent
PROJECT_ROOT = BACKEND_FOLDER.parent 
DATA_FILE = PROJECT_ROOT / 'menu_rules.json'

def load_menus():
    """Baca menu_rules.json dan konversi ke object Menu"""
    if not DATA_FILE.exists():
        print(f"\n❌ EROR KRITIS: File {DATA_FILE.name} tidak ditemukan di: {DATA_FILE.parent}\n")
        return []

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

        menus.append(Menu(
            code=str(menu_data.get('code', '')).strip().upper(),
            name=str(menu_data.get('name', '')).strip(),
            threshold=float(menu_data.get('threshold', 0.0)),
            ingredients=ingredients,
        ))

    return menus