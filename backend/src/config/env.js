// Valida la configuración al arrancar. Si falta algo, el proceso no levanta:
// es preferible fallar en el arranque que a la primera petición autenticada.
const requeridas = [
  'MSSQL_SERVER',
  'MSSQL_DATABASE',
  'MSSQL_USER',
  'MSSQL_PASSWORD',
  'JWT_SECRET'
];

const cargarConfig = () => {
  const faltantes = requeridas.filter((clave) => !process.env[clave]);

  if (faltantes.length > 0) {
    throw new Error(
      `Faltan variables de entorno obligatorias: ${faltantes.join(', ')}. ` +
      'Copiá backend/.env.example a backend/.env y completalas.'
    );
  }

  if (process.env.NODE_ENV === 'production' && process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET debe tener al menos 32 caracteres en producción.');
  }

  return {
    puerto: Number(process.env.PORT) || 5000,
    entorno: process.env.NODE_ENV || 'development',
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiracion: process.env.JWT_EXPIRES_IN || '7d',
    // Lista blanca de orígenes. Sin esto, cors() acepta cualquier dominio.
    origenesPermitidos: (process.env.CORS_ORIGINS || 'http://localhost:3000')
      .split(',')
      .map((o) => o.trim())
      .filter(Boolean),
    db: {
      server: process.env.MSSQL_SERVER,
      database: process.env.MSSQL_DATABASE,
      user: process.env.MSSQL_USER,
      password: process.env.MSSQL_PASSWORD
    }
  };
};

module.exports = { cargarConfig };
