import { useState } from "react";

const initialState = {
  title: "",
  category: "",
  content: "",
};

export default function AddNews({ onAdd }) {
  const [form, setForm] = useState(initialState);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submitNews(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onAdd(form);
      setForm(initialState);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="panel" onSubmit={submitNews}>
      <h2>Add Article</h2>
      <label>
        Title
        <input value={form.title} onChange={(event) => updateField("title", event.target.value)} />
      </label>
      <label>
        Category
        <input
          value={form.category}
          onChange={(event) => updateField("category", event.target.value)}
          placeholder="Tech, Sports, Culture..."
        />
      </label>
      <label>
        Content
        <textarea
          value={form.content}
          onChange={(event) => updateField("content", event.target.value)}
          rows="8"
        />
      </label>
      {error && <p className="error">{error}</p>}
      <button disabled={saving}>{saving ? "Saving..." : "Add Article"}</button>
    </form>
  );
}
