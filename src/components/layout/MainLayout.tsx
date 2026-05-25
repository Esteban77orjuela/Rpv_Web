// Plantilla común: navbar arriba, contenido de la ruta en el medio, footer abajo
import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Chatbot } from "@/components/ui/Chatbot";

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />
      <main className="flex-grow">
        {/* Aquí React Router renderiza la página activa (Home, Sermones, etc.) */}
        <Outlet />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
