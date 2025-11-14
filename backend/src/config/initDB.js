const { sql, getPool } = require('./database');

const initDatabase = async () => {
  try {
    const pool = getPool();

    // Crear tabla de usuarios
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Users]') AND type in (N'U'))
      BEGIN
        CREATE TABLE Users (
          id INT PRIMARY KEY IDENTITY(1,1),
          nombre NVARCHAR(100) NOT NULL,
          email NVARCHAR(150) UNIQUE NOT NULL,
          password NVARCHAR(255) NOT NULL,
          saldo DECIMAL(10, 2) DEFAULT 0,
          magys INT DEFAULT 0,
          fechaCreacion DATETIME DEFAULT GETDATE()
        );
      END
    `);

    // Crear tabla de transacciones
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Transactions]') AND type in (N'U'))
      BEGIN
        CREATE TABLE Transactions (
          id INT PRIMARY KEY IDENTITY(1,1),
          usuarioId INT NOT NULL,
          tipo NVARCHAR(50), -- 'pago', 'compra', 'ingreso'
          monto DECIMAL(10, 2) NOT NULL,
          magysGanados INT DEFAULT 0,
          descripcion NVARCHAR(255),
          fechaTransaccion DATETIME DEFAULT GETDATE(),
          FOREIGN KEY (usuarioId) REFERENCES Users(id)
        );
      END
    `);

    // Crear tabla de mensajes del chat
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[ChatMessages]') AND type in (N'U'))
      BEGIN
        CREATE TABLE ChatMessages (
          id INT PRIMARY KEY IDENTITY(1,1),
          usuarioId INT NOT NULL,
          mensaje NVARCHAR(MAX) NOT NULL,
          respuesta NVARCHAR(MAX),
          fechaMensaje DATETIME DEFAULT GETDATE(),
          FOREIGN KEY (usuarioId) REFERENCES Users(id)
        );
      END
    `);

    // Crear tabla de palabras clave IA
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[AIKeywords]') AND type in (N'U'))
      BEGIN
        CREATE TABLE AIKeywords (
          id INT PRIMARY KEY IDENTITY(1,1),
          palabrasClave NVARCHAR(MAX) NOT NULL, -- JSON array
          respuesta NVARCHAR(MAX) NOT NULL,
          categoria NVARCHAR(100)
        );
      END
    `);

    console.log('✓ Base de datos inicializada correctamente');

    // Insertar respuestas predefinidas de IA
    await insertDefaultAIResponses(pool);

  } catch (error) {
    console.error('Error al inicializar la BD:', error);
  }
};

const insertDefaultAIResponses = async (pool) => {
  const responses = [
    {
      keywords: ['hola', 'buenos días', 'buenas noches'],
      respuesta: '¡Hola! Bienvenido a Magdy. ¿Cómo puedo ayudarte hoy?',
      categoria: 'saludo'
    },
    {
      keywords: ['saldo', 'cuánto dinero', 'cuánto tengo', 'balance'],
      respuesta: 'Puedes ver tu saldo actual en el panel principal. Para consultar tus transacciones, dirígete a tu perfil.',
      categoria: 'saldo'
    },
    {
      keywords: ['magys', 'puntos', 'fidelidad', 'recompensas'],
      respuesta: 'Los Magys son nuestros puntos de fidelidad. Acumulas Magys con cada transacción. Cuanto más compres, más Magys ganas.',
      categoria: 'magys'
    },
    {
      keywords: ['transferencia', 'enviar dinero', 'pagar'],
      respuesta: 'Puedes realizar transacciones desde tu panel de usuario. Selecciona el tipo de transacción y el monto.',
      categoria: 'transaccion'
    },
    {
      keywords: ['ayuda', 'soporte', 'problema', 'error'],
      respuesta: 'Estoy aquí para ayudarte. ¿Cuál es tu problema específico? Puedo asistirte con saldos, Magys o transacciones.',
      categoria: 'soporte'
    },
    {
      keywords: ['gracias', 'thanks'],
      respuesta: '¡De nada! Siempre es un placer ayudarte. ¿Hay algo más que necesites?',
      categoria: 'agradecimiento'
    },
    {
      keywords: ['adiós', 'hasta luego', 'bye', 'chao'],
      respuesta: '¡Hasta luego! Que tengas un excelente día. 👋',
      categoria: 'despedida'
    }
  ];

  try {
    for (const resp of responses) {
      const existsQuery = `
        SELECT COUNT(*) as count FROM AIKeywords 
        WHERE categoria = @categoria
      `;

      const result = await pool.request()
        .input('categoria', sql.NVarChar, resp.categoria)
        .query(existsQuery);

      if (result.recordset[0].count === 0) {
        await pool.request()
          .input('keywords', sql.NVarChar, JSON.stringify(resp.keywords))
          .input('respuesta', sql.NVarChar, resp.respuesta)
          .input('categoria', sql.NVarChar, resp.categoria)
          .query(`
            INSERT INTO AIKeywords (palabrasClave, respuesta, categoria)
            VALUES (@keywords, @respuesta, @categoria)
          `);
      }
    }
    console.log('✓ Respuestas de IA inicializadas');
  } catch (error) {
    console.error('Error al insertar respuestas de IA:', error);
  }
};

module.exports = { initDatabase };
