require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const authRoutes = require('./routes/auth.routes');
const computadoraRoutes = require('./routes/computadora.routes');
const healthRoutes = require('./routes/health.routes');
const { errorHandler, notFoundHandler } = require('./middleware/error.middleware');

const app = express();
const frontendUrls = (process.env.FRONTEND_URLS || '')
  .split(',')
  .map((url) => url.trim())
  .filter(Boolean);

app.set('trust proxy', 1);
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        return callback(null, true);
      }

      if (frontendUrls.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Origen no permitido por CORS'));
    },
    optionsSuccessStatus: 200,
  })
);

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/computadoras', computadoraRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
