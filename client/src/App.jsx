import { useEffect, useMemo, useState } from "react";
import AddNews from "./components/AddNews.jsx";
import NewsList from "./components/NewsList.jsx";

const API_URL = "http://localhost:5000/api/news/";

export default function App() {
  const [articles, setArticles] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const categories = useMemo(() => {
    return [...new Set(articles.map((article) => article.category).filter(Boolean))].sort();
  }, [articles]);

  async function loadArticles(category = categoryFilter) {
    setLoading(true);
    setError("");
    const suffix = category ? `?category=${encodeURIComponent(category)}` : "";
    try {
      const response = await fetch(`${API_URL}${suffix}`);
      if (!response.ok) throw new Error("Failed to load articles.");
      setArticles(await response.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function addArticle(article) {
    setError("");
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(article),
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Failed to add article.");
    }
    await loadArticles("");
    setCategoryFilter("");
  }

  async function deleteArticle(id) {
    setError("");
    const response = await fetch(`${API_URL}${id}`, { method: "DELETE" });
    if (!response.ok) {
      const data = await response.json();
      setError(data.error || "Failed to delete article.");
      return;
    }
    await loadArticles(categoryFilter);
  }

  useEffect(() => {
    loadArticles("");
  }, []);

  function changeCategory(category) {
    setCategoryFilter(category);
    loadArticles(category);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <h1>News Portal</h1>
          <p>Small full-stack news management prototype.</p>
        </div>
        <button onClick={() => loadArticles(categoryFilter)}>Refresh</button>
      </header>

      <section className="layout">
        <AddNews onAdd={addArticle} />
        <NewsList
          articles={articles}
          categories={categories}
          categoryFilter={categoryFilter}
          loading={loading}
          error={error}
          onCategoryChange={changeCategory}
          onDelete={deleteArticle}
        />
      </section>
    </main>
  );
}
