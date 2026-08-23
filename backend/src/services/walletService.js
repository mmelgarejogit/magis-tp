const { getPool, sql } = require('../config/database');
const { MONTO } = require('../repositories/userRepository');
const transacciones = require('../repositories/transactionRepository');
const { AppError } = require('../utils/AppError');

// 1 Magy por cada 10 unidades gastadas. Función pura: se puede testear sin BD.
const calcularMagys = (monto) => Math.floor(monto / 10);

const validarMonto = (monto) => {
  const valor = Number(monto);
  if (!Number.isFinite(valor) || valor <= 0) {
    throw new AppError('El monto debe ser un número mayor a cero', 400);
  }
  return Math.round(valor * 100) / 100;
};

// Ejecuta fn dentro de una transacción SQL Server, con rollback ante cualquier
// error. Sin esto, mover el saldo y registrar el movimiento eran dos
// operaciones sueltas: si la segunda fallaba, el dinero desaparecía del saldo
// sin dejar rastro en el historial.
const enTransaccion = async (fn) => {
  const tx = new sql.Transaction(getPool());
  await tx.begin();
  try {
    const resultado = await fn(tx);
    await tx.commit();
    return resultado;
  } catch (error) {
    await tx.rollback();
    throw error;
  }
};

// El UPDATE resta sobre el valor de la fila (saldo = saldo - @monto) y lleva la
// condición de saldo suficiente en el propio WHERE. La versión anterior leía el
// saldo, restaba en JavaScript y escribía el resultado: dos peticiones
// simultáneas leían el mismo saldo inicial y la segunda pisaba a la primera,
// permitiendo gastar dos veces el mismo dinero.
const debitar = async (usuarioId, { tipo, monto, descripcion }) => {
  const importe = validarMonto(monto);
  const magysGanados = calcularMagys(importe);

  return enTransaccion(async (tx) => {
    const r = await new sql.Request(tx)
      .input('id', sql.Int, usuarioId)
      .input('monto', MONTO, importe)
      .input('magys', sql.Int, magysGanados)
      .query(`
        UPDATE Users
        SET saldo = saldo - @monto, magys = magys + @magys
        OUTPUT INSERTED.saldo, INSERTED.magys
        WHERE id = @id AND saldo >= @monto
      `);

    if (r.recordset.length === 0) {
      const existe = await new sql.Request(tx)
        .input('id', sql.Int, usuarioId)
        .query('SELECT 1 AS existe FROM Users WHERE id = @id');

      throw existe.recordset.length === 0
        ? new AppError('Usuario no encontrado', 404)
        : new AppError('Saldo insuficiente', 400);
    }

    await transacciones.registrar(tx, {
      usuarioId, tipo: tipo || 'pago', monto: importe, magysGanados, descripcion
    });

    const { saldo, magys } = r.recordset[0];
    return { saldo, magys, magysGanados };
  });
};

const acreditar = async (usuarioId, { monto, descripcion }) => {
  const importe = validarMonto(monto);

  return enTransaccion(async (tx) => {
    const r = await new sql.Request(tx)
      .input('id', sql.Int, usuarioId)
      .input('monto', MONTO, importe)
      .query(`
        UPDATE Users
        SET saldo = saldo + @monto
        OUTPUT INSERTED.saldo, INSERTED.magys
        WHERE id = @id
      `);

    if (r.recordset.length === 0) {
      throw new AppError('Usuario no encontrado', 404);
    }

    await transacciones.registrar(tx, {
      usuarioId,
      tipo: 'ingreso',
      monto: importe,
      magysGanados: 0,
      descripcion: descripcion || 'Ingreso de saldo'
    });

    const { saldo, magys } = r.recordset[0];
    return { saldo, magys };
  });
};

module.exports = { debitar, acreditar, calcularMagys, validarMonto };
