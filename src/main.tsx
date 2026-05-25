// Punto de entrada: aquí se monta React en el div #root del index.html
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './components/layout/ThemeProvider';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* HelmetProvider permite cambiar <title> y meta tags desde cualquier página (componente SEO) */}
    <HelmetProvider>
      {/* ThemeProvider guarda claro/oscuro en localStorage y pone la clase en <html> */}
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </HelmetProvider>
  </StrictMode>,
);
