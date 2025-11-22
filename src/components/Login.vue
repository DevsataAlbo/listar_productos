<template>
  <div class="row justify-content-center">
    <div class="col-md-5">
      <div class="card shadow-lg">
        <div class="card-header bg-primary text-white">
          <h3 class="mb-0">
            <i class="bi bi-lock"></i> Iniciar Sesión
          </h3>
        </div>
        <div class="card-body p-4">
          <form @submit.prevent="iniciarSesion">
            <div class="mb-3">
              <label for="nombre" class="form-label">Nombre</label>
              <input
                type="text"
                class="form-control"
                id="nombre"
                v-model="credenciales.nombre"
                placeholder="Ingresa tu nombre"
                required>
            </div>

            <div class="mb-3">
              <label for="email" class="form-label">Correo Electrónico</label>
              <input
                type="email"
                class="form-control"
                id="email"
                v-model="credenciales.email"
                placeholder="ejemplo@correo.com"
                required>
            </div>

            <div class="mb-4">
              <label for="password" class="form-label">Contraseña</label>
              <input
                type="password"
                class="form-control"
                id="password"
                v-model="credenciales.password"
                placeholder="Ingresa tu contraseña"
                required>
            </div>

            <!-- Mensaje de error -->
            <div v-if="error" class="alert alert-danger" role="alert">
              <i class="bi bi-exclamation-triangle-fill"></i>
              {{ error }}
            </div>

            <!-- Credenciales de prueba -->
            <div class="alert alert-info mb-4" role="alert">
              <strong>Credenciales de prueba:</strong><br>
              Email: usuario1@mitienda.com<br>
              Password: password
            </div>

            <div class="d-grid gap-2">
              <button
                type="submit"
                class="btn btn-primary btn-lg"
                :disabled="cargando">
                <span v-if="cargando">
                  <span class="spinner-border spinner-border-sm me-2"></span>
                  Iniciando sesión...
                </span>
                <span v-else>
                  <i class="bi bi-box-arrow-in-right"></i> Iniciar Sesión
                </span>
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                @click="$emit('cancelar')"
                :disabled="cargando">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { login } from '../services/auth'

// Emits
const emit = defineEmits(['login-exitoso', 'cancelar'])

// Estado
const credenciales = ref({
  nombre: '',
  email: '',
  password: ''
})
const error = ref('')
const cargando = ref(false)

// Método para iniciar sesión
const iniciarSesion = async () => {
  error.value = ''
  cargando.value = true

  try {
    // Llamar a la API de login (promesa asíncrona)
    const usuario = await login({
      email: credenciales.value.email,
      password: credenciales.value.password
    })

    // Si el login es exitoso, agregar el nombre del formulario
    usuario.nombre = credenciales.value.nombre || usuario.nombre

    // Emitir evento de login exitoso
    emit('login-exitoso', usuario)

    // Limpiar formulario
    credenciales.value = {
      nombre: '',
      email: '',
      password: ''
    }
  } catch (err) {
    // Mostrar error si falla el login
    error.value = err.message
  } finally {
    cargando.value = false
  }
}
</script>

<style scoped>
.card {
  border-radius: 1rem;
  border: none;
}

.card-header {
  padding: 1.5rem;
  border-radius: 1rem 1rem 0 0;
}

.card-header h3 {
  font-size: 1.5rem;
  font-weight: 700;
}

.form-label {
  font-weight: 600;
  color: #212529;
}

.form-control {
  padding: 0.75rem;
  border-radius: 0.5rem;
  border: 2px solid #dee2e6;
}

.form-control:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
}
</style>
