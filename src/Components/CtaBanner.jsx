import React from 'react';
import { FaWhatsapp, FaChevronRight } from 'react-icons/fa';

const CtaBanner = ({ onOpenConsultation }) => {
  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to discuss my financial requirements.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <section className="py-16 bg-white text-navy-900 relative overflow-hidden border-b border-slate-100">
      {/* Background ambient light glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-br from-blue-50/80 via-white to-emerald-50/60 border border-blue-200/80 rounded-3xl p-8 sm:p-12 shadow-xl shadow-blue-900/5 text-center max-w-4xl mx-auto space-y-6">
          
          <span className="px-3.5 py-1.5 rounded-full bg-blue-100/80 text-blue-700 text-xs font-bold uppercase tracking-widest border border-blue-200 inline-block">
            Start Your Financing Journey
          </span>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
            Let's Discuss Your Financial Requirements
          </h2>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            Looking for business finance, mortgage solutions, trade finance or other banking services? <strong className="text-navy-900 font-bold">Speak with FundFlow Advisory today.</strong>
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 btn-brand-gradient text-white font-extrabold text-sm flex items-center gap-2"
            >
              <span>Get a Consultation</span>
              <FaChevronRight className="w-3 h-3 text-cyan-200" />
            </button>

            <button
              onClick={handleWhatsApp}
              className="px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <FaWhatsapp className="w-5 h-5 text-white" />
              <span>WhatsApp Us</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CtaBanner;

