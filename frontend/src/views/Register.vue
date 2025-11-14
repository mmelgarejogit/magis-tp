<template>
  <div class="container">
    <div class="register-box">
      <h1>Crear Cuenta</h1>
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label>Nombre Completo:</label>
          <input
            v-model="nombre"
            type="text"
            placeholder="Tu nombre"
            required
          />
        </div>
        <div class="form-group">
          <label>Correo Electrónico:</label>
          <input
            v-model="email"
            type="email"
            placeholder="tu@email.com"
            required
          />
        </div>
        <div class="form-group">
          <label>Contraseña:</label>
          <input
            v-model="password"
            type="password"
            placeholder="••••••••"
            required
          />
        </div>
        <div class="form-group">
          <label>Confirmar Contraseña:</label>
          <input
            v-model="passwordConfirm"
            type="password"
            placeholder="••••••••"
            required
          />
        </div>
        <button type="submit" :disabled="loading">
          {{ loading ? 'Registrando...' : 'Registrarse' }}
        </button>
        <p v-if="error" class="error-message">{{ error }}</p>
        <p v-if="success" class="success-message">{{ success }}</p>
      </form>
      <p class="link-text">
        ¿Ya tienes cuenta?
        <router-link to="/login">Inicia sesión aquí</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import apiClient from '../api/api'

export default {
  name: 'Register',
  setup() {
    const router = useRouter()
    const nombre = ref('')
    const email = ref('')
    const password = ref('')
    const passwordConfirm = ref('')
    const error = ref('')
    const success = ref('')
    const loading = ref(false)

    const handleRegister = async () => {
      error.value = ''
      success.value = ''

      if (password.value !== passwordConfirm.value) {
        error.value = 'Las contraseñas no coinciden'
        return
      }

      if (password.value.length < 6) {
        error.value = 'La contraseña debe tener al menos 6 caracteres'
        return
      }

      loading.value = true

      try {
        const response = await apiClient.post('/auth/register', {
          nombre: nombre.value,
          email: email.value,
          password: password.value
        })

        success.value = 'Registro exitoso. Redirigiendo...'
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))

        setTimeout(() => {
          router.push('/dashboard')
        }, 1500)
      } catch (err) {
        error.value = err.response?.data?.error || 'Error en el registro'
      } finally {
        loading.value = false
      }
    }

    return {
      nombre,
      email,
      password,
      passwordConfirm,
      error,
      success,
      loading,
      handleRegister
    }
  }
}
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.register-box {
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 400px;
}

.register-box h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #555;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
}

button {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.3s;
}

button:hover:not(:disabled) {
  transform: translateY(-2px);
}

button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.error-message {
  color: #e74c3c;
  font-size: 14px;
  margin-top: 10px;
  text-align: center;
}

.success-message {
  color: #27ae60;
  font-size: 14px;
  margin-top: 10px;
  text-align: center;
}

.link-text {
  text-align: center;
  margin-top: 20px;
  color: #666;
}

.link-text a {
  color: #667eea;
  text-decoration: none;
  font-weight: bold;
}

.link-text a:hover {
  text-decoration: underline;
}
</style>
