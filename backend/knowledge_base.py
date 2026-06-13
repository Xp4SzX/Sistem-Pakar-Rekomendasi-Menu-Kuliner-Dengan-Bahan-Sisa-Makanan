import json

from models import Menu, Ingredient

def load_menus():
    with open('menu_rules.json', 'r') as f:
        data_mentah = json.load(f)
        
        menus = []
        
        for menu_data in data_mentah['menus']:
            list_bahan = []
            
            for bahan in menu_data['bahan']:
                bahan = Ingredient(
                    nama = bahan['nama'],
                    jumlah = bahan['jumlah'],
                    required= bahan.get("required", False)
                )
                
                list_bahan.append(bahan)
                
            menu = Menu(
                nama = data_mentah['nama'],
                bahan = list_bahan,
            )
            
            menus.append(menu)
        return menus