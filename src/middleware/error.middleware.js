function notFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    message: 'Ruta no encontrada',
    errors: [],
  });
}

function errorHandler(error, req, res, next) {
  console.error('Error global:', error);

  if (error && error.message === 'Origen no permitido por CORS') {
    return res.status(400).json({
      success: false,
      message: 'Origen no permitido por CORS',
      errors: [],
    });
  }

  if (error && error.code === '23505') {
    return res.status(409).json({
      success: false,
      message: 'Ya existe un registro con esos datos únicos',
      errors: [],
    });
  }

  if (error && error.code && error.code.startsWith('23')) {
    return res.status(400).json({
      success: false,
      message: 'Error de validación en base de datos',
      errors: [],
    });
  }

  if (error && error.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Token inválido',
      errors: [],
    });
  }

  if (error && error.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Token vencido',
      errors: [],
    });
  }

  const statusCode = error && error.statusCode ? error.statusCode : 500;
  const message = statusCode === 500 ? 'Error interno del servidor' : error.message || 'Error';

  return res.status(statusCode).json({
    success: false,
    message,
    errors: [],
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
