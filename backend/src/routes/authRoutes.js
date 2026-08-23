const express = require('express');
const { body } = require('express-validator');
const { register, login } = require('../controllers/authController');
const { asyncHandler } = require('../utils/asyncHandler');

module.exports = (config) => {
  const router = express.Router();

  router.post('/register', [
    body('nombre').trim().notEmpty().withMessage('El nombre es requerido')
      .isLength({ max: 100 }).withMessage('El nombre es demasiado largo'),
    body('email').isEmail().withMessage('Email inválido').normalizeEmail(),
    body('password').isLength({ min: 8 })
      .withMessage('La contraseña debe tener al menos 8 caracteres')
  ], asyncHandler(register(config)));

  router.post('/login', [
    body('email').isEmail().withMessage('Email inválido').normalizeEmail(),
    body('password').notEmpty().withMessage('La contraseña es requerida')
  ], asyncHandler(login(config)));

  return router;
};
