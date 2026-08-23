const test = require('node:test');
const assert = require('node:assert');
const { calcularMagys, validarMonto } = require('../src/services/walletService');
const { AppError } = require('../src/utils/AppError');

test('otorga 1 Magy cada 10 unidades gastadas', () => {
  assert.equal(calcularMagys(10), 1);
  assert.equal(calcularMagys(99), 9);
  assert.equal(calcularMagys(100), 10);
});

test('no otorga Magys por debajo del umbral', () => {
  assert.equal(calcularMagys(0), 0);
  assert.equal(calcularMagys(9.99), 0);
});

test('acepta montos con centavos y los redondea a dos decimales', () => {
  assert.equal(validarMonto('150.75'), 150.75);
  assert.equal(validarMonto(10.005), 10.01);
});

test('rechaza montos no positivos o no numéricos', () => {
  for (const invalido of [0, -5, 'abc', null, undefined, NaN, Infinity]) {
    assert.throws(() => validarMonto(invalido), AppError,
      `deberia rechazar: ${String(invalido)}`);
  }
});
