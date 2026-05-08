import { Pool } from 'pg';

const useMemory = !process.env.DATABASE_URL;
const pool = useMemory ? null : new Pool({ connectionString: process.env.DATABASE_URL });
const mem = [];

export const initDb = async () => {
  if (useMemory) return;
  await pool.query(`CREATE TABLE IF NOT EXISTS animations (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    prompt TEXT NOT NULL,
    style TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
  )`);
};

export const db = {
  async list() {
    if (useMemory) return mem;
    const { rows } = await pool.query('SELECT id, title, prompt, style FROM animations ORDER BY id DESC');
    return rows;
  },
  async create(payload) {
    if (useMemory) {
      const item = { id: mem.length + 1, ...payload };
      mem.unshift(item);
      return item;
    }
    const { rows } = await pool.query(
      'INSERT INTO animations(title, prompt, style) VALUES ($1, $2, $3) RETURNING id, title, prompt, style',
      [payload.title, payload.prompt, payload.style]
    );
    return rows[0];
  }
};
