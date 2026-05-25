// Prueba la página 404
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { NotFound } from "@/pages/NotFound";

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <HelmetProvider>
      <MemoryRouter>{ui}</MemoryRouter>
    </HelmetProvider>
  );
}

describe("NotFound (404) Page", () => {

  it("muestra el código 404", () => {
    renderWithProviders(<NotFound />);
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it("muestra el mensaje de 'Página no encontrada'", () => {
    renderWithProviders(<NotFound />);
    expect(screen.getByText("Página no encontrada")).toBeInTheDocument();
  });

  it("tiene un botón para volver al inicio", () => {
    renderWithProviders(<NotFound />);
    expect(screen.getByText("Volver al Inicio")).toBeInTheDocument();
  });

  it("el enlace de retorno apunta a '/'", () => {
    renderWithProviders(<NotFound />);
    const link = screen.getByText("Volver al Inicio").closest("a");
    expect(link).toHaveAttribute("href", "/");
  });
});
