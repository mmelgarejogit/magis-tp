const { getPool, sql } = require('../config/database');

class AIEngine {
  constructor() {
    this.pool = null;
    this.keywords = [];
  }

  async init() {
    this.pool = getPool();
    await this.loadKeywords();
  }

  async loadKeywords() {
    try {
      const result = await this.pool.request().query(`
        SELECT id, palabrasClave, respuesta, categoria FROM AIKeywords
      `);

      this.keywords = result.recordset.map(row => ({
        id: row.id,
        keywords: JSON.parse(row.palabrasClave),
        response: row.respuesta,
        category: row.categoria
      }));

    } catch (error) {
      console.error('Error cargando palabras clave de IA:', error);
    }
  }

  findResponse(userMessage) {
    const messageLower = userMessage.toLowerCase().trim();

    // Buscar coincidencias exactas o parciales
    for (const keyword of this.keywords) {
      for (const kw of keyword.keywords) {
        if (messageLower.includes(kw.toLowerCase())) {
          return keyword.response;
        }
      }
    }

    // Respuesta por defecto
    return 'No entiendo muy bien tu pregunta. ¿Podrías reformularla? Puedo ayudarte con información sobre saldo, Magys, transacciones y más.';
  }

  async saveMessage(userId, userMessage, aiResponse) {
    try {
      await this.pool.request()
        .input('usuarioId', sql.Int, userId)
        .input('mensaje', sql.NVarChar, userMessage)
        .input('respuesta', sql.NVarChar, aiResponse)
        .query(`
          INSERT INTO ChatMessages (usuarioId, mensaje, respuesta)
          VALUES (@usuarioId, @mensaje, @respuesta)
        `);
    } catch (error) {
      console.error('Error guardando mensaje de chat:', error);
    }
  }

  async getConversationHistory(userId, limit = 20) {
    try {
      const result = await this.pool.request()
        .input('usuarioId', sql.Int, userId)
        .input('limit', sql.Int, limit)
        .query(`
          SELECT TOP (@limit) id, mensaje, respuesta, fechaMensaje
          FROM ChatMessages
          WHERE usuarioId = @usuarioId
          ORDER BY fechaMensaje DESC
        `);

      return result.recordset.reverse();
    } catch (error) {
      console.error('Error obteniendo historial de chat:', error);
      return [];
    }
  }
}

const aiEngine = new AIEngine();

module.exports = { aiEngine };
