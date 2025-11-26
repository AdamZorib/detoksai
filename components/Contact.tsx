import React from 'react';
import { Mail, ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-4 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Zainteresowany?</h2>
        <p className="text-xl text-gray-400 mb-12">
          Domeny premium takie jak <span className="text-emerald-400">detoksAI.pl</span> rzadko trafiają na rynek wtórny. 
          Nie przegap okazji na zbudowanie silnej marki w rosnącej niszy.
        </p>

        <div className="glass-panel p-8 rounded-2xl max-w-xl mx-auto transform hover:scale-[1.02] transition-transform duration-300">
          <div className="flex flex-col items-center gap-6">
            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400">
              <Mail size={32} />
            </div>
            
            <div className="text-center">
              <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Bezpośredni kontakt do właściciela</p>
              <a 
                href="mailto:tzc38w@gmail.com" 
                className="text-3xl md:text-4xl font-bold text-white hover:text-emerald-400 transition-colors flex items-center justify-center gap-2"
              >
                tzc38w@gmail.com
                <ArrowUpRight size={24} className="text-gray-600" />
              </a>
            </div>

            <div className="w-full h-px bg-gray-800 my-2"></div>

            <div className="text-gray-400 text-sm">
              <p>Preferowany język kontaktu: Polski / English</p>
              <p className="mt-2">Transakcja może zostać przeprowadzona przez serwis AfterMarket lub Escrow dla bezpieczeństwa obu stron.</p>
            </div>
            
            <a 
              href="mailto:tzc38w@gmail.com?subject=Oferta zakupu domeny detoksAI.pl"
              className="w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
            >
              Wyślij Wiadomość
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;