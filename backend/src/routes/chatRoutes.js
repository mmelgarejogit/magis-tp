const express = require('express');
const { crearAuthMiddleware } = require('../middleware/auth');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendMessage, getChatHistory } = require('../controllers/chatController');

module.exports = (config) => {
  const router = express.Router();
  router.use(crearAuthMiddleware(config));

  router.post('/mensaje', asyncHandler(sendMessage));
  router.get('/historial', asyncHandler(getChatHistory));

  return router;
};
