const path = require('path');
const express = require('express');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const session = require('express-session');

const app = express();
const connectionString = process.env.DATABASE_URL || 'postgresql://postgres.qgmvwejniwmsznxlivib:FviPQ2wy61NpSZnq@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres';
const pool = new Pool({
  connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'super-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 }
  })
);

const publicPath = path.join(__dirname, 'public');
app.use(express.static(publicPath));

// Create users table if it doesn't exist
const createUsersTable = `
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  firstName TEXT NOT NULL,
  lastName TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  passwordHash TEXT NOT NULL,
  createdAt TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;

(async () => {
  try {
    await pool.query(createUsersTable);
    console.log('Connected to PostgreSQL and ensured users table exists.');
  } catch (error) {
    console.error('Failed to initialize PostgreSQL:', error.message);
    process.exit(1);
  }
})();

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

app.post('/api/signup', async (req, res) => {
  const { firstName, lastName, email, password, confirmPassword } = req.body;

  if (!firstName || !lastName || !email || !password || !confirmPassword) {
    return res.status(400).json({ message: 'Please fill in all fields.' });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: 'Passwords do not match.' });
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const userEmail = email.toLowerCase().trim();
  const sql = `INSERT INTO users (firstName, lastName, email, passwordHash) VALUES ($1, $2, $3, $4) RETURNING id`;

  try {
    const result = await pool.query(sql, [firstName.trim(), lastName.trim(), userEmail, passwordHash]);
    req.session.userId = result.rows[0].id;
    req.session.userEmail = userEmail;
    req.session.firstName = firstName.trim();
    req.session.lastName = lastName.trim();

    res.json({ message: 'Account created successfully.' });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'This email is already registered.' });
    }
    console.error('Signup error:', err.message);
    res.status(500).json({ message: 'Server error creating user.' });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please fill in both email and password.' });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }

  const sql = `SELECT id, firstName, lastName, email, passwordHash FROM users WHERE email = $1 LIMIT 1`;
  try {
    const result = await pool.query(sql, [email.toLowerCase().trim()]);
    const row = result.rows[0];

    if (!row || !bcrypt.compareSync(password, row.passwordhash)) {
      return res.status(401).json({ message: 'Incorrect email or password.' });
    }

    req.session.userId = row.id;
    req.session.userEmail = row.email;
    req.session.firstName = row.firstname;
    req.session.lastName = row.lastname;

    res.json({ message: 'Login successful.' });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ message: 'Server error logging in.' });
  }
});

app.post('/api/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ message: 'Logged out successfully.' });
  });
});

app.get('/api/profile', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Unauthorized.' });
  }

  res.json({
    id: req.session.userId,
    firstName: req.session.firstName,
    lastName: req.session.lastName,
    email: req.session.userEmail
  });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
