require('dotenv').config();
const express     = require('express');
const mongoose    = require('mongoose');
const helmet      = require('helmet');
const cors        = require('cors');
const morgan      = require('morgan');
const rateLimit   = require('express-rate-limit');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// ── Security middleware ───────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(rateLimit({ windowMs: 15*60*1000, max: 100, message: { success:false, message:'Too many requests.' } }));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// ── Database ─────────────────────────────────────────────────────────────────
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => { console.error('❌ MongoDB error:', err.message); process.exit(1); });

// ── Routes ───────────────────────────────────────────────────────────────────
app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/bmi',  require('./routes/bmi'));
app.use('*', (req, res) => res.status(404).json({ success: false, message: 'Route not found.' }));

// ── Error handler (must be last) ──────────────────────────────────────────────
app.use(errorHandler);

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════╗
  ║      BODYLYTICS API SERVER         ║
  ╠════════════════════════════════════╣
  ║  Port : ${PORT}                       ║
  ║  Mode : ${process.env.NODE_ENV || 'development'}                ║
  ║  Health: http://localhost:${PORT}/health ║
  ╚════════════════════════════════════╝
  `);
});

module.exports = app;
