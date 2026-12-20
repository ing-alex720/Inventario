import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { InventarioProvider } from "./context/InventarioContext";
import ListaInventario from "./pages/ListaInventario";
import DetalleProducto from "./pages/DetalleProducto";
import styles from "./App.module.css";
import FondoCarrusel from "./components/FondoCarrusel";

export default function App() {
  return (
    <InventarioProvider>
      <BrowserRouter>
      <FondoCarrusel />
        <div className={styles.container}>
          <header className={styles.header}>
            <h1>📦 Inventario Electrónica</h1>
          </header>

          <Routes>
            <Route path="/" element={<ListaInventario />} />
            <Route path="/producto/:id" element={<DetalleProducto />} />
          </Routes>
           <footer style={{ textAlign: "center", padding: "16px", color: "#64748b", fontSize: "14px", marginTop: "20px" }}>
  © 2026 Inventario Electrónica - Todos los derechos reservados | Alejandro G.
</footer>         

        </div>
      </BrowserRouter>
    </InventarioProvider>
  );
}