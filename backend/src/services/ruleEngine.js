const { listarReglas } = require('../repositories/ruleRepository');

const RESPUESTA_POR_DEFECTO =
  'No entiendo muy bien tu pregunta. ¿Podrías reformularla? ' +
  'Puedo ayudarte con información sobre saldo, Magys, transacciones y más.';

// Motor de respuestas basado en reglas: busca palabras clave dentro del mensaje
// y devuelve la respuesta asociada. No es un modelo de lenguaje, y es
// deliberado: el dominio es cerrado y acotado, las respuestas deben ser
// idénticas siempre, y no se paga latencia ni costo por consulta externa.
//
// buscarRespuesta es pura y recibe las reglas por parámetro, así se testea sin
// levantar la base.
const buscarRespuesta = (mensaje, reglas) => {
  if (typeof mensaje !== 'string' || mensaje.trim() === '') {
    return RESPUESTA_POR_DEFECTO;
  }

  const texto = mensaje.toLowerCase().trim();

  // Gana la coincidencia más larga: si el mensaje contiene "saldo" y
  // "cuánto tengo", responde la regla más específica, no la primera cargada.
  let mejor = null;
  let largoMejor = 0;

  for (const regla of reglas) {
    for (const clave of regla.palabrasClave) {
      const c = clave.toLowerCase();
      if (texto.includes(c) && c.length > largoMejor) {
        mejor = regla;
        largoMejor = c.length;
      }
    }
  }

  return mejor ? mejor.respuesta : RESPUESTA_POR_DEFECTO;
};

class RuleEngine {
  constructor() {
    this.reglas = [];
  }

  async cargar() {
    this.reglas = await listarReglas();
    return this.reglas.length;
  }

  responder(mensaje) {
    return buscarRespuesta(mensaje, this.reglas);
  }
}

module.exports = {
  ruleEngine: new RuleEngine(),
  RuleEngine,
  buscarRespuesta,
  RESPUESTA_POR_DEFECTO
};
