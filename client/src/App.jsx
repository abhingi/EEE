import { useEffect, useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', prompt: '', style: 'cinematic' });

  const fetchItems = async () => {
    const res = await fetch(`${API}/api/animations`);
    const data = await res.json();
    setItems(data.data || []);
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await fetch(`${API}/api/animations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': 'dev-key' },
      body: JSON.stringify(form)
    });
    setForm({ title: '', prompt: '', style: 'cinematic' });
    fetchItems();
  };

  return (
    <main className="page">
      <header>
        <h1>Track A · API App Generator</h1>
        <p>Production-ready scaffold for GPT-3 animation workflows.</p>
      </header>

      <section className="card">
        <h2>Create Animation Job</h2>
        <form onSubmit={submit} className="form">
          <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input placeholder="Prompt" value={form.prompt} onChange={(e) => setForm({ ...form, prompt: e.target.value })} required />
          <select value={form.style} onChange={(e) => setForm({ ...form, style: e.target.value })}>
            <option>cinematic</option><option>cartoon</option><option>anime</option>
          </select>
          <button type="submit">Generate</button>
        </form>
      </section>

      <section className="card">
        <h2>Generated Jobs</h2>
        {loading ? <p>Loading…</p> : (
          <ul>{items.map((i) => <li key={i.id}><strong>{i.title}</strong> — {i.style}<br />{i.prompt}</li>)}</ul>
        )}
      </section>
    </main>
  );
}
