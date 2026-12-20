import { useState } from "react";
import { Link } from "react-router-dom";
import { useInventario } from "../context/InventarioContext";
import styles from "./ListaInventario.module.css";
import Dashboard from "../components/Dashboard";

export default function ListaInventario() {
  const [codigo, setCodigo] = useState("");
  const [especificacion, setEspecificacion] = useState("");
  const [ubicacion, setUbicacion] = useState("");  
  const { productos, agregarProducto, eliminarProducto, cambiarStock } = useInventario();
  const [filtro, setFiltro] = useState("todos");
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("");
  const [stock, setStock] = useState(0);
  const [precio, setPrecio] = useState(0);

  const filtrados = productos.filter(p => {
    if (filtro === "stock") return p.stock > 5;
    if (filtro === "bajo") return p.stock > 0 && p.stock <= 5;
    if (filtro === "agotado") return p.stock === 0;
    return true;
  });


  const handleAgregar = (e) => {
    e.preventDefault();
    if (!nombre.trim()) return;
    agregarProducto({ nombre, categoria, stock: Number(stock), precio: Number(precio), codigo, especificacion, ubicacion });
    setNombre(""); setCategoria(""); setStock(0); setPrecio(0); setCodigo(""); setEspecificacion(""); setUbicacion("");
  };

  const exportarExcel = () => {
    const encabezados = ["Codigo", "Nombre", "Categoria", "Especificacion", "Ubicacion", "Precio", "Stock", "Estado"];
    
    const filas = productos.map(p => {
      const estado = p.stock === 0 ? "CORTO / AGOTADO" : p.stock <= 5 ? "POR TERMINARSE" : "EN STOCK";
      return [p.codigo || "", p.nombre, p.categoria, p.especificacion || "", p.ubicacion || "", p.precio, p.stock, estado];
    });

    const csv = [encabezados, ...filas].map(f => f.join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "inventario.csv";
    a.click();
  };
  const getColor = (stock) => stock === 0 ? styles.rojo : stock <= 5 ? styles.amarillo : styles.verde;

  return (
    <div>
        <Dashboard />
        <button onClick={exportarExcel} style={{ marginBottom: "10px", background: "#16a34a", color: "white", padding: "10px 16px", border: "none", borderRadius: "8px", cursor: "pointer" }}>
  📥 Exportar a Excel
   </button>
   
   <form onSubmit={handleAgregar} className={styles.form}>
  <label htmlFor="nombre">Nombre del producto</label>
  <input id="nombre" value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Ej: Componente" />

  <label htmlFor="codigo">Código</label>
  <input id="codigo" value={codigo} onChange={e => setCodigo(e.target.value)} placeholder="Ej: RES-10K" />

  <label htmlFor="categoria">Categoría</label>
  <input id="categoria" value={categoria} onChange={e => setCategoria(e.target.value)} placeholder="Ej: Tipo de producto" />

  <label htmlFor="especificacion">Especificación</label>
  <input id="especificacion" value={especificacion} onChange={e => setEspecificacion(e.target.value)} placeholder="Ej: 10k Ohm 1/4W" />

  <label htmlFor="ubicacion">Ubicación</label>
  <input id="ubicacion" value={ubicacion} onChange={e => setUbicacion(e.target.value)} placeholder="Ej: Cajón A1" />

  <label htmlFor="stock">Stock</label>
  <input id="stock" type="number" value={stock} onChange={e => setStock(e.target.value)} />

  <label htmlFor="precio">Precio</label>
  <input id="precio" type="number" value={precio} onChange={e => setPrecio(e.target.value)} />

  <button type="submit">+ Agregar Producto</button>
</form>

      <div className={styles.filtros}>
        <button onClick={() => setFiltro("todos")} className={filtro === "todos" ? styles.activo : ""}>Todos</button>
        <button onClick={() => setFiltro("stock")} className={filtro === "stock" ? styles.activo : ""}>En Stock</button>
        <button onClick={() => setFiltro("bajo")} className={filtro === "bajo" ? styles.activo : ""}>Stock Bajo</button>
        <button onClick={() => setFiltro("agotado")} className={filtro === "agotado" ? styles.activo : ""}>Agotado</button>
      </div>

      <p>{filtrados.length} productos mostrados</p>

      <div className={styles.lista}>
        {filtrados.map(p => (
          <div key={p.id} className={`${styles.card} ${getColor(p.stock)}`}>
            <h3>{p.nombre}</h3>
            <p>{p.categoria} - ${p.precio}</p>
            <p>Stock: {p.stock}</p>
            <button onClick={() => cambiarStock(p.id, -1)} aria-label={`Quitar stock a ${p.nombre}`}>-</button>
            <button onClick={() => cambiarStock(p.id, 1)} aria-label={`Agregar stock a ${p.nombre}`}>+</button>
            <Link to={`/producto/${p.id}`}>Ver / Editar</Link>
            <button onClick={() => eliminarProducto(p.id)}>Eliminar</button>
          </div>
        ))}
      </div>
    </div>
  );
}