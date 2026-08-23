const sql = require('mssql');

let pool = null;

const construirConfig = (db) => ({
  server: db.server,
  database: db.database,
  user: db.user,
  password: db.password,
  authentication: { type: 'default' },
  pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
  options: {
    encrypt: false,
    trustServerCertificate: true,
    enableKeepAlive: true,
    connectTimeout: 30000
  }
});

// Devuelve el pool en vez de matar el proceso: quien arranca decide qué hacer
// con el error. Así la capa de datos se puede usar desde un test o un script.
const connectDB = async (db) => {
  pool = new sql.ConnectionPool(construirConfig(db));
  await pool.connect();
  return pool;
};

const getPool = () => {
  if (!pool) {
    throw new Error('Pool no inicializado. Llamá a connectDB primero.');
  }
  return pool;
};

const closeDB = async () => {
  if (pool) {
    await pool.close();
    pool = null;
  }
};

module.exports = { connectDB, getPool, closeDB, sql };
