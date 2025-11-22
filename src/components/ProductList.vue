<template>
  <div>
    <!-- Barra de búsqueda -->
    <div class="row mb-4">
      <div class="col-12">
        <div class="card shadow-sm">
          <div class="card-body">
            <div class="input-group">
              <span class="input-group-text">
                <i class="bi bi-search"></i>
              </span>
              <input
                type="text"
                class="form-control"
                placeholder="Buscar productos por nombre..."
                v-model="busqueda"
                @input="buscarProductos">
              <button
                v-if="busqueda"
                class="btn btn-outline-secondary"
                @click="limpiarBusqueda">
                <i class="bi bi-x-lg"></i> Limpiar
              </button>
            </div>
            <small class="text-muted mt-2 d-block">
              {{ productosActuales.length }} producto(s) encontrado(s)
            </small>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="cargando" class="text-center my-5">
      <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;">
        <span class="visually-hidden">Cargando...</span>
      </div>
      <p class="mt-3 text-muted">Cargando productos...</p>
    </div>

    <!-- Lista de productos -->
    <div v-else class="row g-4">
      <div
        v-for="producto in productosActuales"
        :key="producto.id"
        class="col-md-6 col-lg-3">
        <div class="card product-card shadow-sm h-100">
          <img :src="producto.imagen" class="card-img-top" :alt="producto.nombre">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ producto.nombre }}</h5>
            <p class="card-text text-muted flex-grow-1">
              {{ producto.descripcion }}
            </p>
            <div class="product-info mb-3">
              <p class="mb-1">
                <strong>Precio:</strong>
                <span class="text-primary fs-5">${{ producto.precio.toLocaleString() }}</span>
              </p>
              <p class="mb-0">
                <strong>Stock:</strong>
                <span class="text-success">{{ producto.stock }} unidades</span>
              </p>
            </div>

            <!-- Cantidad y botón agregar -->
            <div class="d-flex gap-2 align-items-center">
              <div class="input-group input-group-sm flex-grow-1">
                <button
                  class="btn btn-outline-secondary"
                  @click="decrementarCantidad(producto.id)"
                  :disabled="getCantidad(producto.id) <= 1">
                  <i class="bi bi-dash"></i>
                </button>
                <input
                  type="number"
                  class="form-control text-center"
                  :value="getCantidad(producto.id)"
                  @input="e => setCantidad(producto.id, parseInt(e.target.value))"
                  min="1"
                  :max="producto.stock">
                <button
                  class="btn btn-outline-secondary"
                  @click="incrementarCantidad(producto.id)"
                  :disabled="getCantidad(producto.id) >= producto.stock">
                  <i class="bi bi-plus"></i>
                </button>
              </div>
              <button
                class="btn btn-primary"
                @click="agregarAlCarrito(producto)"
                :disabled="producto.stock === 0">
                <i class="bi bi-cart-plus"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Mensaje si no hay resultados -->
      <div v-if="productosActuales.length === 0 && !cargando" class="col-12">
        <div class="alert alert-info text-center">
          <i class="bi bi-search" style="font-size: 2rem;"></i>
          <p class="mt-3 mb-0">
            No se encontraron productos con "{{ busqueda }}"
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getProductos, buscarProductos as buscarAPI } from '../services/api'

// Emits
const emit = defineEmits(['agregar-al-carrito'])

// Estado
const productos = ref([])
const productosActuales = ref([])
const busqueda = ref('')
const cargando = ref(true)
const cantidades = ref({})

// Cargar productos al montar
onMounted(async () => {
  try {
    // Llamada asíncrona a la API simulada
    const data = await getProductos()
    productos.value = data
    productosActuales.value = data

    // Inicializar cantidades en 1
    data.forEach(p => {
      cantidades.value[p.id] = 1
    })
  } catch (error) {
    console.error('Error al cargar productos:', error)
  } finally {
    cargando.value = false
  }
})

// Buscar productos
const buscarProductos = async () => {
  if (!busqueda.value.trim()) {
    productosActuales.value = productos.value
    return
  }

  try {
    // Búsqueda asíncrona
    const resultados = await buscarAPI(busqueda.value)
    productosActuales.value = resultados
  } catch (error) {
    console.error('Error al buscar:', error)
  }
}

// Limpiar búsqueda
const limpiarBusqueda = () => {
  busqueda.value = ''
  productosActuales.value = productos.value
}

// Métodos de cantidad
const getCantidad = (productoId) => {
  return cantidades.value[productoId] || 1
}

const setCantidad = (productoId, valor) => {
  const producto = productos.value.find(p => p.id === productoId)
  if (valor >= 1 && valor <= producto.stock) {
    cantidades.value[productoId] = valor
  }
}

const incrementarCantidad = (productoId) => {
  const producto = productos.value.find(p => p.id === productoId)
  const cantidadActual = getCantidad(productoId)
  if (cantidadActual < producto.stock) {
    cantidades.value[productoId] = cantidadActual + 1
  }
}

const decrementarCantidad = (productoId) => {
  const cantidadActual = getCantidad(productoId)
  if (cantidadActual > 1) {
    cantidades.value[productoId] = cantidadActual - 1
  }
}

// Agregar al carrito
const agregarAlCarrito = (producto) => {
  const cantidad = getCantidad(producto.id)
  emit('agregar-al-carrito', producto, cantidad)

  // Resetear cantidad a 1
  cantidades.value[producto.id] = 1
}
</script>

<style scoped>
.product-card {
  border-radius: 0.75rem;
  border: none;
  transition: all 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.175) !important;
}

.card-img-top {
  height: 200px;
  object-fit: cover;
  border-radius: 0.75rem 0.75rem 0 0;
}

.product-info {
  border-top: 1px solid #e9ecef;
  border-bottom: 1px solid #e9ecef;
  padding: 1rem 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}

input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
