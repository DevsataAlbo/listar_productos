<template>
  <div>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div class="container-fluid">
        <span class="navbar-brand mb-0 h1">
          <i class="bi bi-shop"></i> Mi Tienda
        </span>

        <div class="d-flex align-items-center gap-3">
          <!-- Carrito (solo si está logueado) -->
          <button
            v-if="usuario"
            class="btn btn-outline-light position-relative"
            @click="toggleCarrito">
            <i class="bi bi-cart3"></i>
            Carrito
            <span
              v-if="totalItems > 0"
              class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {{ totalItems }}
            </span>
          </button>

          <!-- Botón de Login/Logout -->
          <button
            v-if="!usuario"
            class="btn btn-outline-light"
            @click="mostrarLogin = true">
            <i class="bi bi-box-arrow-in-right"></i> Iniciar Sesión
          </button>
          <div v-else class="d-flex align-items-center gap-2">
            <span class="text-white">
              <i class="bi bi-person-circle"></i> {{ usuario.nombre }}
            </span>
            <button class="btn btn-outline-light btn-sm" @click="cerrarSesion">
              <i class="bi bi-box-arrow-right"></i> Salir
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Contenido principal -->
    <div class="container-fluid mt-4">
      <!-- Vista de Login -->
      <Login
        v-if="mostrarLogin && !usuario"
        @login-exitoso="manejarLoginExitoso"
        @cancelar="mostrarLogin = false" />

      <!-- Vista de Productos (Home) -->
      <ProductList
        v-else-if="usuario"
        @agregar-al-carrito="agregarAlCarrito" />

      <!-- Mensaje de bienvenida si no está logueado -->
      <div v-else class="row justify-content-center mt-5">
        <div class="col-md-6">
          <div class="card shadow-lg text-center">
            <div class="card-body p-5">
              <i class="bi bi-shop-window" style="font-size: 4rem; color: #0d6efd;"></i>
              <h2 class="mt-4">Bienvenido a Mi Tienda</h2>
              <p class="text-muted mt-3">
                Por favor, inicia sesión para ver nuestros productos
              </p>
              <button
                class="btn btn-primary btn-lg mt-3"
                @click="mostrarLogin = true">
                <i class="bi bi-box-arrow-in-right"></i> Iniciar Sesión
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Carrito lateral (Offcanvas) -->
    <Cart
      v-if="usuario"
      :mostrar="mostrarCarrito"
      :items="carrito"
      @cerrar="toggleCarrito"
      @eliminar-item="eliminarDelCarrito"
      @actualizar-cantidad="actualizarCantidad" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import Login from './components/Login.vue'
import ProductList from './components/ProductList.vue'
import Cart from './components/Cart.vue'
import { verificarSesion, logout } from './services/auth'

// Estado de autenticación
const usuario = ref(null)
const mostrarLogin = ref(false)

// Estado del carrito
const carrito = ref([])
const mostrarCarrito = ref(false)

// Computed: Total de items en el carrito
const totalItems = computed(() => {
  return carrito.value.reduce((sum, item) => sum + item.cantidad, 0)
})

// Verificar sesión al montar
onMounted(() => {
  const usuarioGuardado = verificarSesion()
  if (usuarioGuardado) {
    usuario.value = usuarioGuardado
  }

  // Cargar carrito del localStorage
  const carritoGuardado = localStorage.getItem('carrito')
  if (carritoGuardado) {
    carrito.value = JSON.parse(carritoGuardado)
  }
})

// Manejar login exitoso
const manejarLoginExitoso = (usuarioLogueado) => {
  usuario.value = usuarioLogueado
  localStorage.setItem('usuario', JSON.stringify(usuarioLogueado))
  mostrarLogin.value = false
}

// Cerrar sesión
const cerrarSesion = async () => {
  try {
    await logout()
    usuario.value = null
    carrito.value = []
    localStorage.removeItem('usuario')
    localStorage.removeItem('carrito')
    mostrarCarrito.value = false
  } catch (error) {
    console.error('Error al cerrar sesión:', error)
  }
}

// Toggle carrito
const toggleCarrito = () => {
  mostrarCarrito.value = !mostrarCarrito.value
}

// Agregar al carrito
const agregarAlCarrito = (producto, cantidad) => {
  const itemExistente = carrito.value.find(item => item.id === producto.id)

  if (itemExistente) {
    itemExistente.cantidad += cantidad
  } else {
    carrito.value.push({
      ...producto,
      cantidad
    })
  }

  // Guardar en localStorage
  localStorage.setItem('carrito', JSON.stringify(carrito.value))
}

// Eliminar del carrito
const eliminarDelCarrito = (productId) => {
  const index = carrito.value.findIndex(item => item.id === productId)
  if (index !== -1) {
    carrito.value.splice(index, 1)
    localStorage.setItem('carrito', JSON.stringify(carrito.value))
  }
}

// Actualizar cantidad
const actualizarCantidad = (productId, nuevaCantidad) => {
  const item = carrito.value.find(item => item.id === productId)
  if (item) {
    if (nuevaCantidad <= 0) {
      eliminarDelCarrito(productId)
    } else {
      item.cantidad = nuevaCantidad
      localStorage.setItem('carrito', JSON.stringify(carrito.value))
    }
  }
}
</script>

<style scoped>
.navbar-brand {
  font-size: 1.5rem;
  font-weight: 700;
}
</style>
