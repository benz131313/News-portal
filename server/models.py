from __future__ import annotations

from datetime import datetime, timezone


def validate_news_payload(data):
    if not isinstance(data, dict):
        return None, "Request body must be JSON."

    title = str(data.get("title", "")).strip()
    content = str(data.get("content", "")).strip()
    category = str(data.get("category", "")).strip()

    if not title:
        return None, "Title is required."
    if not content:
        return None, "Content is required."
    if not category:
        return None, "Category is required."

    return {
        "title": title,
        "content": content,
        "category": category,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }, None


def serialize_news(article):
    return {
        "id": str(article.get("_id")),
        "title": article.get("title", ""),
        "content": article.get("content", ""),
        "category": article.get("category", ""),
        "created_at": article.get("created_at", ""),
    }
