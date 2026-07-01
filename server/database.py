from __future__ import annotations

from datetime import datetime, timezone
from uuid import uuid4

from pymongo import MongoClient
from pymongo.errors import PyMongoError, ServerSelectionTimeoutError


class InMemoryNewsCollection:
    def __init__(self):
        self._items = []

    def find(self, query=None):
        query = query or {}
        items = self._items
        if "category" in query:
            items = [item for item in items if item.get("category") == query["category"]]
        return sorted(items, key=lambda item: item.get("created_at", ""), reverse=True)

    def insert_one(self, data):
        item = dict(data)
        item["_id"] = str(uuid4())
        item.setdefault("created_at", datetime.now(timezone.utc).isoformat())
        self._items.append(item)

        class Result:
            inserted_id = item["_id"]

        return Result()

    def delete_one(self, query):
        target_id = str(query.get("_id"))
        before = len(self._items)
        self._items = [item for item in self._items if str(item.get("_id")) != target_id]

        class Result:
            deleted_count = before - len(self._items)

        return Result()


def get_news_collection():
    try:
        client = MongoClient("mongodb://localhost:27017/", serverSelectionTimeoutMS=600)
        client.admin.command("ping")
        db = client["newsDB"]
        return db["articles"]
    except (ServerSelectionTimeoutError, PyMongoError):
        print("[database] MongoDB unavailable. Using in-memory storage.")
        return InMemoryNewsCollection()


news_collection = get_news_collection()
