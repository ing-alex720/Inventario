import { productosIniciales } from '../data/productosIniciales'

export const getComponentes = async () => {
  return productosIniciales
}

// LÓGICA DEL SEMÁFORO
export const getSemaforo = (producto) => {
  if (producto.stock === 0) return 'rojo'
  if (producto.stock <= producto.stock_critico) return 'rojo'
  if (producto.stock <= producto.stock_minimo) return 'amarillo'
  return 'verde'
}

export const getTextoSemaforo = (semaforo) => {
  if (semaforo === 'rojo') return '🔴 CORTO / AGOTADO'
  if (semaforo === 'amarillo') return '🟡 POR TERMINARSE'
  return '🟢 EN STOCK'
}