const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { connectDB } = require('./config/database');
const { initDatabase } = require('./config/initDB');
const { aiEngine } = require('./ai/aiEngine');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const chatRoutes = require('./routes/chatRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/chat', chatRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', mensaje: 'Backend funcionando correctamente' });
});

// Iniciar servidor
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Conectar a la BD
    await connectDB();

    // Inicializar BD
    await initDatabase();

    // Inicializar IA
    await aiEngine.init();

    app.listen(PORT, () => {
      console.log(`\n✓ Servidor ejecutándose en puerto ${PORT}`);
      console.log(`✓ Acceso: http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('Error al iniciar servidor:', error);
    process.exit(1);
  }
};

startServer();
