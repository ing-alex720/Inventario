import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, it, expect, beforeEach } from "vitest";
import { InventarioProvider } from "../context/InventarioContext";
import ListaInventario from "./ListaInventario";

beforeEach(() => {
  localStorage.clear();
});

function renderApp() {
  return render(
    <BrowserRouter>
      <InventarioProvider>
        <ListaInventario />
      </InventarioProvider>
    </BrowserRouter>
  );
}

describe("Inventario", () => {
  it("muestra los 3 productos iniciales", () => {
    renderApp();
    expect(screen.getByText("Laptop HP")).toBeInTheDocument();
    expect(screen.getByText("Mouse Logitech")).toBeInTheDocument();
    expect(screen.getByText("Teclado Mecánico")).toBeInTheDocument();
  });

  it("agrega un producto nuevo", () => {
    renderApp();
    fireEvent.change(screen.getByLabelText("Nombre del producto"), { target: { value: "Audífonos" } });
    fireEvent.change(screen.getByLabelText("Categoría"), { target: { value: "Audio" } });
    fireEvent.click(screen.getByText("+ Agregar Producto"));
    expect(screen.getByText("Audífonos")).toBeInTheDocument();
  });

  it("filtra por Agotado", () => {
    renderApp();
    fireEvent.click(screen.getByText("Agotado"));
    expect(screen.getByText("Teclado Mecánico")).toBeInTheDocument();
    expect(screen.queryByText("Laptop HP")).not.toBeInTheDocument();
  });
});