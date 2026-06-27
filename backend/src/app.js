const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { errorHandler, notFound } = require('./middleware/errorMiddleware');

// Route imports
const authRoutes = require('./routes/authRoutes');
const qrRoutes = require('./routes/qrRoutes');

const app = express();

// Security HTTP headers
app.use(helmet());

// Logging
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Rate limiting: 100 requests per 15 minutes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes',
  },
});
app.use('/api', limiter);

// CORS configuration
app.use(cors());

// Body parser
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/qr', qrRoutes);

// Base route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Welcome to QRForge API' });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

module.exports = app;
