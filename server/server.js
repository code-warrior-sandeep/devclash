const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { initializeDatabase } = require('./config/db');
const participantRoutes = require('./routes/participantRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Allowed Origins (NO trailing slash)
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'https://code-warrior-sandeep-devclash.vercel.app'
];

// ✅ SINGLE CORS middleware (fixed)
app.use(cors({
  origin: function (origin, callback) {
    // allow Postman / server-to-server
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.log("❌ CORS blocked:", origin);
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

// ✅ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Root route (check server live)
app.get('/', (req, res) => {
  res.send('🚀 DEVCLASH API is LIVE');
});

// ✅ API Routes
app.use('/api', participantRoutes);
app.use('/api', contactRoutes);

// ✅ Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'DEVCLASH API is running 🚀'
  });
});

// ✅ 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  res.status(500).json({
    success: false,
    message: err.message || 'Something went wrong'
  });
});

// ✅ Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err);
});

// ✅ Start server
async function startServer() {
  try {
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📡 API Endpoints:`);
      console.log(`   POST /api/register`);
      console.log(`   POST /api/contact`);
      console.log(`   GET  /api/participants`);
      console.log(`   GET  /api/contacts`);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();