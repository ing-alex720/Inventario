import { useState, useEffect } from "react";
import styles from "./FondoCarrusel.module.css";

const imagenes = [
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600",
];

export default function FondoCarrusel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % imagenes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.fondo}>
      {imagenes.map((img, i) => (
        <img
          key={i}
          src={img}
          alt=""
          className={i === index ? styles.visible : styles.oculta}
        />
      ))}
      <div className={styles.velo}></div>
    </div>
  );
}