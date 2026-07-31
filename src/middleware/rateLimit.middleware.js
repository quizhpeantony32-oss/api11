const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Demasiadas solicitudes de autenticación. Intenta más tarde.',
    errors: [],
  },
  handler(req, res, next, options) {
    return res.status(429).json(options.message);
  },
});

module.exports = {
  authLimiter,
};
