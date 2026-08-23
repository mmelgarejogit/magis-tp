require('dotenv').config();

const { cargarConfig } = require('./config/env');
const { connectDB, closeDB } = require('./config/database');
const { crearEsquema } = require('./db/schema');
const { ruleEngine } = require('./services/ruleEngine');
const { crearApp } = require('./app');

const iniciar = async () => {
  const config = cargarConfig();

  await connectDB(config.db);
  console.log('✓ Conectado a SQL Server');

  await crearEsquema();
  const reglas = await ruleEngine.cargar();
  console.log(`✓ Motor de reglas cargado (${reglas} reglas)`);

  const servidor = crearApp(config).listen(config.puerto, () => {
    console.log(`✓ Servidor escuchando en http://localhost:${config.puerto}`);
  });

  // Cierra el pool antes de salir para no dejar conexiones colgadas en la BD.
  const apagar = async (senal) => {
    console.log(`\n${senal} recibido, cerrando...`);
    servidor.close();
    await closeDB();
    process.exit(0);
  };

  process.on('SIGTERM', () => apagar('SIGTERM'));
  process.on('SIGINT', () => apagar('SIGINT'));
};

iniciar().catch((error) => {
  console.error('No se pudo iniciar el servidor:', error.message);
  process.exit(1);
});
