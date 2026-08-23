const usuarios = require('../repositories/userRepository');
const transacciones = require('../repositories/transactionRepository');
const billetera = require('../services/walletService');
const { AppError } = require('../utils/AppError');

const getUserData = async (req, res) => {
  const usuario = await usuarios.buscarPorId(req.userId);
  if (!usuario) throw new AppError('Usuario no encontrado', 404);
  res.json({ user: usuario });
};

const performTransaction = async (req, res) => {
  const { tipo, monto, descripcion } = req.body;
  const resultado = await billetera.debitar(req.userId, { tipo, monto, descripcion });

  res.json({
    mensaje: 'Transacción realizada exitosamente',
    nuevoSaldo: resultado.saldo,
    nuevosMagys: resultado.magys,
    magysGanados: resultado.magysGanados
  });
};

const addBalance = async (req, res) => {
  const { monto, descripcion } = req.body;
  const resultado = await billetera.acreditar(req.userId, { monto, descripcion });

  res.json({ mensaje: 'Saldo agregado exitosamente', nuevoSaldo: resultado.saldo });
};

const getTransactionHistory = async (req, res) => {
  const limite = Math.min(Number(req.query.limit) || 50, 200);
  res.json({ transacciones: await transacciones.listarPorUsuario(req.userId, limite) });
};

module.exports = { getUserData, performTransaction, addBalance, getTransactionHistory };
