// Error con código HTTP. Permite que los controllers lancen en vez de armar
// la respuesta a mano, y que el manejador central decida el status.
class AppError extends Error {
  constructor(mensaje, status = 500) {
    super(mensaje);
    this.name = 'AppError';
    this.status = status;
    this.esOperacional = true;
  }
}

module.exports = { AppError };
