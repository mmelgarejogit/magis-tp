// Express 4 no captura rechazos de promesas en handlers async: si un await
// falla, la petición queda colgada. Este wrapper los deriva a next().
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = { asyncHandler };
