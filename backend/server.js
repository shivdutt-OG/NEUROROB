require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
app.set('trust proxy', 1); // Trust first proxy (Render, Vercel, Heroku, etc) for rate-limiting
const PORT = process.env.PORT || 5000;

// --- GLOBAL MIDDLEWARES ---

// 1. Helmet: Secure HTTP headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'none'"],
      // API responses don't need any sources, 'none' is the most secure baseline.
      frameAncestors: ["'none'"],
      frameSrc: ["'none'"],
      workerSrc: ["'none'"],
      manifestSrc: ["'none'"],
      mediaSrc: ["'none'"],
      objectSrc: ["'none'"]
    },
  },
  frameguard: {
    action: 'deny'
  },
  hsts: {
    maxAge: 63072000,
    includeSubDomains: true,
    preload: true
  }
}));

// 2. Cache-Control Middleware for Sensitive Routes
const noCacheMiddleware = (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('Pragma', 'no-cache');
  next();
};

const isProd = process.env.NODE_ENV === 'production';

let allowedOrigins = [];

if (isProd) {
  allowedOrigins = [
    'https://neurorob.vercel.app',
    'https://www.neurorob.in',
    'https://neurorob.in'
  ];
  if (process.env.FRONTEND_URL) {
    allowedOrigins.push(process.env.FRONTEND_URL);
  }
} else {
  allowedOrigins = [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://localhost:4321',
    'http://localhost:8080',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5173',
    'https://neurorob.vercel.app',
    'https://www.neurorob.in',
    'https://neurorob.in'
  ];
  if (process.env.FRONTEND_URL) {
    allowedOrigins.push(process.env.FRONTEND_URL);
  }
}

// In development Vite may move to another port (5174, 5175, etc.) when a
// previous dev server is still running. Allow localhost/127.0.0.1 on any
// port in development, while keeping production origins explicitly restricted.
const isLocalDevOrigin = (origin) => {
  if (!origin) return true;
  try {
    const url = new URL(origin);
    return !isProd &&
      (url.hostname === 'localhost' || url.hostname === '127.0.0.1') &&
      (url.protocol === 'http:' || url.protocol === 'https:');
  } catch {
    return false;
  }
};

const corsOptions = {
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.includes(origin) || isLocalDevOrigin(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

// 3. Rate Limiting: Global limit of 100 requests per 15 minutes per IP
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests from this IP, please try again after 15 minutes' }
});
app.use(globalLimiter);

// JSON Body Parser
app.use(express.json());

// --- ROUTES ---

// Import Routes
const authRoutes = require('./src/routes/auth.js');
const publicRoutes = require('./src/routes/public.js');
const customerRoutes = require('./src/routes/customer.js');
const paymentRoutes = require('./src/routes/payment.js');
const adminProductsRoutes = require('./src/routes/admin/products.js');
const adminOrdersRoutes = require('./src/routes/admin/orders.js');
const adminWorkshopsRoutes = require('./src/routes/admin/workshops.js');
const adminUsersRoutes = require('./src/routes/admin/users.js');
const adminRequestsRoutes = require('./src/routes/admin/requests.js');
const adminReviewsRoutes = require('./src/routes/admin/reviews.js');
const adminTeamRoutes = require('./src/routes/admin/team.js');

// Setup Routes
app.use('/api/auth', noCacheMiddleware, authRoutes);
app.use('/api', publicRoutes); // e.g. /api/products, /api/workshops
app.use('/api', noCacheMiddleware, customerRoutes); // /api/orders/my, /api/profile, etc
app.use('/api/payment', noCacheMiddleware, paymentRoutes);

// Setup Admin Routes
app.use('/api/admin/products', noCacheMiddleware, adminProductsRoutes);
app.use('/api/admin/orders', noCacheMiddleware, adminOrdersRoutes);
app.use('/api/admin/workshops', noCacheMiddleware, adminWorkshopsRoutes);
app.use('/api/admin/requests', noCacheMiddleware, adminRequestsRoutes);
app.use('/api/admin/reviews', noCacheMiddleware, adminReviewsRoutes);
app.use('/api/admin/team', noCacheMiddleware, adminTeamRoutes);
// /api/admin/users and /api/admin/stats are handled by adminUsersRoutes (since stats was put there)
// Actually, let's just mount it at /api/admin
app.use('/api/admin', noCacheMiddleware, adminUsersRoutes);

// --- ERROR HANDLER ---
// Catch-all Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack); // Log server-side

  // Don't expose internal stack trace to client
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({ error: message });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Export the app for Vercel Serverless Functions
module.exports = app;
