<template>
  <div class="dashboard">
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

    <main class="container">
      <section class="user-info">
        <h2>Bienvenido, {{ user.nombre }}!</h2>
        <p class="email">{{ user.email }}</p>
      </section>

      <div class="cards-container">
        <!-- Card de Saldo -->
        <div class="card saldo-card">
          <div class="card-header">
            <h3>💰 Saldo Actual</h3>
          </div>
          <div class="card-body">
            <p class="amount">Gs{{ user.saldo.toFixed(2) }}</p>
          </div>
        </div>

        <!-- Card de Magys -->
        <div class="card magys-card">
          <div class="card-header">
            <h3>⭐ Magys (Puntos)</h3>
          </div>
          <div class="card-body">
            <p class="amount">{{ user.magys }}</p>
          </div>
        </div>
      </div>

      <!-- Sección de Transacciones -->
      <section class="transactions-section">
        <h3>Gestionar Saldo</h3>
        <div class="transaction-buttons">
          <button @click="showAddBalance = !showAddBalance" class="btn-primary">
            ➕ Agregar Saldo
          </button>
          <button @click="showTransaction = !showTransaction" class="btn-primary">
            🛒 Realizar Transacción
          </button>
        </div>

        <!-- Formulario de agregar saldo -->
        <div v-if="showAddBalance" class="form-section">
          <h4>Agregar Saldo</h4>
          <div class="form-group">
            <label>Monto:</label>
            <input v-model.number="newBalance" type="number" min="0.01" step="0.01" />
          </div>
          <div class="form-group">
            <label>Descripción (opcional):</label>
            <input v-model="balanceDesc" type="text" placeholder="Ej: Ingreso de cliente" />
          </div>
          <button @click="addBalance" class="btn-success">Agregar</button>
          <p v-if="successMsg" class="success-msg">{{ successMsg }}</p>
          <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
        </div>

        <!-- Formulario de transacción -->
        <div v-if="showTransaction" class="form-section">
          <h4>Realizar Transacción</h4>
          <div class="form-group">
            <label>Tipo de Transacción:</label>
            <select v-model="transactionType">
              <option value="">Selecciona un tipo</option>
              <option value="pago">Pago</option>
              <option value="compra">Compra</option>
              <option value="ingreso">Ingreso</option>
            </select>
          </div>
          <div class="form-group">
            <label>Monto:</label>
            <input v-model.number="transactionAmount" type="number" min="0.01" step="0.01" />
          </div>
          <div class="form-group">
            <label>Descripción (opcional):</label>
            <input v-model="transactionDesc" type="text" placeholder="Ej: Compra en tienda" />
          </div>
          <button @click="performTransaction" class="btn-success">Procesar</button>
          <p v-if="successMsg" class="success-msg">{{ successMsg }}</p>
          <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
        </div>
      </section>

      <!-- Historial de Transacciones -->
      <section class="history-section">
        <h3>Historial de Transacciones</h3>
        <div v-if="transactions.length > 0" class="transactions-list">
          <div v-for="trans in transactions" :key="trans.id" class="transaction-item">
            <div class="trans-info">
              <p class="trans-type">{{ trans.tipo.toUpperCase() }}</p>
              <p class="trans-desc">{{ trans.descripcion }}</p>
              <p class="trans-date">{{ formatDate(trans.fechaTransaccion) }}</p>
            </div>
            <div class="trans-amount">
              <p class="amount">${{ trans.monto.toFixed(2) }}</p>
              <p v-if="trans.magysGanados > 0" class="magys-earned">+{{ trans.magysGanados }} Magys</p>
            </div>
          </div>
        </div>
        <p v-else class="no-transactions">No hay transacciones aún</p>
      </section>
    </main>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import apiClient from '../api/api'

export default {
  name: 'Dashboard',
  setup() {
    const router = useRouter()
    const user = ref({
      nombre: '',
      email: '',
      saldo: 0,
      magys: 0
    })
    const transactions = ref([])
    const showAddBalance = ref(false)
    const showTransaction = ref(false)
    const newBalance = ref(0)
    const balanceDesc = ref('')
    const transactionType = ref('')
    const transactionAmount = ref(0)
    const transactionDesc = ref('')
    const successMsg = ref('')
    const errorMsg = ref('')

    const loadUserData = async () => {
      try {
        const response = await apiClient.get('/user/datos')
        user.value = response.data.user
      } catch (error) {
        console.error('Error cargando datos:', error)
      }
    }

    const loadTransactions = async () => {
      try {
        const response = await apiClient.get('/user/transacciones')
        transactions.value = response.data.transacciones
      } catch (error) {
        console.error('Error cargando transacciones:', error)
      }
    }

    const addBalance = async () => {
      errorMsg.value = ''
      successMsg.value = ''

      if (newBalance.value <= 0) {
        errorMsg.value = 'Ingresa un monto válido'
        return
      }

      try {
        const response = await apiClient.post('/user/agregar-saldo', {
          monto: newBalance.value,
          descripcion: balanceDesc.value
        })

        successMsg.value = '✓ Saldo agregado exitosamente'
        user.value.saldo = response.data.nuevoSaldo
        newBalance.value = 0
        balanceDesc.value = ''
        showAddBalance.value = false
        loadTransactions()
      } catch (error) {
        errorMsg.value = error.response?.data?.error || 'Error al agregar saldo'
      }
    }

    const performTransaction = async () => {
      errorMsg.value = ''
      successMsg.value = ''

      if (!transactionType.value || transactionAmount.value <= 0) {
        errorMsg.value = 'Completa todos los campos'
        return
      }

      try {
        const response = await apiClient.post('/user/transaccion', {
          tipo: transactionType.value,
          monto: transactionAmount.value,
          descripcion: transactionDesc.value
        })

        successMsg.value = `✓ Transacción exitosa. Ganaste ${response.data.magysGanados} Magys`
        user.value.saldo = response.data.nuevoSaldo
        user.value.magys = response.data.nuevosMagys
        transactionType.value = ''
        transactionAmount.value = 0
        transactionDesc.value = ''
        showTransaction.value = false
        loadTransactions()
      } catch (error) {
        errorMsg.value = error.response?.data?.error || 'Error en transacción'
      }
    }

    const formatDate = (date) => {
      return new Date(date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    const logout = () => {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      router.push('/login')
    }

    onMounted(() => {
      loadUserData()
      loadTransactions()
    })

    return {
      user,
      transactions,
      showAddBalance,
      showTransaction,
      newBalance,
      balanceDesc,
      transactionType,
      transactionAmount,
      transactionDesc,
      successMsg,
      errorMsg,
      addBalance,
      performTransaction,
      formatDate,
      logout
    }
  }
}
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f5f5f5;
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

.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
}

.user-info {
  text-align: center;
  margin-bottom: 40px;
  color: #333;
}

.user-info h2 {
  font-size: 28px;
  margin-bottom: 5px;
}

.email {
  color: #666;
  font-size: 14px;
}

.cards-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 40px;
}

.card {
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.card-header {
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.card-header h3 {
  margin: 0;
  font-size: 16px;
}

.card-body {
  padding: 30px 20px;
  text-align: center;
}

.amount {
  font-size: 36px;
  font-weight: bold;
  margin: 0;
  color: #333;
}

.transactions-section {
  background: white;
  padding: 30px;
  border-radius: 10px;
  margin-bottom: 40px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.transactions-section h3 {
  margin-top: 0;
  color: #333;
}

.transaction-buttons {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.btn-primary {
  padding: 10px 20px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
}

.btn-primary:hover {
  background: #764ba2;
  transform: translateY(-2px);
}

.form-section {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin-top: 20px;
  border-left: 4px solid #667eea;
}

.form-section h4 {
  margin-top: 0;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #555;
  font-weight: 500;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
}

.btn-success {
  background: #27ae60;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
}

.btn-success:hover {
  background: #229954;
  transform: translateY(-2px);
}

.success-msg {
  color: #27ae60;
  font-weight: 500;
  margin-top: 10px;
}

.error-msg {
  color: #e74c3c;
  font-weight: 500;
  margin-top: 10px;
}

.history-section {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.history-section h3 {
  margin-top: 0;
  color: #333;
}

.transactions-list {
  max-height: 500px;
  overflow-y: auto;
}

.transaction-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #eee;
}

.trans-info {
  flex: 1;
}

.trans-type {
  margin: 0 0 5px 0;
  font-weight: bold;
  color: #333;
  text-transform: uppercase;
}

.trans-desc {
  margin: 0 0 5px 0;
  color: #666;
  font-size: 14px;
}

.trans-date {
  margin: 0;
  color: #999;
  font-size: 12px;
}

.trans-amount {
  text-align: right;
}

.magys-earned {
  color: #f39c12;
  font-weight: bold;
  font-size: 12px;
  margin: 5px 0 0 0;
}

.no-transactions {
  color: #999;
  text-align: center;
  padding: 20px;
}

@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 20px;
  }

  .cards-container {
    grid-template-columns: 1fr;
  }

  .transaction-buttons {
    flex-direction: column;
  }
}
</style>
