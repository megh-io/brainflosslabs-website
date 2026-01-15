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
        <Route path="/privacy-policy" element={<LegalLayout />}>
          <Route index element={<Privacy />} />
        </Route>
        <Route path="/terms-of-service" element={<LegalLayout />}>
          <Route index element={<Terms />} />
        </Route>
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
