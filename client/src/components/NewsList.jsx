export default function NewsList({
  articles,
  categories,
  categoryFilter,
  loading,
  error,
  onCategoryChange,
  onDelete,
}) {
  return (
    <section className="panel articles-panel">
      <div className="section-header">
        <div>
          <h2>Latest News</h2>
          <p>{articles.length} article{articles.length === 1 ? "" : "s"}</p>
        </div>
        <select value={categoryFilter} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="muted">Loading articles...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && articles.length === 0 && <p className="muted">No articles yet.</p>}

      <div className="article-list">
        {articles.map((article) => (
          <article className="article-card" key={article.id}>
            <div>
              <span className="badge">{article.category}</span>
              <h3>{article.title}</h3>
              <p>{article.content}</p>
            </div>
            <button className="danger" onClick={() => onDelete(article.id)}>
              Delete
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
