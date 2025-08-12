import 'reflect-metadata';
import express from 'express';
const app = express();
app.use(express.json());
app.get('/v1/meta/health', (_req, res) => res.json({ ok: true, ts: Date.now() }));
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
