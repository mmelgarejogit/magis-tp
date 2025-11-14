const { getPool, sql } = require('../config/database');

// Obtener datos del usuario
const getUserData = async (req, res) => {
  try {
    const pool = getPool();
    const userId = req.userId;

    const result = await pool.request()
      .input('id', sql.Int, userId)
      .query('SELECT id, nombre, email, saldo, magys, fechaCreacion FROM Users WHERE id = @id');

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({ user: result.recordset[0] });

  } catch (error) {
    console.error('Error al obtener datos del usuario:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// Realizar transacción
const performTransaction = async (req, res) => {
  try {
    const pool = getPool();
    const userId = req.userId;
    const { tipo, monto, descripcion } = req.body;

    // Validar entrada
    if (!tipo || !monto || monto <= 0) {
      return res.status(400).json({ error: 'Datos de transacción inválidos' });
    }

    // Obtener usuario actual
    const userResult = await pool.request()
      .input('id', sql.Int, userId)
      .query('SELECT saldo, magys FROM Users WHERE id = @id');

    const user = userResult.recordset[0];

    // Validar saldo
    if (user.saldo < monto) {
      return res.status(400).json({ error: 'Saldo insuficiente' });
    }

    // Calcular Magys ganados (1 Magys por cada 10 unidades de saldo gastado)
    const magysGanados = Math.floor(monto / 10);

    // Actualizar saldo y magys del usuario
    await pool.request()
      .input('id', sql.Int, userId)
      .input('nuevoSaldo', sql.Decimal, user.saldo - monto)
      .input('nuevosMagys', sql.Int, user.magys + magysGanados)
      .query(`
        UPDATE Users
        SET saldo = @nuevoSaldo, magys = @nuevosMagys
        WHERE id = @id
      `);

    // Registrar transacción
    await pool.request()
      .input('usuarioId', sql.Int, userId)
      .input('tipo', sql.NVarChar, tipo)
      .input('monto', sql.Decimal, monto)
      .input('magysGanados', sql.Int, magysGanados)
      .input('descripcion', sql.NVarChar, descripcion || '')
      .query(`
        INSERT INTO Transactions (usuarioId, tipo, monto, magysGanados, descripcion)
        VALUES (@usuarioId, @tipo, @monto, @magysGanados, @descripcion)
      `);

    res.json({
      mensaje: 'Transacción realizada exitosamente',
      nuevoSaldo: user.saldo - monto,
      nuevosMagys: user.magys + magysGanados,
      magysGanados
    });

  } catch (error) {
    console.error('Error al realizar transacción:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// Obtener historial de transacciones
const getTransactionHistory = async (req, res) => {
  try {
    const pool = getPool();
    const userId = req.userId;

    const result = await pool.request()
      .input('usuarioId', sql.Int, userId)
      .query(`
        SELECT id, tipo, monto, magysGanados, descripcion, fechaTransaccion
        FROM Transactions
        WHERE usuarioId = @usuarioId
        ORDER BY fechaTransaccion DESC
      `);

    res.json({ transacciones: result.recordset });

  } catch (error) {
    console.error('Error al obtener historial:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// Sumar saldo (simular ingreso)
const addBalance = async (req, res) => {
  try {
    const pool = getPool();
    const userId = req.userId;
    const { monto, descripcion } = req.body;

    if (!monto || monto <= 0) {
      return res.status(400).json({ error: 'Monto inválido' });
    }

    // Obtener saldo actual
    const userResult = await pool.request()
      .input('id', sql.Int, userId)
      .query('SELECT saldo FROM Users WHERE id = @id');

    const nuevoSaldo = userResult.recordset[0].saldo + monto;

    // Actualizar saldo
    await pool.request()
      .input('id', sql.Int, userId)
      .input('nuevoSaldo', sql.Decimal, nuevoSaldo)
      .query('UPDATE Users SET saldo = @nuevoSaldo WHERE id = @id');

    // Registrar transacción
    await pool.request()
      .input('usuarioId', sql.Int, userId)
      .input('tipo', sql.NVarChar, 'ingreso')
      .input('monto', sql.Decimal, monto)
      .input('descripcion', sql.NVarChar, descripcion || 'Ingreso de saldo')
      .query(`
        INSERT INTO Transactions (usuarioId, tipo, monto, descripcion)
        VALUES (@usuarioId, @tipo, @monto, @descripcion)
      `);

    res.json({
      mensaje: 'Saldo agregado exitosamente',
      nuevoSaldo
    });

  } catch (error) {
    console.error('Error al agregar saldo:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = {
  getUserData,
  performTransaction,
  getTransactionHistory,
  addBalance
};
