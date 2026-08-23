const { getPool, sql } = require('../config/database');

// DECIMAL(18,2) explícito. Sin precisión, mssql asume DECIMAL(18,0) y trunca
// los centavos silenciosamente: 150.75 se guarda como 150.
const MONTO = sql.Decimal(18, 2);

const buscarPorEmail = async (email) => {
  const r = await getPool().request()
    .input('email', sql.NVarChar(150), email)
    .query('SELECT id, nombre, email, password, saldo, magys FROM Users WHERE email = @email');
  return r.recordset[0] || null;
};

const buscarPorId = async (id) => {
  const r = await getPool().request()
    .input('id', sql.Int, id)
    .query('SELECT id, nombre, email, saldo, magys, fechaCreacion FROM Users WHERE id = @id');
  return r.recordset[0] || null;
};

const existeEmail = async (email) => {
  const r = await getPool().request()
    .input('email', sql.NVarChar(150), email)
    .query('SELECT 1 AS existe FROM Users WHERE email = @email');
  return r.recordset.length > 0;
};

const crear = async ({ nombre, email, passwordHash }) => {
  const r = await getPool().request()
    .input('nombre', sql.NVarChar(100), nombre)
    .input('email', sql.NVarChar(150), email)
    .input('password', sql.NVarChar(255), passwordHash)
    .query(`
      INSERT INTO Users (nombre, email, password, saldo, magys)
      OUTPUT INSERTED.id, INSERTED.nombre, INSERTED.email, INSERTED.saldo, INSERTED.magys
      VALUES (@nombre, @email, @password, 0, 0)
    `);
  return r.recordset[0];
};

module.exports = { buscarPorEmail, buscarPorId, existeEmail, crear, MONTO };
