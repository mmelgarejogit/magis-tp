<template>
  <div class="chat-page">
    <header class="navbar">
      <div class="navbar-brand">
        <h1>Magys App</h1>
      </div>
      <nav class="navbar-menu">
        <router-link to="/dashboard">Panel</router-link>
        <router-link to="/chat">Chat con Magdy</router-link>
        <button @click="logout" class="btn-logout">Cerrar Sesión</button>
      </nav>
    </header>

    <main class="chat-container">
      <div class="chat-header">
        <h2>💬 Chat con Magdy (IA)</h2>
        <p>Hola, soy Magdy. Aquí estoy para ayudarte con tus dudas sobre saldo, Magys y transacciones.</p>
      </div>

      <div class="chat-box">
        <div class="messages">
          <div
            v-for="(msg, index) in messages"
            :key="index"
            :class="['message', msg.type]"
          >
            <div class="message-content">
              {{ msg.text }}
            </div>
            <div class="message-time">{{ formatTime(msg.time) }}</div>
          </div>
        </div>
      </div>

      <div class="input-area">
        <input
          v-model="userMessage"
          type="text"
          placeholder="Escribe tu pregunta..."
          @keyup.enter="sendMessage"
          class="message-input"
        />
        <button @click="sendMessage" :disabled="loading" class="send-button">
          {{ loading ? '⏳' : '📤 Enviar' }}
        </button>
      </div>
    </main>
  </div>
</template>

<script>
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import apiClient from '../api/api'

export default {
  name: 'Chat',
  setup() {
    const router = useRouter()
    const messages = ref([])
    const userMessage = ref('')
    const loading = ref(false)

    const sendMessage = async () => {
      const message = userMessage.value.trim()
      if (!message || loading.value) return

      // Agregar mensaje del usuario
      messages.value.push({
        type: 'user',
        text: message,
        time: new Date()
      })

      userMessage.value = ''
      loading.value = true

      try {
        const response = await apiClient.post('/chat/mensaje', {
          mensaje: message
        })

        // Agregar respuesta de la IA
        messages.value.push({
          type: 'ai',
          text: response.data.aiResponse,
          time: new Date()
        })

        // Scroll al último mensaje
        await nextTick()
        const chatBox = document.querySelector('.messages')
        chatBox.scrollTop = chatBox.scrollHeight
      } catch (error) {
        messages.value.push({
          type: 'ai',
          text: 'Lo siento, ocurrió un error al procesar tu pregunta.',
          time: new Date()
        })
      } finally {
        loading.value = false
      }
    }

    const formatTime = (date) => {
      return date.toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    const logout = () => {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      router.push('/login')
    }

    const loadChatHistory = async () => {
      try {
        const response = await apiClient.get('/chat/historial?limit=10')
        messages.value = response.data.historial.map(msg => ({
          type: msg.usuario ? 'user' : 'ai',
          text: msg.usuario || msg.respuesta,
          time: new Date(msg.fechaMensaje)
        }))
      } catch (error) {
        console.error('Error cargando historial:', error)
      }
    }

    onMounted(() => {
      // Mensaje de bienvenida
      messages.value.push({
        type: 'ai',
        text: '¡Hola! Bienvenido a Magdy. Soy una inteligencia artificial aquí para ayudarte. ¿Qué deseas saber?',
        time: new Date()
      })
    })

    return {
      messages,
      userMessage,
      loading,
      sendMessage,
      formatTime,
      logout
    }
  }
}
</script>

<style scoped>
.chat-page {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.navbar-brand h1 {
  margin: 0;
  font-size: 24px;
}

.navbar-menu {
  display: flex;
  gap: 30px;
  align-items: center;
}

.navbar-menu a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: opacity 0.3s;
}

.navbar-menu a:hover {
  opacity: 0.8;
}

.btn-logout {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid white;
  padding: 8px 16px;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-logout:hover {
  background: rgba(255, 255, 255, 0.3);
}

.chat-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  max-width: 800px;
  margin: 20px auto;
  width: 100%;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.chat-header {
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
}

.chat-header h2 {
  margin: 0 0 10px 0;
  font-size: 24px;
}

.chat-header p {
  margin: 0;
  font-size: 14px;
  opacity: 0.9;
}

.chat-box {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: #f9f9f9;
}

.messages {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.message {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.message.user {
  align-items: flex-end;
}

.message-content {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 10px;
  word-wrap: break-word;
  line-height: 1.4;
}

.message.ai .message-content {
  background: #e3e3e3;
  color: #333;
  border-bottom-left-radius: 2px;
}

.message.user .message-content {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-bottom-right-radius: 2px;
}

.message-time {
  font-size: 11px;
  color: #999;
  margin-top: 5px;
}

.message.user .message-time {
  margin-right: 5px;
}

.message.ai .message-time {
  margin-left: 5px;
}

.input-area {
  display: flex;
  gap: 10px;
  padding: 20px;
  background: white;
  border-top: 1px solid #eee;
}

.message-input {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 25px;
  font-size: 14px;
  outline: none;
  transition: all 0.3s;
}

.message-input:focus {
  border-color: #667eea;
  box-shadow: 0 0 10px rgba(102, 126, 234, 0.2);
}

.send-button {
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s;
}

.send-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.send-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 20px;
  }

  .chat-container {
    margin: 10px;
    max-width: none;
  }

  .message-content {
    max-width: 100%;
  }
}
</style>
