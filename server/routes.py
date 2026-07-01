from bson.objectid import ObjectId
from flask import Blueprint, jsonify, request

from database import news_collection
from models import serialize_news, validate_news_payload


news_bp = Blueprint("news", __name__)


def build_id(value):
    try:
        return ObjectId(value)
    except Exception:
        return value


@news_bp.route("/", methods=["GET"])
def get_all_news():
    category = request.args.get("category", "").strip()
    query = {"category": category} if category else {}
    articles = news_collection.find(query)
    return jsonify([serialize_news(article) for article in articles])


@news_bp.route("/", methods=["POST"])
def add_news():
    payload, error = validate_news_payload(request.get_json(silent=True))
    if error:
        return jsonify({"error": error}), 400

    result = news_collection.insert_one(payload)
    created = dict(payload)
    created["_id"] = result.inserted_id
    return jsonify(serialize_news(created)), 201


@news_bp.route("/<article_id>", methods=["DELETE"])
def delete_news(article_id):
    result = news_collection.delete_one({"_id": build_id(article_id)})
    if result.deleted_count == 0:
        return jsonify({"error": "Article not found."}), 404
    return jsonify({"message": "Deleted"})
