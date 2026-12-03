import { useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LaboratoryEquipmentPage } from './pages/LaboratoryEquipmentPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OnlineAnalyzersPage } from './pages/OnlineAnalyzersPage';
import { TurnkeyProjectsPage } from './pages/TurnkeyProjectsPage';

function ScrollHandler() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // The route fade means the target may not exist yet; retry briefly.
      let tries = 0;
      const timer = window.setInterval(() => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        tries += 1;
        if (target || tries > 20) {
          window.clearInterval(timer);
          target?.scrollIntoView();
        }
      }, 40);
      return () => window.clearInterval(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/laboratory-equipment" element={<LaboratoryEquipmentPage />} />
          <Route path="/online-analyzers" element={<OnlineAnalyzersPage />} />
          <Route path="/turnkey-projects" element={<TurnkeyProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Addresses from the previous version of the site */}
          <Route path="/products" element={<Navigate to="/laboratory-equipment" replace />} />
          <Route path="/solutions" element={<Navigate to="/about" replace />} />
          <Route path="/projects" element={<Navigate to="/turnkey-projects" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollHandler />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">
          <AnimatedRoutes />
        </main>
        <Footer />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
