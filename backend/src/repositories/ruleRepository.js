const { getPool } = require('../config/database');

// Las reglas viven en la base, no en el código: agregar una respuesta nueva
// es un INSERT, no un despliegue.
const listarReglas = async () => {
  const r = await getPool().request()
    .query('SELECT id, palabrasClave, respuesta, categoria FROM AIKeywords');

  return r.recordset.map((fila) => ({
    id: fila.id,
    palabrasClave: JSON.parse(fila.palabrasClave),
    respuesta: fila.respuesta,
    categoria: fila.categoria
  }));
};

module.exports = { listarReglas };
