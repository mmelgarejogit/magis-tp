const jwt = require('jsonwebtoken');
const { AppError } = require('../utils/AppError');

// Fábrica en vez de módulo suelto: recibe la config validada en el arranque, en
// lugar de leer process.env en cada petición.
const crearAuthMiddleware = (config) => (req, res, next) => {
  const cabecera = req.headers.authorization || '';
  const [esquema, token] = cabecera.split(' ');

  if (esquema !== 'Bearer' || !token) {
    return next(new AppError('Token no proporcionado', 401));
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret);
    req.userId = payload.userId;
    req.userEmail = payload.email;
    next();
  } catch (error) {
    const expirado = error.name === 'TokenExpiredError';
    next(new AppError(expirado ? 'Token expirado' : 'Token inválido', 401));
  }
};

module.exports = { crearAuthMiddleware };
