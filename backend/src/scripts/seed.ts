import dotenv from 'dotenv';
import { Pool } from 'pg';
import bcrypt from 'bcryptjs';

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL!;

async function main() {
  const pool = new Pool({ connectionString: DATABASE_URL });
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // currencies
    await client.query(
      `INSERT INTO currencies(code, name, symbol, decimals)
       VALUES ('PKR','Pakistani Rupee','₨',2)
       ON CONFLICT (code) DO NOTHING`
    );
    await client.query(
      `INSERT INTO currencies(code, name, symbol, decimals)
       VALUES ('USD','US Dollar','$',2)
       ON CONFLICT (code) DO NOTHING`
    );

    // roles
    const roles = ['admin','manager','clerk','viewer'];
    for (const r of roles) {
      await client.query(
        `INSERT INTO roles(name, description)
         VALUES ($1, $2)
         ON CONFLICT (name) DO NOTHING`,
        [r, `${r} role`]
      );
    }

    // admin user
    const username = 'admin';
    const email = 'admin@local';
    const password = 'ChangeMe!123'; // you can change after first login
    const hash = await bcrypt.hash(password, 10);

    const u = await client.query(
      `INSERT INTO users(username, email, password_hash, status)
       VALUES ($1, $2, $3, 'active')
       ON CONFLICT (username) DO NOTHING
       RETURNING id`,
      [username, email, hash]
    );

    // link admin role
    let userId: number | undefined = u.rows?.[0]?.id;
    if (!userId) {
      const u2 = await client.query(`SELECT id FROM users WHERE username=$1`, [username]);
      userId = u2.rows[0].id;
    }
    const rAdmin = await client.query(`SELECT id FROM roles WHERE name='admin'`);
    const adminRoleId = rAdmin.rows[0].id;

    await client.query(
      `INSERT INTO user_roles(user_id, role_id)
       VALUES ($1, $2)
       ON CONFLICT DO NOTHING`,
      [userId, adminRoleId]
    );

    await client.query('COMMIT');
    console.log('Seed complete. Admin login:', { username, email, password });
  } catch (e) {
    await client.query('ROLLBACK');
    console.error('Seed failed:', e);
    process.exit(1);
  } finally {
    client.release();
    process.exit(0);
  }
}

main();
