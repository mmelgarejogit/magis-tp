const express = require('express');
const { body } = require('express-validator');
const { crearAuthMiddleware } = require('../middleware/auth');
const { asyncHandler } = require('../utils/asyncHandler');
const {
  getUserData,
  performTransaction,
  getTransactionHistory,
  addBalance
} = require('../controllers/userController');

module.exports = (config) => {
  const router = express.Router();
  router.use(crearAuthMiddleware(config));

  const validarMonto = [
    body('monto').isFloat({ gt: 0 }).withMessage('El monto debe ser mayor a cero')
  ];

  router.get('/datos', asyncHandler(getUserData));
  router.get('/transacciones', asyncHandler(getTransactionHistory));
  router.post('/transaccion', validarMonto, asyncHandler(performTransaction));
  router.post('/agregar-saldo', validarMonto, asyncHandler(addBalance));

  return router;
};
