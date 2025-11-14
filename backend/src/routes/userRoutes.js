const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const {
  getUserData,
  performTransaction,
  getTransactionHistory,
  addBalance
} = require('../controllers/userController');

const router = express.Router();

// Todas las rutas requieren autenticación
router.use(authMiddleware);

router.get('/datos', getUserData);
router.get('/transacciones', getTransactionHistory);
router.post('/transaccion', performTransaction);
router.post('/agregar-saldo', addBalance);

module.exports = router;
