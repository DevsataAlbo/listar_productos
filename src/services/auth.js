// Simulación de API de autenticación

// Usuario válido para login
const usuarioValido = {
  email: 'usuario1@mitienda.com',
  password: 'password',
  nombre: 'Usuario Demo',
  id: 1
}

// Simula login asíncrono con promesa
export const login = (credenciales) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const { email, password } = credenciales

      // Validar credenciales
      if (email === usuarioValido.email && password === usuarioValido.password) {
        // Login exitoso - retorna objeto User (sin password)
        const user = {
          id: usuarioValido.id,
          nombre: usuarioValido.nombre,
          email: usuarioValido.email
        }
        resolve(user)
      } else {
        // Login fallido - lanza error
        reject(new Error('Credenciales inválidas. Use: usuario1@mitienda.com / password'))
      }
    }, 1000) // Simula 1 segundo de latencia
  })
}

// Simula logout
export const logout = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: 'Sesión cerrada exitosamente' })
    }, 300)
  })
}

// Verificar si el usuario está autenticado (simulado)
export const verificarSesion = () => {
  const usuarioGuardado = localStorage.getItem('usuario')
  return usuarioGuardado ? JSON.parse(usuarioGuardado) : null
}
