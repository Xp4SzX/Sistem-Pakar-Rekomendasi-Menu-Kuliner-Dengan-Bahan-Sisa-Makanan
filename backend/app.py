from pathlib import Path
from flask import Flask, abort, jsonify, request, send_from_directory
from knowledge_base import load_menus
from forward_chaining import recommend
from flask_cors import CORS

# BACKEND_FOLDER adalah folder 'backend' tempat app.py ini berada
BACKEND_FOLDER = Path(__file__).resolve().parent
# PROJECT_ROOT adalah folder utama proyek Anda (naik satu tingkat)
PROJECT_ROOT = BACKEND_FOLDER.parent

# Set static_folder ke PROJECT_ROOT agar file HTML di luar folder backend bisa diakses
app = Flask(__name__, static_folder=str(PROJECT_ROOT), static_url_path="")
CORS(app)

menus = load_menus()

@app.route("/api/ingredients", methods=["GET"])
def api_ingredients():
    codes = sorted({
        ingredient.code.strip().upper() 
        for menu in menus 
        for ingredient in menu.ingredients
        if ingredient.code
    })
    return jsonify({"ingredients": codes})

@app.route("/api/recommend", methods=["POST"])
def api_recommend():
    request_data = request.get_json(silent=True) or {}
    ingredient_codes = request_data.get("ingredient_codes", [])

    if not isinstance(ingredient_codes, list):
        return jsonify({"error": "ingredient_codes must be a list"}), 400

    recommendations = recommend(ingredient_codes, menus)
    return jsonify({"recommendations": recommendations})

# Menyajikan halaman utama index.html dari folder utama proyek
@app.route("/", methods=["GET"])
def index():
    return send_from_directory(str(PROJECT_ROOT), "index.html")

# Menyajikan halaman dashboard.html dari folder utama proyek
@app.route("/dashboard.html", methods=["GET"])
def dashboard():
    return send_from_directory(str(PROJECT_ROOT), "dashboard.html")

if __name__ == "__main__":
    app.run(debug=True, port=5001)