import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const FloatingWhatsApp = () => {
  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to inquire about banking and financing solutions in the UAE.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      {/* Tooltip */}
      <span className="mr-3 px-3 py-1.5 bg-navy-900 text-white text-xs font-semibold rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none border border-cyan-500/30">
        Chat with FundFlow Advisory
      </span>

      {/* Button */}
      <button
        onClick={handleWhatsApp}
        aria-label="Contact on WhatsApp"
        className="relative flex items-center justify-center w-13 h-13 p-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group focus:outline-none"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-500/40 animate-ping opacity-75"></span>
        <FaWhatsapp className="w-7 h-7 relative z-10" />
      </button>
    </div>
  );
};

export default FloatingWhatsApp;
