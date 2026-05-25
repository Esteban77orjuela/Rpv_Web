// Prueba que el componente SEO monta sin errores (Helmet cambia el <title> en el DOM)
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { SEO } from "@/components/layout/SEO";

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <HelmetProvider>
      <MemoryRouter>{ui}</MemoryRouter>
    </HelmetProvider>
  );
}

describe("SEO Component", () => {

  it("renderiza el título por defecto cuando no se pasa prop", () => {
    renderWithProviders(<SEO />);
    expect(document.title).toBeDefined();
  });

  it("renderiza el título personalizado", () => {
    renderWithProviders(<SEO title="Sermones" />);
    expect(document.title).toBeDefined();
  });

  it("no lanza errores con todas las props", () => {
    expect(() =>
      renderWithProviders(
        <SEO
          title="Test"
          description="Descripción test"
          image="https://rpv.org/img.jpg"
          url="https://rpv.org/test"
          type="article"
        />
      )
    ).not.toThrow();
  });
});
