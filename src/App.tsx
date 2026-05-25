// Rutas de toda la aplicación. Cada path apunta a una página en /pages
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { MainLayout } from "./components/layout/MainLayout";
import { ErrorBoundary } from "./components/layout/ErrorBoundary";
import { ScrollToTop } from "./components/layout/ScrollToTop";

// lazy() = cada página se descarga solo cuando el usuario entra a esa ruta
const Home = lazy(() => import("./pages/Home").then(m => ({ default: m.Home })));
const Sermons = lazy(() => import("./pages/Sermons").then(m => ({ default: m.Sermons })));
const Events = lazy(() => import("./pages/Events").then(m => ({ default: m.Events })));
const About = lazy(() => import("./pages/About").then(m => ({ default: m.About })));
const Give = lazy(() => import("./pages/Give").then(m => ({ default: m.Give })));
const Contact = lazy(() => import("./pages/Contact").then(m => ({ default: m.Contact })));
const Visit = lazy(() => import("./pages/Visit").then(m => ({ default: m.Visit })));
const Watch = lazy(() => import("./pages/Watch").then(m => ({ default: m.Watch })));
const Ministries = lazy(() => import("./pages/Ministries").then(m => ({ default: m.Ministries })));
const Groups = lazy(() => import("./pages/Groups").then(m => ({ default: m.Groups })));
const Prayer = lazy(() => import("./pages/Prayer").then(m => ({ default: m.Prayer })));
const NextSteps = lazy(() => import("./pages/NextSteps").then(m => ({ default: m.NextSteps })));
const NotFound = lazy(() => import("./pages/NotFound").then(m => ({ default: m.NotFound })));

// Spinner mientras carga un chunk de página (Suspense)
function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin" />
        <span className="text-xs font-bold uppercase tracking-[3px] text-muted-foreground">Cargando...</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* MainLayout envuelve navbar + footer; las páginas salen en <Outlet /> */}
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="sermones" element={<Sermons />} />
              <Route path="eventos" element={<Events />} />
              <Route path="nosotros" element={<About />} />
              <Route path="dar" element={<Give />} />
              <Route path="contacto" element={<Contact />} />
              <Route path="visita" element={<Visit />} />
              <Route path="en-vivo" element={<Watch />} />
              <Route path="ministerios" element={<Ministries />} />
              <Route path="grupos" element={<Groups />} />
              <Route path="oracion" element={<Prayer />} />
              <Route path="pasos" element={<NextSteps />} />
              <Route path="*" element={<NotFound />} /> {/* cualquier URL que no exista */}
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
