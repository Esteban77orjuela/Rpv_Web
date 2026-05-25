// Prueba el componente Button (variantes y que renderiza el texto)
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Button } from "@/components/ui/Button";

function renderWithRouter(ui: React.ReactElement) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe("Button Component", () => {

  it("renderiza texto del botón", () => {
    renderWithRouter(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("aplica variant 'default' por defecto", () => {
    renderWithRouter(<Button>Test</Button>);
    const btn = screen.getByText("Test");
    expect(btn).toHaveClass("bg-foreground");
  });

  it("aplica variant 'outline' correctamente", () => {
    renderWithRouter(<Button variant="outline">Outline</Button>);
    const btn = screen.getByText("Outline");
    expect(btn).toHaveClass("border");
    expect(btn).toHaveClass("bg-transparent");
  });

  it("aplica variant 'ghost' correctamente", () => {
    renderWithRouter(<Button variant="ghost">Ghost</Button>);
    const btn = screen.getByText("Ghost");
    expect(btn).toHaveClass("text-foreground");
  });

  it("aplica size 'lg' correctamente", () => {
    renderWithRouter(<Button size="lg">Large</Button>);
    const btn = screen.getByText("Large");
    expect(btn).toHaveClass("px-12");
  });

  it("pasa props HTML nativos (disabled)", () => {
    renderWithRouter(<Button disabled>Disabled</Button>);
    const btn = screen.getByText("Disabled");
    expect(btn).toBeDisabled();
  });

  it("combina className personalizado con las clases base", () => {
    renderWithRouter(<Button className="custom-class">Custom</Button>);
    const btn = screen.getByText("Custom");
    expect(btn).toHaveClass("custom-class");
  });
});
