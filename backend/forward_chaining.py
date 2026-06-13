from models import Ingredient, Menu 

def recommend(user_bahan, semua_menu):
    
    list_rekomendasi = []
    
    user_bahan_lower = [bahan.lower() for bahan in user_bahan]
    
    for menu in semua_menu:
        jumlah_cocok = 0
        total_bahan = len(menu.ingredients)
        bahan_kurang = []
        gugur_bahan_wajib = False
        
        for bahan in menu.ingredients:
            nama_bahan_resep = bahan.name.lower()
            
            if nama_bahan_resep in user_bahan_lower:
                jumlah_cocok += 1
            else:
                bahan_kurang.append(bahan.name)
                
                if bahan.required:
                    gugur_bahan_wajib = True
        
        if gugur_bahan_wajib:
            continue
        
        if total_bahan > 0:
            skor = jumlah_cocok / total_bahan
        else:
            skor = 0.0
            
        if skor > 0:
            hasil_dict = {
                "menu_name" : menu.name,
                "score": round(skor, 2),
                "missing_ingredients": bahan_kurang
            }
            list_rekomendasi.append(hasil_dict)
            
        list_rekomendasi.sort(key=lambda x: (x["score"], -len(x["missing_ingredients"])), reverse=True)
        
        return list_rekomendasi
            
            
            