import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { z } from 'zod';
import { db, initDb } from './storage.js';

const app = express();
app.use(cors());
app.use(express.json());

const animationSchema = z.object({
  title: z.string().min(2),
  prompt: z.string().min(4),
  style: z.enum(['cinematic', 'cartoon', 'anime']).default('cinematic')
});

const requireApiKey = (req, res, next) => {
  if (req.method === 'GET') return next();
  if (req.headers['x-api-key'] !== (process.env.API_KEY || 'dev-key')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

app.use('/api', requireApiKey);

app.get('/api/health', (_, res) => res.json({ ok: true }));
app.get('/api/animations', async (_, res) => {
  const data = await db.list();
  res.json({ data });
});
app.post('/api/animations', async (req, res) => {
  const parsed = animationSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const created = await db.create(parsed.data);
  res.status(201).json({ data: created });
});

initDb().then(() => {
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`API running on :${port}`));
});
