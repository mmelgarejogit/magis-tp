const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const usuarios = require('../repositories/userRepository');
const { AppError } = require('../utils/AppError');

const RONDAS_BCRYPT = 12;

const validar = (req) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    const err = new AppError('Datos inválidos', 400);
    err.detalles = errores.array();
    throw err;
  }
};

const firmarToken = (usuario, config) =>
  jwt.sign(
    { userId: usuario.id, email: usuario.email },
    config.jwtSecret,
    { expiresIn: config.jwtExpiracion }
  );

const register = (config) => async (req, res) => {
  validar(req);
  const { nombre, email, password } = req.body;

  if (await usuarios.existeEmail(email)) {
    throw new AppError('El correo ya está registrado', 409);
  }

  const passwordHash = await bcrypt.hash(password, RONDAS_BCRYPT);
  const usuario = await usuarios.crear({ nombre, email, passwordHash });

  res.status(201).json({
    mensaje: 'Usuario registrado exitosamente',
    token: firmarToken(usuario, config),
    user: { id: usuario.id, nombre: usuario.nombre, email: usuario.email }
  });
};

const login = (config) => async (req, res) => {
  validar(req);
  const { email, password } = req.body;

  const usuario = await usuarios.buscarPorEmail(email);

  // Mismo mensaje y mismo status para usuario inexistente y contraseña
  // incorrecta: distinguirlos permite enumerar qué correos están registrados.
  const credencialesInvalidas = new AppError('Correo o contraseña inválidos', 401);
  if (!usuario) throw credencialesInvalidas;
  if (!(await bcrypt.compare(password, usuario.password))) throw credencialesInvalidas;

  res.json({
    mensaje: 'Inicio de sesión exitoso',
    token: firmarToken(usuario, config),
    user: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      saldo: usuario.saldo,
      magys: usuario.magys
    }
  });
};

module.exports = { register, login };
