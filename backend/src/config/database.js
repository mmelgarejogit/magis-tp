const sql = require('mssql');
require('dotenv').config();

const config = {
  server: process.env.MSSQL_SERVER,
  database: process.env.MSSQL_DATABASE,
  user: process.env.MSSQL_USER,
  password: process.env.MSSQL_PASSWORD,
  authentication: {
    type: process.env.MSSQL_USER === '.' ? 'ntlm' : 'default'
  },
  options: {
    encrypt: false,
    trustServerCertificate: true,
    enableKeepAlive: true,
    connectTimeout: 30000
  }
};

let pool = null;

const connectDB = async () => {
  try {
    pool = new sql.ConnectionPool(config);
    await pool.connect();
    console.log('✓ Conectado a SQL Server');
    return pool;
  } catch (error) {
    console.error('Error al conectar a la BD:', error);
    process.exit(1);
  }
};

const getPool = () => {
  if (!pool) {
    throw new Error('Pool no inicializado. Llama a connectDB primero.');
  }
  return pool;
};

module.exports = { connectDB, getPool, sql };
