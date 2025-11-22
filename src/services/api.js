// Simulación de API para productos
const productos = [
  {
    id: 1,
    nombre: 'Laptop HP',
    descripcion: 'Laptop de alto rendimiento',
    precio: 899990,
    imagen: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
    stock: 10
  },
  {
    id: 2,
    nombre: 'Mouse Logitech',
    descripcion: 'Mouse inalámbrico ergonómico',
    precio: 45990,
    imagen: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
    stock: 25
  },
  {
    id: 3,
    nombre: 'Teclado Mecánico',
    descripcion: 'Teclado gaming RGB',
    precio: 79990,
    imagen: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
    stock: 15
  },
  {
    id: 4,
    nombre: 'Monitor Samsung',
    descripcion: 'Monitor 27" Full HD',
    precio: 249990,
    imagen: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
    stock: 8
  },
  {
    id: 5,
    nombre: 'Auriculares Sony',
    descripcion: 'Auriculares con cancelación de ruido',
    precio: 199990,
    imagen: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400',
    stock: 12
  },
  {
    id: 6,
    nombre: 'Webcam Logitech',
    descripcion: 'Webcam Full HD 1080p',
    precio: 89990,
    imagen: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=400',
    stock: 20
  },
  {
    id: 7,
    nombre: 'SSD Samsung 1TB',
    descripcion: 'Disco de estado sólido',
    precio: 129990,
    imagen: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400',
    stock: 30
  },
  {
    id: 8,
    nombre: 'Mousepad Gaming',
    descripcion: 'Mousepad XXL RGB',
    precio: 29990,
    imagen: 'https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=400',
    stock: 50
  }
]

// Simula una llamada asíncrona a una API
export const getProductos = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(productos)
    }, 800) // Simula 800ms de latencia
  })
}

// Buscar productos por nombre
export const buscarProductos = (termino) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const resultados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(termino.toLowerCase())
      )
      resolve(resultados)
    }, 300)
  })
}

// Obtener un producto por ID
export const getProductoPorId = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const producto = productos.find(p => p.id === id)
      if (producto) {
        resolve(producto)
      } else {
        reject(new Error('Producto no encontrado'))
      }
    }, 200)
  })
}
