import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-gray-900 relative z-10 text-center text-gray-600 text-sm">
      <p>&copy; {new Date().getFullYear()} detoksAI.pl. Wszelkie prawa zastrzeżone.</p>
      <p className="mt-2">Sprzedaż domeny internetowej.</p>
    </footer>
  );
};

export default Footer;