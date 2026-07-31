const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const { handleValidationErrors } = require('../middleware/validation.middleware');
const {
  createComputadora,
  deleteComputadora,
  getComputadoraById,
  listComputadoras,
  searchComputadoras,
  updateComputadora,
} = require('../controllers/computadora.controller');
const { computadoraValidator, idParamValidator, searchValidator } = require('../validators/computadora.validator');

const router = express.Router();

router.get('/buscar', searchValidator, handleValidationErrors, searchComputadoras);
router.get('/', listComputadoras);
router.get('/:id', idParamValidator, handleValidationErrors, getComputadoraById);
router.post('/', authMiddleware, computadoraValidator, handleValidationErrors, createComputadora);
router.put('/:id', authMiddleware, idParamValidator, computadoraValidator, handleValidationErrors, updateComputadora);
router.delete('/:id', authMiddleware, idParamValidator, handleValidationErrors, deleteComputadora);

module.exports = router;
