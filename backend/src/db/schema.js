const { getPool, sql } = require('../config/database');
const { REGLAS_INICIALES } = require('./seed');

const TABLAS = [
  `IF OBJECT_ID(N'[dbo].[Users]', N'U') IS NULL
   CREATE TABLE Users (
     id INT PRIMARY KEY IDENTITY(1,1),
     nombre NVARCHAR(100) NOT NULL,
     email NVARCHAR(150) NOT NULL UNIQUE,
     password NVARCHAR(255) NOT NULL,
     saldo DECIMAL(18, 2) NOT NULL DEFAULT 0,
     magys INT NOT NULL DEFAULT 0,
     fechaCreacion DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
     CONSTRAINT CK_Users_saldo_no_negativo CHECK (saldo >= 0)
   )`,

  `IF OBJECT_ID(N'[dbo].[Transactions]', N'U') IS NULL
   CREATE TABLE Transactions (
     id INT PRIMARY KEY IDENTITY(1,1),
     usuarioId INT NOT NULL,
     tipo NVARCHAR(50) NOT NULL,
     monto DECIMAL(18, 2) NOT NULL,
     magysGanados INT NOT NULL DEFAULT 0,
     descripcion NVARCHAR(255),
     fechaTransaccion DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
     CONSTRAINT FK_Transactions_Users FOREIGN KEY (usuarioId) REFERENCES Users(id)
   )`,

  `IF OBJECT_ID(N'[dbo].[ChatMessages]', N'U') IS NULL
   CREATE TABLE ChatMessages (
     id INT PRIMARY KEY IDENTITY(1,1),
     usuarioId INT NOT NULL,
     mensaje NVARCHAR(MAX) NOT NULL,
     respuesta NVARCHAR(MAX),
     fechaMensaje DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
     CONSTRAINT FK_ChatMessages_Users FOREIGN KEY (usuarioId) REFERENCES Users(id)
   )`,

  `IF OBJECT_ID(N'[dbo].[AIKeywords]', N'U') IS NULL
   CREATE TABLE AIKeywords (
     id INT PRIMARY KEY IDENTITY(1,1),
     palabrasClave NVARCHAR(MAX) NOT NULL,
     respuesta NVARCHAR(MAX) NOT NULL,
     categoria NVARCHAR(100) NOT NULL UNIQUE
   )`,

  // El historial se consulta siempre por usuario y ordenado por fecha.
  `IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_Transactions_usuario_fecha')
   CREATE INDEX IX_Transactions_usuario_fecha
     ON Transactions (usuarioId, fechaTransaccion DESC)`,

  `IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_ChatMessages_usuario_fecha')
   CREATE INDEX IX_ChatMessages_usuario_fecha
     ON ChatMessages (usuarioId, fechaMensaje DESC)`
];

const sembrarReglas = async () => {
  for (const regla of REGLAS_INICIALES) {
    // MERGE en vez de SELECT + INSERT: una sola ida a la base y sin condición
    // de carrera si arrancan dos instancias a la vez.
    await getPool().request()
      .input('categoria', sql.NVarChar(100), regla.categoria)
      .input('palabrasClave', sql.NVarChar(sql.MAX), JSON.stringify(regla.palabrasClave))
      .input('respuesta', sql.NVarChar(sql.MAX), regla.respuesta)
      .query(`
        MERGE AIKeywords AS destino
        USING (SELECT @categoria AS categoria) AS origen
          ON destino.categoria = origen.categoria
        WHEN NOT MATCHED THEN
          INSERT (palabrasClave, respuesta, categoria)
          VALUES (@palabrasClave, @respuesta, @categoria);
      `);
  }
};

// Si el esquema no se puede crear, la aplicación no puede funcionar: el error
// se propaga en vez de quedar en un console.error como antes.
const crearEsquema = async () => {
  for (const ddl of TABLAS) {
    await getPool().request().query(ddl);
  }
  await sembrarReglas();
  console.log('✓ Esquema verificado');
};

module.exports = { crearEsquema };
