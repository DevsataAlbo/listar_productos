<template>
  <div>
    <div
      class="offcanvas offcanvas-end"
      :class="{ show: mostrar }"
      tabindex="-1">
      <div class="offcanvas-header bg-primary text-white">
        <h5 class="offcanvas-title">
          <i class="bi bi-cart3"></i> Carrito de Compras
        </h5>
        <button
          type="button"
          class="btn-close btn-close-white"
          @click="$emit('cerrar')">
        </button>
      </div>
      <div class="offcanvas-body">
        <!-- Carrito vacío -->
        <div v-if="items.length === 0" class="text-center text-muted mt-5">
          <i class="bi bi-cart-x" style="font-size: 3rem;"></i>
          <p class="mt-3">El carrito está vacío</p>
        </div>

        <!-- Items del carrito -->
        <div v-else>
          <div
            v-for="item in items"
            :key="item.id"
            class="card mb-3">
            <div class="card-body">
              <div class="d-flex gap-3">
                <img
                  :src="item.imagen"
                  :alt="item.nombre"
                  class="cart-item-img">
                <div class="flex-grow-1">
                  <h6 class="card-title mb-2">{{ item.nombre }}</h6>
                  <p class="card-text mb-2">
                    <strong>Precio:</strong> ${{ item.precio.toLocaleString() }}
                  </p>

                  <!-- Controles de cantidad -->
                  <div class="d-flex align-items-center justify-content-between">
                    <div class="btn-group btn-group-sm">
                      <button
                        class="btn btn-outline-secondary"
                        @click="$emit('actualizar-cantidad', item.id, item.cantidad - 1)">
                        <i class="bi bi-dash"></i>
                      </button>
                      <button class="btn btn-outline-secondary" disabled>
                        {{ item.cantidad }}
                      </button>
                      <button
                        class="btn btn-outline-secondary"
                        @click="$emit('actualizar-cantidad', item.id, item.cantidad + 1)"
                        :disabled="item.cantidad >= item.stock">
                        <i class="bi bi-plus"></i>
                      </button>
                    </div>
                    <button
                      class="btn btn-sm btn-danger"
                      @click="$emit('eliminar-item', item.id)">
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>

                  <!-- Subtotal -->
                  <p class="mt-2 mb-0">
                    <strong>Subtotal:</strong>
                    <span class="text-primary">
                      ${{ (item.precio * item.cantidad).toLocaleString() }}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Total -->
          <div class="card bg-light mt-4">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center">
                <h5 class="mb-0">Total:</h5>
                <h4 class="mb-0 text-primary">${{ total.toLocaleString() }}</h4>
              </div>
              <div class="d-grid mt-3">
                <button class="btn btn-success btn-lg">
                  <i class="bi bi-credit-card"></i> Proceder al Pago
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Backdrop -->
    <div
      v-if="mostrar"
      class="offcanvas-backdrop fade show"
      @click="$emit('cerrar')">
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// Props
const props = defineProps({
  mostrar: {
    type: Boolean,
    required: true
  },
  items: {
    type: Array,
    required: true
  }
})

// Emits
defineEmits(['cerrar', 'eliminar-item', 'actualizar-cantidad'])

// Computed: Total del carrito
const total = computed(() => {
  return props.items.reduce((sum, item) => {
    return sum + (item.precio * item.cantidad)
  }, 0)
})
</script>

<style scoped>
.offcanvas {
  visibility: hidden;
  transform: translateX(100%);
  transition: transform 0.3s ease-in-out;
  width: 400px;
}

.offcanvas.show {
  visibility: visible;
  transform: translateX(0);
}

.offcanvas-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1040;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
}

.cart-item-img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 0.5rem;
}

.card {
  border-radius: 0.5rem;
}

@media (max-width: 576px) {
  .offcanvas {
    width: 100%;
  }
}
</style>
