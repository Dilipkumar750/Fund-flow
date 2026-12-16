import React from 'react';
import { 
  FaPhoneAlt, FaComments, FaFileAlt, FaSearch, FaFolderOpen, 
  FaHandshake, FaUniversity, FaCheckCircle, FaArrowRight, 
  FaWhatsapp, FaBullseye, FaShieldAlt, FaChartLine, FaCheck, FaLock
} from 'react-icons/fa';
import logoImg from '../assets/logo.png';
import growthSuccessImg from '../assets/business-growth-success.jpeg';
import businessmenImg from '../assets/businessmen.jpeg';

const HowItWorksPage = ({ onOpenConsultation }) => {
  const steps = [
    {
      num: "01",
      phase: "Phase 1: Initial Discovery",
      icon: FaPhoneAlt,
      title: "Tell Us Your Requirement",
      desc: "Contact our team and explain your financial or banking requirement through our website, phone, or WhatsApp."
    },
    {
      num: "02",
      phase: "Phase 1: Initial Discovery",
      icon: FaComments,
      title: "Initial Consultation",
      desc: "We understand your personal, business or property financing needs, current timeline, and target financial goals."
    },
    {
      num: "03",
      phase: "Phase 1: Initial Discovery",
      icon: FaFileAlt,
      title: "Profile Review",
      desc: "We review the relevant information and documentation to understand your eligibility, credit history, and requirements."
    },
    {
      num: "04",
      phase: "Phase 2: Solution Structuring",
      icon: FaSearch,
      title: "Explore Suitable Options",
      desc: "We help identify banking and financing options that may be relevant to your unique financial and business profile."
    },
    {
      num: "05",
      phase: "Phase 2: Solution Structuring",
      icon: FaFolderOpen,
      title: "Documentation",
      desc: "We guide you regarding the documents generally required for the application to ensure complete and accurate submissions."
    },
    {
      num: "06",
      phase: "Phase 2: Solution Structuring",
      icon: FaHandshake,
      title: "Application Support",
      desc: "We assist with coordinating the application and communication process with the designated financial institution officers."
    },
    {
      num: "07",
      phase: "Phase 3: Bank Underwriting & Sanction",
      icon: FaUniversity,
      title: "Bank Assessment",
      desc: "The relevant bank or financial institution conducts its own independent credit assessment and makes the final decision."
    },
    {
      num: "08",
      phase: "Phase 3: Bank Underwriting & Sanction",
      icon: FaCheckCircle,
      title: "Facility Completion",
      desc: "If approved, the bank proceeds with disbursement or facility issuance according to its applicable terms, conditions, and procedures."
    }
  ];

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to learn more about your financing process.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white text-navy-900">

      {/* Hero Banner */}
      <section className="page-hero relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-cyan-50/50 rounded-full blur-3xl pointer-events-none" />
        
        <div className="section-container relative z-10">
          <span className="page-hero-badge">Step-by-Step Process</span>
          <h1 className="page-hero-title">
            How It <span className="brand-text-gradient">Works</span>
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-700 mb-3">
            A Simple & Transparent Process
          </h2>
          <p className="page-hero-subtitle">
            We simplify the complex banking landscape through a structured, 8-step advisory journey designed to ensure clarity, efficiency, and confidence at every stage.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              onClick={() => onOpenConsultation('8-Step Advisory Workflow')}
              className="btn-brand-gradient px-8 py-3.5 text-sm font-bold flex items-center gap-2.5 shadow-lg shadow-blue-500/25"
            >
              <span>Start Your Financial Journey</span>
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

      {/* 8-Step Advisory Workflow Section: Sticky Left Visual + Scrolling Right Steps */}
      <section className="py-20 lg:py-24 bg-slate-50/60 border-y border-slate-100 relative">
        <div className="section-container">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="page-hero-badge">
              End-to-End Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              8-Step <span className="brand-text-gradient">Advisory Workflow</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium">
              From your initial contact through to bank sanction and completion, here is how our advisory team works alongside you.
            </p>
          </div>

          {/* Sticky Left Visual & Scrolling Right 8 Steps Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative">
            
            {/* Left Sticky Visual / Process Card (Pinned on Scroll) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 z-30 self-start transition-all duration-300">
              <div className="bg-gradient-to-br from-slate-900 via-navy-900 to-blue-950 text-white rounded-3xl p-7 sm:p-8 shadow-2xl border border-white/10 relative overflow-hidden">
                
                {/* Background Ambient Glows */}
                <div className="absolute top-0 right-0 w-60 h-60 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 space-y-6">
                  
                  {/* Visual Card Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-xl border border-white/15 backdrop-blur-sm">
                      <img src={logoImg} alt="FundFlow Logo" className="h-5 w-auto" />
                      <span className="text-[10px] font-bold text-cyan-200 uppercase tracking-wider">
                        FundFlow Advisory
                      </span>
                    </div>
                    <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold rounded-full border border-emerald-400/30">
                      8 Key Stages
                    </span>
                  </div>

                  {/* Visual Banner Graphic with Photo */}
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-lg group">
                    <div className="h-32 w-full relative">
                      <img 
                        src={growthSuccessImg} 
                        alt="Advisory Journey" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/60 to-transparent flex flex-col justify-end p-3.5 text-left">
                        <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider">
                          Execution Precision
                        </span>
                        <h3 className="text-base font-bold text-white">
                          Structured Capital Journey
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* 3 Core Workflow Phases Breakdown */}
                  <div className="space-y-3 pt-1">
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-blue-500/20 text-blue-400 text-xs font-bold flex items-center justify-center border border-blue-500/30">
                          1
                        </span>
                        <span className="text-xs font-bold text-white">Discovery & Profiling</span>
                      </div>
                      <span className="text-[11px] text-cyan-300 font-semibold">Steps 01 - 03</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 text-xs font-bold flex items-center justify-center border border-cyan-500/30">
                          2
                        </span>
                        <span className="text-xs font-bold text-white">Structuring & Support</span>
                      </div>
                      <span className="text-[11px] text-cyan-300 font-semibold">Steps 04 - 06</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center justify-center border border-emerald-500/30">
                          3
                        </span>
                        <span className="text-xs font-bold text-white">Assessment & Sanction</span>
                      </div>
                      <span className="text-[11px] text-emerald-400 font-semibold">Steps 07 - 08</span>
                    </div>
                  </div>

                  {/* Trust Highlights */}
                  <div className="space-y-2 pt-1 border-t border-white/10">
                    <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                      <FaCheck className="text-emerald-400 text-xs shrink-0" />
                      <span>Zero Surprise Application Fees</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                      <FaCheck className="text-emerald-400 text-xs shrink-0" />
                      <span>Direct Liaison with Bank Officers</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                      <FaCheck className="text-emerald-400 text-xs shrink-0" />
                      <span>Full Confidentiality & Compliance</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-2">
                    <button
                      onClick={() => onOpenConsultation('8-Step Workflow Inquiry')}
                      className="w-full py-3.5 btn-brand-gradient text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25"
                    >
                      <span>Consult Our Advisory Team</span>
                      <FaArrowRight className="text-xs" />
                    </button>
                  </div>

                </div>

              </div>
            </div>

            {/* Right Side: 8 Scrolling Workflow Steps */}
            <div className="lg:col-span-7 space-y-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={index}
                    className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 hover:border-cyan-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group relative"
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
                      
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-cyan-100 text-blue-600 flex items-center justify-center text-xl shrink-0 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:via-cyan-500 group-hover:to-emerald-500 group-hover:text-white transition-all duration-300 shadow-sm">
                          <Icon />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">
                            {step.phase}
                          </span>
                          <h3 className="text-lg font-bold text-navy-900 group-hover:text-blue-600 transition-colors">
                            Step {index + 1}: {step.title}
                          </h3>
                        </div>
                      </div>

                      <span className="text-2xl sm:text-3xl font-black text-slate-200 group-hover:text-blue-500/25 font-mono transition-colors">
                        {step.num}
                      </span>
                    </div>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed pl-0 sm:pl-[62px]">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* Our Goal Section */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-blue-50 via-white to-cyan-50 rounded-3xl p-8 sm:p-12 border border-blue-100/80 shadow-lg text-center relative overflow-hidden">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 text-white flex items-center justify-center text-2xl mx-auto mb-6 shadow-md shadow-blue-500/30">
              <FaBullseye />
            </div>
            <span className="page-hero-badge">
              Our Core Mission & Commitment
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mt-4 mb-4">
              Our Goal
            </h3>
            <p className="text-slate-700 text-lg sm:text-xl font-medium leading-relaxed max-w-2xl mx-auto mb-8">
              "To make the financing journey easier to understand, better organised and more convenient for our clients."
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => onOpenConsultation('Our Goal')}
                className="btn-brand-gradient px-8 py-3.5 text-sm font-bold flex items-center gap-2 shadow-md"
              >
                <span>Get Started Today</span>
                <FaArrowRight className="text-sm" />
              </button>
              <button
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-50 text-navy-900 font-semibold rounded-xl border border-slate-300 shadow-sm transition-all duration-300"
              >
                <FaWhatsapp className="text-emerald-600 text-lg" />
                Speak to an Advisor
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 gradient-banner text-white relative overflow-hidden">
        <div className="section-container relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 tracking-tight">
            Start Your Financial Journey With FundFlow Advisory
          </h2>
          <p className="text-cyan-50 text-base sm:text-lg mb-8 leading-relaxed font-medium">
            Finance Smarter. Grow Stronger across the UAE. Let us guide your next milestone.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenConsultation('How It Works Banner')}
              className="px-8 py-3.5 bg-white hover:bg-slate-50 text-navy-900 font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Request Consultation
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
      </section>

    </div>
  );
};

export default HowItWorksPage;
