import React, { useState } from 'react';
import { Copy, Check, ShieldCheck, Sparkles } from 'lucide-react';
import Button from './Button';

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = "tzc38w@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative z-10 flex flex-col items-center justify-center min-h-[90vh] text-center px-4 pt-20">
      
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm mb-8 animate-fade-in-up">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        Domena Premium na Sprzedaż
      </div>

      {/* Main Title */}
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
        <span className="text-white">detoks</span>
        <span className="text-gradient">AI</span>
        <span className="text-gray-500">.pl</span>
      </h1>

      <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
        Idealny adres dla lidera w branży bezpieczeństwa AI, cyfrowego wellness lub audytu danych. 
        Zbuduj zaufanie od pierwszego kliknięcia.
      </p>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <Button onClick={scrollToContact} icon>
          Złóż ofertę
        </Button>
        <button 
          onClick={handleCopy}
          className="px-6 py-3 rounded-lg font-medium border border-gray-700 bg-gray-800/50 text-gray-300 hover:bg-gray-800 transition-all flex items-center justify-center gap-2 group"
        >
          {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} className="group-hover:text-white" />}
          {copied ? "Skopiowano!" : email}
        </button>
      </div>

      {/* Features strip */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-500 border-t border-gray-800 pt-10 w-full max-w-4xl">
        <div className="flex flex-col items-center gap-2">
          <ShieldCheck className="text-emerald-500 mb-2" size={24} />
          <span className="font-semibold text-gray-300">Autorytet</span>
          <span>Profesjonalna końcówka .pl budująca zaufanie w Polsce.</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Sparkles className="text-blue-500 mb-2" size={24} />
          <span className="font-semibold text-gray-300">Potencjał Brandingowy</span>
          <span>Krótka, łatwa do zapamiętania i wymówienia nazwa.</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="text-purple-500 mb-2 font-bold text-xl">AI</div>
          <span className="font-semibold text-gray-300">Gotowa na Przyszłość</span>
          <span>Idealnie wpisuje się w trendy AI Safety i Digital Wellbeing.</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;