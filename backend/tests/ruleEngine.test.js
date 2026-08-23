const test = require('node:test');
const assert = require('node:assert');
const { buscarRespuesta, RESPUESTA_POR_DEFECTO } = require('../src/services/ruleEngine');
const { REGLAS_INICIALES } = require('../src/db/seed');

test('reconoce un saludo simple', () => {
  assert.match(buscarRespuesta('hola', REGLAS_INICIALES), /Bienvenido a Magdy/);
});

test('reconoce la palabra clave dentro de una frase', () => {
  assert.match(
    buscarRespuesta('Cuanto saldo tengo?', REGLAS_INICIALES),
    /panel principal/
  );
});

// Caso extraído de docs/muestras-conversacion.csv: antes caía en la respuesta
// por defecto porque la regla solo tenía "pagar".
test('reconoce "pago" además de "pagar"', () => {
  assert.match(
    buscarRespuesta('quiero realizar un pago', REGLAS_INICIALES),
    /desde tu panel de usuario/
  );
});

test('reconoce "transacción" con y sin acento', () => {
  const conAcento = buscarRespuesta('como realizo una transacción?', REGLAS_INICIALES);
  const sinAcento = buscarRespuesta('como realizo una transaccion?', REGLAS_INICIALES);
  assert.equal(conAcento, sinAcento);
  assert.notEqual(conAcento, RESPUESTA_POR_DEFECTO);
});

test('es indiferente a mayúsculas', () => {
  assert.equal(
    buscarRespuesta('GRACIAS', REGLAS_INICIALES),
    buscarRespuesta('gracias', REGLAS_INICIALES)
  );
});

test('gana la coincidencia más específica, no la primera cargada', () => {
  const reglas = [
    { categoria: 'a', palabrasClave: ['saldo'], respuesta: 'generica' },
    { categoria: 'b', palabrasClave: ['saldo disponible'], respuesta: 'especifica' }
  ];
  assert.equal(buscarRespuesta('mi saldo disponible', reglas), 'especifica');
});

test('devuelve la respuesta por defecto si nada coincide', () => {
  assert.equal(buscarRespuesta('xyzzy', REGLAS_INICIALES), RESPUESTA_POR_DEFECTO);
});

test('tolera mensajes vacíos o no textuales', () => {
  assert.equal(buscarRespuesta('', REGLAS_INICIALES), RESPUESTA_POR_DEFECTO);
  assert.equal(buscarRespuesta('   ', REGLAS_INICIALES), RESPUESTA_POR_DEFECTO);
  assert.equal(buscarRespuesta(null, REGLAS_INICIALES), RESPUESTA_POR_DEFECTO);
});
