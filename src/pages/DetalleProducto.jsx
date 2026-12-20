import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useInventario } from "../context/InventarioContext";

export default function DetalleProducto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { productos, actualizarProducto, eliminarProducto } = useInventario();
  const producto = productos.find(p => p.id === Number(id));

  const [nombre, setNombre] = useState(producto?.nombre || "");
  const [categoria, setCategoria] = useState(producto?.categoria || "");
  const [stock, setStock] = useState(producto?.stock || 0);
  const [precio, setPrecio] = useState(producto?.precio || 0);

  if (!producto) return <p>Producto no encontrado. <Link to="/">Volver</Link></p>;

  const handleGuardar = (e) => {
    e.preventDefault();
    actualizarProducto(producto.id, { nombre, categoria, stock: Number(stock), precio: Number(precio) });
    navigate("/");
  };

  return (
    <div>
      <Link to="/">← Volver al inventario</Link>
      <h2>Editar: {producto.nombre}</h2>
      <form onSubmit={handleGuardar}>
        <label htmlFor="edit-nombre">Nombre</label>
        <input id="edit-nombre" value={nombre} onChange={e => setNombre(e.target.value)} />

        <label htmlFor="edit-categoria">Categoría</label>
        <input id="edit-categoria" value={categoria} onChange={e => setCategoria(e.target.value)} />

        <label htmlFor="edit-stock">Stock</label>
        <input id="edit-stock" type="number" value={stock} onChange={e => setStock(e.target.value)} />

        <label htmlFor="edit-precio">Precio</label>
        <input id="edit-precio" type="number" value={precio} onChange={e => setPrecio(e.target.value)} />

        <button type="submit">Guardar cambios</button>
        <button type="button" onClick={() => { eliminarProducto(producto.id); navigate("/"); }}>Eliminar producto</button>
      </form>
    </div>
  );
}