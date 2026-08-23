// Reglas iniciales del motor de respuestas. Se insertan solo si la categoría
// no existe, así que editar una regla ya cargada se hace en la base.
//
// Las variantes de cada palabra clave salen de docs/muestras-conversacion.csv,
// un volcado real de la tabla ChatMessages durante las pruebas: ahí se ve que
// "quiero realizar un pago" caía en la respuesta por defecto porque la regla
// solo contemplaba "pagar", y que "cómo realizo una transacción" fallaba por
// el acento. Se agregaron las raíces que faltaban.
const REGLAS_INICIALES = [
  {
    categoria: 'saludo',
    palabrasClave: ['hola', 'buenos días', 'buenas tardes', 'buenas noches', 'buenas'],
    respuesta: '¡Hola! Bienvenido a Magdy. ¿Cómo puedo ayudarte hoy?'
  },
  {
    categoria: 'saldo',
    palabrasClave: ['saldo', 'cuánto dinero', 'cuanto dinero', 'cuánto tengo', 'cuanto tengo', 'balance'],
    respuesta: 'Puedes ver tu saldo actual en el panel principal. Para consultar tus transacciones, dirígete a tu perfil.'
  },
  {
    categoria: 'magys',
    palabrasClave: ['magys', 'magy', 'puntos', 'fidelidad', 'recompensas'],
    respuesta: 'Los Magys son nuestros puntos de fidelidad. Acumulas Magys con cada transacción. Cuanto más compres, más Magys ganas.'
  },
  {
    categoria: 'transaccion',
    palabrasClave: ['transacc', 'transferencia', 'transferir', 'enviar dinero', 'pagar', 'pago', 'pagos'],
    respuesta: 'Puedes realizar transacciones desde tu panel de usuario. Selecciona el tipo de transacción y el monto.'
  },
  {
    categoria: 'soporte',
    palabrasClave: ['ayuda', 'soporte', 'problema', 'error', 'no funciona'],
    respuesta: 'Estoy aquí para ayudarte. ¿Cuál es tu problema específico? Puedo asistirte con saldos, Magys o transacciones.'
  },
  {
    categoria: 'agradecimiento',
    palabrasClave: ['gracias', 'thanks'],
    respuesta: '¡De nada! Siempre es un placer ayudarte. ¿Hay algo más que necesites?'
  },
  {
    categoria: 'despedida',
    palabrasClave: ['adiós', 'adios', 'hasta luego', 'bye', 'chao'],
    respuesta: '¡Hasta luego! Que tengas un excelente día. 👋'
  }
];

module.exports = { REGLAS_INICIALES };
