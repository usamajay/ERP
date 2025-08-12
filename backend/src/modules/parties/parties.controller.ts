import { Router, Request, Response } from 'express';
import { Pool } from 'pg';

export function partiesRouter(pool: Pool) {
  const r = Router();

  // List all parties
  r.get('/', async (req: Request, res: Response) => {
    const { type = '', q = '', page = '1', pageSize = '20' } = req.query as any;
    const p = Math.max(parseInt(page), 1);
    const ps = Math.min(Math.max(parseInt(pageSize), 1), 100);
    const off = (p - 1) * ps;

    const where = type ? `WHERE type = $1` : '';
    const params = type ? [type, ps, off] : [ps, off];

    const listSql = `
      SELECT id, code, name, type, contact, address
      FROM parties
      ${where}
      ORDER BY id DESC
      LIMIT $${type ? 2 : 1} OFFSET $${type ? 3 : 2}
    `;
    const countSql = `SELECT COUNT(*)::int AS total FROM parties ${where}`;

    try {
      const [rows, count] = await Promise.all([
        pool.query(listSql, params),
        pool.query(countSql, type ? [type] : [])
      ]);
      res.json({ parties: rows.rows, total: count.rows[0].total, page: p, pageSize: ps });
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error fetching parties:', error);
        res.status(500).json({ message: 'Error fetching parties', error: error.message });
      } else {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'Unexpected error occurred', error: 'Unknown error' });
      }
    }
  });

  // Create a new party
  r.post('/', async (req: Request, res: Response) => {
    const { code, name, type, contact, address } = req.body || {};
    if (!code || !name || !type) {
      return res.status(400).json({ message: 'Code, name, and type are required' });
    }

    try {
      const q = await pool.query(
        `INSERT INTO parties(code, name, type, contact, address) 
         VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [code, name, type, contact, address]
      );
      res.status(201).json(q.rows[0]);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error inserting party:', error);
        res.status(500).json({ message: 'Error inserting party', error: error.message });
      } else {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'Unexpected error occurred', error: 'Unknown error' });
      }
    }
  });

  // Get a party by id
  r.get('/:id', async (req: Request, res: Response) => {
    try {
      const q = await pool.query(`SELECT * FROM parties WHERE id=$1`, [req.params.id]);
      if (!q.rowCount) return res.status(404).json({ message: 'Not found' });
      res.json(q.rows[0]);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error fetching party:', error);
        res.status(500).json({ message: 'Error fetching party', error: error.message });
      } else {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'Unexpected error occurred', error: 'Unknown error' });
      }
    }
  });

  // Update a party
  r.put('/:id', async (req: Request, res: Response) => {
    const { code, name, type, contact, address } = req.body || {};
    try {
      const q = await pool.query(
        `UPDATE parties
         SET code = COALESCE($1, code),
             name = COALESCE($2, name),
             type = COALESCE($3, type),
             contact = COALESCE($4, contact),
             address = COALESCE($5, address)
         WHERE id=$6
         RETURNING *`,
        [code, name, type, contact, address, req.params.id]
      );
      if (!q.rowCount) return res.status(404).json({ message: 'Not found' });
      res.json(q.rows[0]);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error updating party:', error);
        res.status(500).json({ message: 'Error updating party', error: error.message });
      } else {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'Unexpected error occurred', error: 'Unknown error' });
      }
    }
  });

  // Delete a party
  r.delete('/:id', async (req: Request, res: Response) => {
    try {
      const q = await pool.query(`DELETE FROM parties WHERE id=$1`, [req.params.id]);
      if (!q.rowCount) return res.status(404).json({ message: 'Not found' });
      res.status(204).send();
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error deleting party:', error);
        res.status(500).json({ message: 'Error deleting party', error: error.message });
      } else {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'Unexpected error occurred', error: 'Unknown error' });
      }
    }
  });

  return r;
}
