const { AppError } = require('../utils/AppError');

const notFound = (req, res) => {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
};

// Único lugar del backend que arma una respuesta de error. Los errores
// inesperados nunca exponen el mensaje interno al cliente.
const errorHandler = (err, req, res, _next) => {
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: err.message });
  }

  console.error(`[${req.method} ${req.originalUrl}]`, err);
  res.status(500).json({ error: 'Error interno del servidor' });
};

module.exports = { notFound, errorHandler };
