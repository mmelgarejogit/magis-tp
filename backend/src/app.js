const express = require('express');
const cors = require('cors');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Devuelve la app sin escucharla. Separar esto de server.js permite montarla
// en un test o detrás de otro proceso sin abrir un puerto.
const crearApp = (config) => {
  const app = express();

  app.use(cors({ origin: config.origenesPermitidos, credentials: true }));
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', entorno: config.entorno });
  });

  app.use('/api/auth', require('./routes/authRoutes')(config));
  app.use('/api/user', require('./routes/userRoutes')(config));
  app.use('/api/chat', require('./routes/chatRoutes')(config));

  app.use(notFound);
  app.use(errorHandler);

  return app;
};

module.exports = { crearApp };
