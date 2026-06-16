def recommend(selected_codes, all_menus):
    selected_set = {str(code).strip().upper() for code in selected_codes if code}
    recommendations = []

    for menu in all_menus:
        total_weight = sum(ingredient.weight for ingredient in menu.ingredients)
        if total_weight <= 0:
            continue

        matched_weight = sum(
            ingredient.weight
            for ingredient in menu.ingredients
            if ingredient.code.upper() in selected_set
        )
        
        score = round(matched_weight / total_weight, 2)

        missing_ingredients = [
            ingredient.code
            for ingredient in menu.ingredients
            if ingredient.code.upper() not in selected_set
        ]
        selected_ingredients = [
            ingredient.code
            for ingredient in menu.ingredients
            if ingredient.code.upper() in selected_set
        ]

        result = {
            "menu_code": menu.code,
            "menu_name": menu.name,
            "score": score,
            "threshold": menu.threshold,
            "meets_threshold": score >= menu.threshold,
            "missing_ingredients": missing_ingredients,
            "selected_ingredients": selected_ingredients,
        }

        # Hanya masukkan menu jika minimal ada 1 bahan yang cocok
        if score > 0:
            recommendations.append(result)

    # PERBAIKAN: Urutkan meets_threshold (True ke False), score (Besar ke Kecil), 
    # dan jumlah missing_ingredients dari yang paling sedikit (Tanda minus dicopot karena reverse=True)
    recommendations.sort(
        key=lambda item: (
            item["meets_threshold"],
            item["score"],
            -len(item["missing_ingredients"])
        ),
        reverse=True
    )
    
    return recommendations