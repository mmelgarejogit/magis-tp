const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { sendMessage, getChatHistory } = require('../controllers/chatController');

const router = express.Router();

// Todas las rutas requieren autenticación
router.use(authMiddleware);

router.post('/mensaje', sendMessage);
router.get('/historial', getChatHistory);

module.exports = router;
