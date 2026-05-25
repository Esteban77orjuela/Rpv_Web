// Si un componente hijo revienta, muestra pantalla de error en vez de pantalla en blanco
import React from "react";
import { Button } from "@/components/ui/Button";

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  // React llama esto cuando un hijo falla; actualizamos state para mostrar la UI de error
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  // Aquí podrías mandar el error a Sentry o similar
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("[RPV ErrorBoundary]", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#080808] text-white px-6">
          <div className="text-center max-w-lg">
            <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <span className="text-4xl">⚠️</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-4">
              Algo salió mal
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              Ocurrió un error inesperado en la aplicación. Por favor intenta recargar la página.
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => window.location.reload()}
                className="bg-white text-black hover:bg-gray-200"
              >
                Recargar Página
              </Button>
              <Button
                variant="outline"
                onClick={this.handleReset}
                className="border-white/30 text-white hover:bg-white/10"
              >
                Ir al Inicio
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
