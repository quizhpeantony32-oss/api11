const { body } = require('express-validator');

const nameValidator = body('nombre')
  .trim()
  .notEmpty().withMessage('El nombre es obligatorio')
  .isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres');

const emailValidator = body('email')
  .trim()
  .notEmpty().withMessage('El email es obligatorio')
  .isEmail().withMessage('El email no es válido')
  .normalizeEmail();

const passwordValidator = body('password')
  .notEmpty().withMessage('La contraseña es obligatoria')
  .isLength({ min: 8 }).withMessage('La contraseña debe tener al menos 8 caracteres')
  .matches(/[A-Za-z]/).withMessage('La contraseña debe contener al menos una letra')
  .matches(/[0-9]/).withMessage('La contraseña debe contener al menos un número');

const registerValidator = [nameValidator, emailValidator, passwordValidator];
const loginValidator = [emailValidator, passwordValidator];

module.exports = {
  registerValidator,
  loginValidator,
};
