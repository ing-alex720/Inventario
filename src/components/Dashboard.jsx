import { useInventario } from "../context/InventarioContext";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const { productos } = useInventario();

  const total = productos.length;
  const cortos = productos.filter(p => p.stock === 0).length;
  const porTerminarse = productos.filter(p => p.stock > 0 && p.stock <= 5).length;
  const enStock = total - cortos - porTerminarse;
  const valor = productos.reduce((acc, p) => acc + p.stock * p.precio, 0);

  const categorias = {};
  productos.forEach(p => {
    categorias[p.categoria || "Sin categoría"] = (categorias[p.categoria || "Sin categoría"] || 0) + p.stock;
  });
  const maxStock = Math.max(...Object.values(categorias), 1);

  const exportarExcel = () => {
    const header = "Nombre,Categoria,Stock,Precio,Valor\n";
    const filas = productos.map(p => `${p.nombre},${p.categoria},${p.stock},${p.precio},${p.stock * p.precio}`).join("\n");
    const blob = new Blob([header + filas], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "inventario.csv"; a.click();
  };

  return (
    <div>
      <div className={styles.banner}>
        <h2>⚡ Inventario Electrónica</h2>
        <p>Control de stock en tiempo real</p>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}><span>{total}</span><p>Productos</p></div>
        <div className={styles.stat}><span>{cortos}</span><p>🔴 Cortos</p></div>
        <div className={styles.stat}><span>{enStock}</span><p>🟢 En Stock</p></div>
        <div className={styles.stat}><span>{porTerminarse}</span><p>🟡 Por Terminarse</p></div>
        <div className={styles.stat}><span>${valor.toFixed(2)}</span><p>Valor Inventario</p></div>
      </div>

      <div className={styles.graficas}>
        <div className={styles.card}>
          <h3>🚦 Estado del Inventario</h3>
          <div className={styles.pie} style={{ background: `conic-gradient(#ef4444 0 ${cortos/total*360}deg, #22c55e ${cortos/total*360}deg ${(cortos+enStock)/total*360}deg, #eab308 ${(cortos+enStock)/total*360}deg 360deg)` }}></div>
          <p>🔴 Corto / Agotado 🟢 En Stock 🟡 Por Terminarse</p>
        </div>

        <div className={styles.card}>
          <h3>📊 Stock por Categoría</h3>
          <div className={styles.barras}>
            {Object.entries(categorias).map(([cat, stock]) => (
              <div key={cat} className={styles.barraWrap}>
                <div className={styles.barra} style={{ height: `${(stock/maxStock)*100}px` }} title={`${cat}: ${stock}`}></div>
                <span>{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    
    </div>
  );
}