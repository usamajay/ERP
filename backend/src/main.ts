import 'reflect-metadata';
import express, { Request, Response } from 'express';
import * as dotenv from 'dotenv';
import { Pool } from 'pg';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { partiesRouter } from './modules/parties/parties.controller';  // Import the parties router
import cors from 'cors';  // Import CORS middleware

// Load environment variables from .env file
dotenv.config();

const app = express();
app.use(express.json()); // Middleware to parse incoming JSON

// Enable CORS (Cross-Origin Resource Sharing) for all domains (development purposes)
app.use(cors());  

// Environment configurations
const PORT = process.env.PORT || 4000;
const DATABASE_URL = process.env.DATABASE_URL!;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';  // Use a proper secret in production

// Initialize database pool
const pool = new Pool({ connectionString: DATABASE_URL });

// Test DB connection
async function pingDB() {
  try {
    const r = await pool.query('SELECT 1 as ok');
    console.log('DB ping:', r.rows[0]);
  } catch (err) {
    console.error('DB connection failed:', err);
    process.exit(1);
  }
}
pingDB();

// Health Check endpoint
app.get('/v1/meta/health', (_req: Request, res: Response) => {
  res.json({ ok: true, ts: Date.now() });
});

// DB Health Check endpoint
app.get('/v1/meta/db', async (_req: Request, res: Response) => {
  try {
    const r = await pool.query('SELECT NOW() as now');
    res.json({ ok: true, now: r.rows[0].now });
  } catch (e: any) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Auth login endpoint (JWT authentication)
app.post('/v1/auth/login', async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body || {};
    
    // Check if the required fields are provided
    if (!password || (!username && !email)) {
      return res.status(400).json({ message: 'username or email AND password are required' });
    }

    const by = username ? 'username' : 'email';  // Decide whether to query by username or email
    const value = username || email;  // Use the available field

    // Query the user from the database
    const userQ = await pool.query(
      `SELECT id, username, email, password_hash, status
       FROM users WHERE ${by} = $1 LIMIT 1`,
      [value]
    );
    
    // If user not found, return 401 Unauthorized
    if (userQ.rowCount === 0) return res.status(401).json({ message: 'Invalid credentials' });

    const user = userQ.rows[0];

    // Compare the provided password with the stored hash
    const ok = await bcrypt.compare(password, user.password_hash || '');
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    
    // If the user is not active, return 403 Forbidden
    if (user.status && user.status !== 'active') {
      return res.status(403).json({ message: 'User not active' });
    }

    // Get user roles
    const rolesQ = await pool.query(
      `SELECT r.name FROM roles r
       JOIN user_roles ur ON ur.role_id = r.id
       WHERE ur.user_id = $1`,
      [user.id]
    );
    const roles = rolesQ.rows.map((r: any) => r.name as string);

    // Generate access and refresh tokens
    const accessToken = jwt.sign({ sub: user.id, username: user.username, roles }, JWT_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign({ sub: user.id, type: 'refresh' }, JWT_SECRET, { expiresIn: '7d' });

    // Return the tokens and user info
    res.json({ accessToken, refreshToken, user: { id: user.id, username: user.username, email: user.email, roles } });
  } catch (e: any) {
    console.error(e);
    res.status(500).json({ message: 'Login error', error: e.message });
  }
});

// Mount the Parties API router
app.use('/v1/parties', partiesRouter(pool));

// Start the Express server
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
