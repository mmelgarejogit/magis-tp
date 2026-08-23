const { ruleEngine } = require('../services/ruleEngine');
const chat = require('../repositories/chatRepository');
const { AppError } = require('../utils/AppError');

const sendMessage = async (req, res) => {
  const { mensaje } = req.body;

  if (typeof mensaje !== 'string' || mensaje.trim() === '') {
    throw new AppError('El mensaje no puede estar vacío', 400);
  }

  const respuesta = ruleEngine.responder(mensaje);
  await chat.guardarMensaje(req.userId, mensaje, respuesta);

  res.json({ userMessage: mensaje, aiResponse: respuesta, timestamp: new Date() });
};

const getChatHistory = async (req, res) => {
  const limite = Math.min(Number(req.query.limit) || 20, 100);
  res.json({ historial: await chat.obtenerHistorial(req.userId, limite) });
};

module.exports = { sendMessage, getChatHistory };
