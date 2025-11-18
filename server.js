// server.js
require('dotenv').config();

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const connectDB = require('./backend/config/db');
const { notFound, errorHandler } = require('./backend/middleware/error.middleware');

const authRoutes = require('./backend/routes/auth.routes');       // NEW: login -> JWT
const contactRoutes = require('./backend/routes/contact.routes');
const userRoutes = require('./backend/routes/user.routes');

const app = express();

/* ---------- MIDDLEWARE ---------- */
app.use(cors());                 // if needed: cors({ origin: 'http://localhost:3000' })
app.use(morgan('dev'));
app.use(express.json());

/* ---------- ROOT (health) ---------- */
app.get('/', (_req, res) => {
  res.json({ message: 'Welcome to My Portfolio Application' });
});

/* ---------- PUBLIC AUTH ROUTE ---------- */
app.use('/api/auth', authRoutes);   // POST /api/auth/login => { token, user }

/* ---------- API ROUTES (per-method protection lives inside the route files) ---------- */
app.use('/api/contacts', contactRoutes);
app.use('/api/users', userRoutes);

/* ---------- ERROR HANDLERS ---------- */
app.use(notFound);
app.use(errorHandler);

/* ---------- START SERVER ---------- */
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ DB connection failed:', err.message);
    process.exit(1);
  });
