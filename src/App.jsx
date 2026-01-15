import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './sections/Navbar';
import { Footer } from './sections/Footer';
import { Home } from './pages/Home';
import { LegalLayout } from './layouts/LegalLayout';
import { Privacy } from './pages/legal/Privacy';
import { Terms } from './pages/legal/Terms';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-white/20">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/legal" element={<LegalLayout />}>
          <Route path="privacy-policy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
        </Route>
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
