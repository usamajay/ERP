import * as dotenv from 'dotenv';
import { Pool } from 'pg';
dotenv.config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL! });

async function main() {
  const c = await pool.connect();
  try {
    await c.query('BEGIN');

    const b1 = await c.query(
      `INSERT INTO branches(code, name, city, active)
       VALUES ('BR-01','Head Office','Arifwala', true)
       ON CONFLICT (code) DO NOTHING
       RETURNING id`
    );
    const branchId =
      b1.rows?.[0]?.id ??
      (await c.query(`SELECT id FROM branches WHERE code='BR-01'`)).rows[0].id;

    // Use WHERE NOT EXISTS instead of ON CONFLICT
    await c.query(
      `INSERT INTO warehouses(branch_id, code, name, active)
       SELECT $1,'WH-01','Main Warehouse', true
       WHERE NOT EXISTS (
         SELECT 1 FROM warehouses WHERE branch_id = $1 AND code = 'WH-01'
       )`,
      [branchId]
    );

    await c.query('COMMIT');
    console.log('Seeded branches/warehouses ✅');
  } catch (e) {
    await c.query('ROLLBACK');
    console.error('Seed branches failed:', e);
  } finally {
    c.release();
    process.exit(0);
  }
}

main();
