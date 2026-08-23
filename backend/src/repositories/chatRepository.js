const { getPool, sql } = require('../config/database');

const guardarMensaje = async (usuarioId, mensaje, respuesta) => {
  await getPool().request()
    .input('usuarioId', sql.Int, usuarioId)
    .input('mensaje', sql.NVarChar(sql.MAX), mensaje)
    .input('respuesta', sql.NVarChar(sql.MAX), respuesta)
    .query(`
      INSERT INTO ChatMessages (usuarioId, mensaje, respuesta)
      VALUES (@usuarioId, @mensaje, @respuesta)
    `);
};

const obtenerHistorial = async (usuarioId, limite = 20) => {
  const r = await getPool().request()
    .input('usuarioId', sql.Int, usuarioId)
    .input('limite', sql.Int, limite)
    .query(`
      SELECT TOP (@limite) id, mensaje, respuesta, fechaMensaje
      FROM ChatMessages
      WHERE usuarioId = @usuarioId
      ORDER BY fechaMensaje DESC
    `);
  return r.recordset.reverse();
};

module.exports = { guardarMensaje, obtenerHistorial };
