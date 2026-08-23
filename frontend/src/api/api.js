import axios from 'axios'

// Configurable por entorno: en Docker y en producción el backend no vive en
// localhost. Antes esta constante estaba fija y VITE_API_URL se ignoraba.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor para agregar token a cada solicitud
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default apiClient
