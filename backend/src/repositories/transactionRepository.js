const { getPool, sql } = require('../config/database');
const { MONTO } = require('./userRepository');

// Recibe la transacción SQL abierta para que el movimiento de saldo y su
// registro en el historial se confirmen o se deshagan juntos.
const registrar = async (tx, { usuarioId, tipo, monto, magysGanados, descripcion }) => {
  await new sql.Request(tx)
    .input('usuarioId', sql.Int, usuarioId)
    .input('tipo', sql.NVarChar(50), tipo)
    .input('monto', MONTO, monto)
    .input('magysGanados', sql.Int, magysGanados)
    .input('descripcion', sql.NVarChar(255), descripcion || '')
    .query(`
      INSERT INTO Transactions (usuarioId, tipo, monto, magysGanados, descripcion)
      VALUES (@usuarioId, @tipo, @monto, @magysGanados, @descripcion)
    `);
};

const listarPorUsuario = async (usuarioId, limite = 50) => {
  const r = await getPool().request()
    .input('usuarioId', sql.Int, usuarioId)
    .input('limite', sql.Int, limite)
    .query(`
      SELECT TOP (@limite) id, tipo, monto, magysGanados, descripcion, fechaTransaccion
      FROM Transactions
      WHERE usuarioId = @usuarioId
      ORDER BY fechaTransaccion DESC
    `);
  return r.recordset;
};

module.exports = { registrar, listarPorUsuario };
