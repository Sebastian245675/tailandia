import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { useAnalytics } from './hooks/useAnalytics';
import Home from './pages/Home';
import Investments from './pages/Investments';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import LegalInfo from './pages/LegalInfo';
import NotFound from './pages/NotFound';
import './App.css';

function AppContent() {
  useAnalytics();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/investments" element={<Investments />} />
        <Route path="/inwestycje-w-tajlandii" element={<Investments />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/projekty" element={<Projects />} />
        <Route path="/projekty/:id" element={<ProjectDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/informacje-prawne" element={<LegalInfo />} />
        <Route path="/disclaimer" element={<LegalInfo />} />
        <Route path="/polityka-prywatnosci" element={<LegalInfo />} />
        <Route path="/privacy-policy" element={<LegalInfo />} />
        <Route path="/regulamin" element={<LegalInfo />} />
        <Route path="/terms" element={<LegalInfo />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <AppContent />
      </Router>
    </LanguageProvider>
  );
}

export default App;