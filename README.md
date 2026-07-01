# News Portal

A small full-stack news portal prototype built with Flask, React and MongoDB.

The app allows adding news articles, viewing the latest articles, filtering by category and deleting articles. The backend uses MongoDB when available and falls back to an in-memory store for local demo use.

## Tech Stack

- Backend: Python, Flask, Flask-CORS, PyMongo
- Frontend: React, Vite
- Database: MongoDB, with in-memory fallback for demos

## Project Structure

```text
.
├── server/
│   ├── app.py
│   ├── database.py
│   ├── models.py
│   ├── routes.py
│   └── requirements.txt
└── client/
    ├── package.json
    ├── index.html
    └── src/
```

## Run The Backend

```bash
cd server
pip install -r requirements.txt
python app.py
```

The backend runs on:

```text
http://localhost:5000
```

MongoDB is expected at:

```text
mongodb://localhost:27017/
```

If MongoDB is not running, the server uses an in-memory fallback so the UI can still be tested.

## Run The Frontend

```bash
cd client
npm install
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/news/` | List articles |
| `GET` | `/api/news/?category=Tech` | Filter by category |
| `POST` | `/api/news/` | Create an article |
| `DELETE` | `/api/news/<id>` | Delete an article |

## Notes

This is a prototype project. It is good for showing basic full-stack structure, but it should be presented as a small web prototype rather than a production system.
