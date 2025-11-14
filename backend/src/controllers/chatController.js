const { aiEngine } = require('../ai/aiEngine');

// Enviar mensaje al chat
const sendMessage = async (req, res) => {
  try {
    const userId = req.userId;
    const { mensaje } = req.body;

    if (!mensaje || mensaje.trim().length === 0) {
      return res.status(400).json({ error: 'El mensaje no puede estar vacío' });
    }

    // Obtener respuesta de la IA
    const respuestaIA = aiEngine.findResponse(mensaje);

    // Guardar mensaje en la BD
    await aiEngine.saveMessage(userId, mensaje, respuestaIA);

    res.json({
      userMessage: mensaje,
      aiResponse: respuestaIA,
      timestamp: new Date()
    });

  } catch (error) {
    console.error('Error en sendMessage:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// Obtener historial de chat
const getChatHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const limit = req.query.limit || 20;

    const history = await aiEngine.getConversationHistory(userId, parseInt(limit));

    res.json({ historial: history });

  } catch (error) {
    console.error('Error en getChatHistory:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = { sendMessage, getChatHistory };
