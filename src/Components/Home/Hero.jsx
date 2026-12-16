import React from 'react';
import { FaChevronRight, FaWhatsapp, FaShieldAlt, FaBriefcase, FaHandHoldingWater, FaBuilding, FaCheckCircle } from 'react-icons/fa';

const Hero = ({ onOpenConsultation }) => {
  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to get a consultation regarding UAE banking and financing options.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <section className="relative bg-white text-navy-900 py-16 lg:py-24 overflow-hidden border-b border-slate-100">
      
      {/* Soft Ambient Light Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-cyan-100/40 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-10 right-1/4 w-80 h-80 bg-emerald-100/30 rounded-full blur-[90px] pointer-events-none"></div>

      {/* Grid Overlay Pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0066FF_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold tracking-wide uppercase shadow-sm">
              <FaShieldAlt className="w-3.5 h-3.5 text-blue-600" />
              <span>UAE Banking & Financial Consultancy</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-navy-900 leading-tight">
              FUND<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500">flow</span> Advisory
            </h1>

            {/* Sub-headline */}
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
              Your Trusted Partner for Business & Financial Solutions
            </h2>

            {/* Description */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl font-medium">
              At <strong className="text-navy-900 font-bold">FundFlow Advisory</strong>, we help individuals, entrepreneurs and businesses navigate UAE banking and financing solutions with greater clarity and confidence. From business loans and SME finance to trade finance, mortgage consultancy and working capital solutions, our team connects clients with suitable banking and financial options based on their requirements and eligibility.
            </p>

            {/* Tagline Box */}
            <div className="p-4 bg-slate-50/90 border border-slate-200 rounded-2xl max-w-xl shadow-sm">
              <p className="text-xs sm:text-sm font-bold text-blue-600 tracking-wide uppercase flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Finance Smarter. Grow Stronger.
              </p>
              <p className="text-xs text-slate-600 mt-1 font-medium">
                Whether starting a business, expanding operations, managing cash flow or securing property finance, we guide you end-to-end.
              </p>
            </div>

            {/* Hero CTAs */}
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <button
                onClick={onOpenConsultation}
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-bold text-sm shadow-xl shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                <span>Get a Consultation</span>
                <FaChevronRight className="w-3 h-3 text-cyan-200" />
              </button>

              <button
                onClick={handleWhatsApp}
                className="px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-xl shadow-emerald-600/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                <FaWhatsapp className="w-5 h-5 text-white" />
                <span>WhatsApp Us</span>
              </button>
            </div>

            {/* Feature Highlights Pill Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-700 font-semibold border-t border-slate-100">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-500 w-4 h-4" />
                <span>Tailored UAE Solutions</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-500 w-4 h-4" />
                <span>Transparent Process</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-500 w-4 h-4" />
                <span>Multiple Bank Options</span>
              </div>
            </div>

          </div>

          {/* Right Card Column - Visual Stats & Highlight Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-white border border-slate-200/90 rounded-3xl p-6 shadow-xl shadow-blue-900/5">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs text-blue-600 font-bold uppercase tracking-wider">Consultancy Overview</span>
                  <h3 className="text-lg font-bold text-navy-900">FundFlow Financial Services</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 font-extrabold text-xs shadow-sm">
                  UAE
                </div>
              </div>

              {/* Service Pills List */}
              <div className="py-5 space-y-3">
                {[
                  { icon: FaBriefcase, title: "Business & SME Loans", desc: "Capital for expansion & operations" },
                  { icon: FaHandHoldingWater, title: "Working Capital & LC", desc: "Cash flow & trade finance support" },
                  { icon: FaBuilding, title: "Mortgage Consultancy", desc: "Residential & investment property" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-300 hover:bg-blue-50/40 transition-all">
                    <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/30">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-navy-900">{item.title}</h4>
                      <p className="text-[11px] text-slate-500 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Info Box */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 via-slate-50 to-emerald-50 border border-blue-100 text-center">
                <p className="text-xs text-slate-700 font-medium">
                  Looking for guidance on UAE bank eligibility, documentation or trade facilities?
                </p>
                <button
                  onClick={onOpenConsultation}
                  className="mt-2.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all w-full"
                >
                  Request Consultation Now
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;

