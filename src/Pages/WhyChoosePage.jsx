import React from 'react';
import { 
  FaUniversity, FaLayerGroup, FaUserCheck, FaFileAlt, 
  FaHandshake, FaComments, FaChartPie, FaArrowRight, 
  FaWhatsapp, FaShieldAlt, FaAward, FaCheck, FaCertificate
} from 'react-icons/fa';
import logoImg from '../assets/logo.png';
import businessmenImg from '../assets/businessmen.jpeg';
import growthSuccessImg from '../assets/business-growth-success.jpeg';

const WhyChoosePage = ({ onOpenConsultation }) => {
  const pillars = [
    {
      icon: FaUniversity,
      title: "Banking Knowledge",
      desc: "We understand the importance of matching financing requirements with appropriate banking solutions, eligibility norms, and bank credit frameworks in the UAE."
    },
    {
      icon: FaLayerGroup,
      title: "Multiple Financing Solutions",
      desc: "From business finance and trade finance to mortgages and personal finance, we provide consultancy across a broad range of personal and commercial requirements."
    },
    {
      icon: FaUserCheck,
      title: "Personalised Assistance",
      desc: "We take the time to understand your specific requirements rather than applying a one-size-fits-all approach, tailoring our strategy to your exact situation."
    },
    {
      icon: FaFileAlt,
      title: "Documentation Guidance",
      desc: "We help clients understand the documentation generally required for their applications, avoiding delays, rejections, and incomplete filings."
    },
    {
      icon: FaHandshake,
      title: "End-to-End Support",
      desc: "Our team provides assistance throughout the application journey, from initial consultation to coordination with the relevant financial institution."
    },
    {
      icon: FaComments,
      title: "Transparent Communication",
      desc: "We aim to provide clear, upfront information about the process, requirements, expected timelines, and applicable terms."
    },
    {
      icon: FaChartPie,
      title: "Business-Focused Solutions",
      desc: "We understand that business owners may have different financing needs depending on their industry, turnover, cash flow cycles, and growth plans."
    }
  ];

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to consult with an advisor regarding financing options.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white text-navy-900">

      {/* Hero Banner */}
      <section className="page-hero relative overflow-hidden">
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-cyan-50/50 rounded-full blur-3xl pointer-events-none" />
        
        <div className="section-container relative z-10">
          <span className="page-hero-badge">Our Value Proposition</span>
          <h1 className="page-hero-title">
            Why Choose <span className="text-blue-600">FundFlow Advisory?</span>
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-700 mb-3">
            Professional. Transparent. Client-Focused.
          </h2>
          <p className="page-hero-subtitle">
            Navigating UAE banking and financing requires deep market familiarity, precision documentation, and tailored strategies. Discover why clients trust us for their financial journey.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get a Free Consultation
              <FaArrowRight className="text-sm" />
            </button>
            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/20 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <FaWhatsapp className="text-lg" />
              WhatsApp Us
            </button>
          </div>
        </div>
      </section>

      {/* 7 Core Pillars Grid */}
      <section className="py-20 bg-slate-50/60 border-y border-slate-100">
        <div className="section-container">
          
          {/* Executive Visual Showcase */}
          <div className="max-w-5xl mx-auto mb-16 rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xl shadow-blue-900/5 grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-5 h-64 md:h-full relative min-h-[220px]">
              <img 
                src={growthSuccessImg} 
                alt="Why Choose FundFlow Advisory" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-navy-950/70 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 p-2 bg-white/95 rounded-xl shadow-md border border-slate-100">
                <img src={logoImg} alt="FundFlow Logo" className="h-6 w-auto" />
              </div>
            </div>
            <div className="md:col-span-7 p-7 sm:p-9 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                <FaCertificate className="text-emerald-600" />
                <span>Client-First Financing Guidance</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-navy-900">
                Independent, Objective & Transparent UAE Banking Advisory
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                We bridge the gap between borrowers and UAE financial institutions, matching your corporate or personal profile with the most advantageous borrowing terms, interest structures, and facility tenures.
              </p>
            </div>
          </div>

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
              The FundFlow Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mt-4 mb-4 tracking-tight">
              7 Pillars of Our Advisory Service
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              We focus on delivering high-touch, dependable guidance designed around your personal and business milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-7 border border-slate-200/80 hover:border-blue-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group flex flex-col justify-between ${
                    index === 6 ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                      <Icon />
                    </div>
                    <h3 className="text-lg font-bold text-navy-900 mb-2.5 group-hover:text-blue-600 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tagline Feature Section */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-navy-900 via-navy-900 to-blue-950 text-white rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/60 px-4 py-1.5 rounded-full border border-cyan-800/40">
                Our Promise
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white mt-5 mb-5 tracking-tight">
                Your Requirement. Our Guidance. Your Financial Journey.
              </h3>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                FundFlow Advisory brings clarity, integrity, and proactive support to every client interaction across the UAE financial market.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={onOpenConsultation}
                  className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Speak with FundFlow Advisory
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <FaWhatsapp className="text-xl" />
                  WhatsApp Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default WhyChoosePage;
