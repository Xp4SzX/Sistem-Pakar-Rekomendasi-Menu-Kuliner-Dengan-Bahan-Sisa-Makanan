from pathlib import Path

from flask import Flask, abort, jsonify, request, send_from_directory

from knowledge_base import load_menus
from forward_chaining import recommend

APP_ROOT = Path(__file__).resolve().parent
PROJECT_ROOT = APP_ROOT.parent

app = Flask(__name__, static_folder=str(PROJECT_ROOT), static_url_path="")

menus = load_menus()

@app.route("/api/menus", methods=["GET"])
def api_menus():
    return jsonify([menu.to_dict() for menu in menus])

@app.route("/api/ingredients", methods=["GET"])
def api_ingredients():
    codes = sorted(
        {ingredient.code for menu in menus for ingredient in menu.ingredients}
    )
    return jsonify({"ingredients": codes})

@app.route("/api/recommend", methods=["POST"])
def api_recommend():
    request_data = request.get_json(silent=True) or {}
    ingredient_codes = request_data.get("ingredient_codes", [])

    if not isinstance(ingredient_codes, list):
        return jsonify({"error": "ingredient_codes must be a list"}), 400

    recommendations = recommend(ingredient_codes, menus)
    return jsonify({"recommendations": recommendations})

@app.route("/", methods=["GET"])
def index():
    return send_from_directory(PROJECT_ROOT, "dashboard.html")

@app.route("/dashboard", methods=["GET"])
def dashboard():
    return send_from_directory(PROJECT_ROOT, "dashboard.html")

@app.route("/<path:path>", methods=["GET"])
def static_proxy(path):
    full_path = PROJECT_ROOT / path
    if full_path.exists():
        return send_from_directory(PROJECT_ROOT, path)
    abort(404)

if __name__ == "__main__":
    app.run(debug=True, port=5001)
