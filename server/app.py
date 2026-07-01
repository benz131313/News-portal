from flask import Flask, jsonify
from flask_cors import CORS

from routes import news_bp


def create_app():
    app = Flask(__name__)
    CORS(app)
    app.register_blueprint(news_bp, url_prefix="/api/news")

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok"})

    return app


app = create_app()


if __name__ == "__main__":
    app.run(debug=True, port=5000)
