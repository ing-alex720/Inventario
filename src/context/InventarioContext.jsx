import { createContext, useContext, useState, useEffect } from "react";

const InventarioContext = createContext();

export function InventarioProvider({ children }) {
  const [productos, setProductos] = useState(() => {
    const guardados = localStorage.getItem("inventario");
    return guardados ? JSON.parse(guardados) : [
      { id: 1, nombre: "Resistencia 220Ω", categoria: "Componentes", stock: 150, precio: 2.50, descripcion: "Resistencia 220 ohm 1/4W" },
  { id: 2, nombre: "Capacitor Electrolítico 100µF", categoria: "Componentes", stock: 45, precio: 8.00, descripcion: "Capacitor 100µF 25V" },
  { id: 3, nombre: "LED Rojo 5mm", categoria: "Componentes", stock: 4, precio: 3.00, descripcion: "Diodo LED rojo 5mm" },
  { id: 4, nombre: "Transistor BC547", categoria: "Semiconductores", stock: 0, precio: 6.50, descripcion: "Transistor NPN BC547" },
  { id: 5, nombre: "Protoboard 830 puntos", categoria: "Prototipado", stock: 12, precio: 85.00, descripcion: "Protoboard MB-102 830 puntos" },
  { id: 6, nombre: "Arduino UNO R3", categoria: "Microcontroladores", stock: 7, precio: 320.00, descripcion: "Placa Arduino UNO R3 compatible" },
  { id: 7, nombre: "Cable Dupont Macho-Macho", categoria: "Cables", stock: 80, precio: 45.00, descripcion: "Set 40 cables Dupont 20cm" },
  { id: 8, nombre: "Sensor Ultrasonico HC-SR04", categoria: "Sensores", stock: 3, precio: 55.00, descripcion: "Sensor de distancia HC-SR04" },
];
  });

  useEffect(() => {
    localStorage.setItem("inventario", JSON.stringify(productos));
  }, [productos]);

  const agregarProducto = (producto) => {
    setProductos([...productos, { ...producto, id: Date.now() }]);
  };

  const actualizarProducto = (id, nuevosDatos) => {
    setProductos(productos.map(p => p.id === id ? { ...p, ...nuevosDatos } : p));
  };

  const eliminarProducto = (id) => {
    setProductos(productos.filter(p => p.id !== id));
  };

  const cambiarStock = (id, cantidad) => {
    setProductos(productos.map(p => p.id === id ? { ...p, stock: Math.max(0, p.stock + cantidad) } : p));
  };

  return (
    <InventarioContext.Provider value={{ productos, agregarProducto, actualizarProducto, eliminarProducto, cambiarStock }}>
      {children}
    </InventarioContext.Provider>
  );
}

export function useInventario() {
  return useContext(InventarioContext);
}