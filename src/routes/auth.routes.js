const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const { authLimiter } = require('../middleware/rateLimit.middleware');
const { handleValidationErrors } = require('../middleware/validation.middleware');
const { login, me, register } = require('../controllers/auth.controller');
const { registerValidator, loginValidator } = require('../validators/auth.validator');

const router = express.Router();

router.post('/register', authLimiter, registerValidator, handleValidationErrors, register);
router.post('/login', authLimiter, loginValidator, handleValidationErrors, login);
router.get('/me', authMiddleware, me);

module.exports = router;
