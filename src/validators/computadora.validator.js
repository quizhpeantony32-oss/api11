const { body, param, query } = require('express-validator');

const idParamValidator = param('id')
  .isInt({ min: 1 }).withMessage('El ID debe ser un entero positivo')
  .toInt();

const codigoValidator = body('codigo')
  .trim()
  .notEmpty().withMessage('El código es obligatorio')
  .isLength({ min: 2 }).withMessage('El código debe tener al menos 2 caracteres');

const marcaValidator = body('marca')
  .trim()
  .notEmpty().withMessage('La marca es obligatoria')
  .isLength({ min: 2 }).withMessage('La marca debe tener al menos 2 caracteres');

const modeloValidator = body('modelo')
  .trim()
  .notEmpty().withMessage('El modelo es obligatorio')
  .isLength({ min: 2 }).withMessage('El modelo debe tener al menos 2 caracteres');

const procesadorValidator = body('procesador')
  .trim()
  .notEmpty().withMessage('El procesador es obligatorio');

const ramValidator = body('ram_gb')
  .isInt({ min: 1 }).withMessage('La RAM debe ser un entero mayor que 0')
  .toInt();

const almacenamientoValidator = body('almacenamiento_gb')
  .isInt({ min: 1 }).withMessage('El almacenamiento debe ser un entero mayor que 0')
  .toInt();

const precioValidator = body('precio')
  .isFloat({ min: 0.01 }).withMessage('El precio debe ser un número mayor que 0')
  .toFloat();

const stockValidator = body('stock')
  .isInt({ min: 0 }).withMessage('El stock debe ser un entero mayor o igual a 0')
  .toInt();

const disponibleValidator = body('disponible')
  .custom((value) => value === true || value === false || value === 'true' || value === 'false')
  .withMessage('disponible debe ser booleano');

const computadoraValidator = [
  codigoValidator,
  marcaValidator,
  modeloValidator,
  procesadorValidator,
  ramValidator,
  almacenamientoValidator,
  precioValidator,
  stockValidator,
  disponibleValidator,
];

const searchValidator = [
  query('marca')
    .optional()
    .trim()
    .isLength({ min: 2 }).withMessage('La marca debe tener al menos 2 caracteres'),
  query('disponible')
    .optional()
    .custom((value) => value === 'true' || value === 'false')
    .withMessage('disponible debe ser true o false'),
  query('precioMin')
    .optional()
    .isFloat({ min: 0 }).withMessage('precioMin debe ser un número mayor o igual a 0')
    .toFloat(),
  query('precioMax')
    .optional()
    .isFloat({ min: 0 }).withMessage('precioMax debe ser un número mayor o igual a 0')
    .toFloat(),
];

module.exports = {
  idParamValidator,
  computadoraValidator,
  searchValidator,
};
