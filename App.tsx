import React from 'react';
import BackgroundGrid from './components/BackgroundGrid';
import Hero from './components/Hero';
import IdeaGenerator from './components/IdeaGenerator';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden">
      <BackgroundGrid />
      
      {/* Navigation (Simple sticky logo) */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-brand-dark/50 border-b border-white/5">
        <div className="font-bold text-xl tracking-tight">
          detoks<span className="text-emerald-400">AI</span>.pl
        </div>
        <a 
          href="mailto:tzc38w@gmail.com" 
          className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
        >
          Kontakt
        </a>
      </nav>

      <main className="flex flex-col gap-12">
        <Hero />
        <IdeaGenerator />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;