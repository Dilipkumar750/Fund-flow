import React from 'react';
import { 
  FaBullhorn, FaCheckCircle, FaArrowRight, FaEye, FaUserTie, FaBriefcase, 
  FaShieldAlt, FaAward, FaUniversity, FaLayerGroup, FaHandshake, FaCompass,
  FaCheck, FaUsers, FaChartLine, FaRocket, FaLightbulb, FaLock, FaGlobe, FaCertificate,
  FaFemale
} from 'react-icons/fa';
import logoImg from '../../assets/logo.png';
import businessmenImg from '../../assets/businessmen.jpeg';
import growthSuccessImg from '../../assets/business-growth-success.jpeg';
import globeImg from '../../assets/globe.webp';
import fundImg from '../../assets/fund.webp';

const About = ({ onOpenConsultation }) => {
  const approachSteps = [
    {
      num: "01",
      title: "Understanding Requirements",
      desc: "Deep-dive assessment of your commercial, personal, or property financing needs and funding timelines."
    },
    {
      num: "02",
      title: "Reviewing Financial Profile",
      desc: "Auditing business financials, bank statements, turnover velocity, and credit profile metrics."
    },
    {
      num: "03",
      title: "Identifying Relevant Options",
      desc: "Matching your profile against multi-bank lending policies and credit appetite in the UAE."
    },
    {
      num: "04",
      title: "Guiding Through Documentation",
      desc: "Structuring clean, bank-ready application files to prevent compliance delays or rejections."
    },
    {
      num: "05",
      title: "Coordinating the Process",
      desc: "Direct liaison with bank relationship managers throughout the underwriting and evaluation stages."
    },
    {
      num: "06",
      title: "End-to-End Support to Completion",
      desc: "Continuous advisory until final approval, facility sanction, and fund disbursement."
    }
  ];

  const targetAudience = [
    { title: "Entrepreneurs", desc: "Setting up or scaling innovative business ventures in the UAE." },
    { title: "Small & Medium Enterprises (SMEs)", desc: "Seeking capital for expansion, inventory, or operational growth." },
    { title: "Self-Employed Professionals", desc: "Consultants, freelancers, and business partners needing tailored finance." },
    { title: "Salaried Individuals", desc: "Seeking personal loans, mortgages, or banking guidance." },
    { title: "Property Owners & Investors", desc: "Looking for residential or commercial property financing options." },
    { title: "Established Companies", desc: "Requiring commercial financing, working capital, or trade facilities." },
    { title: "Working Capital Seekers", desc: "Companies managing cash-flow gaps or large purchase order requirements." }
  ];

  return (
    <div className="bg-white text-navy-900">
      
      {/* 1. Header Banner */}
      <section className="page-hero relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-500/[0.08] rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[450px] h-[450px] bg-emerald-500/[0.08] rounded-full blur-[130px] pointer-events-none" />
        
        <div className="section-container relative z-10">
          <span className="page-hero-badge animate-fade-in-down">
            UAE Banking Advisory Firm
          </span>
          <h1 className="page-hero-title animate-fade-in-up">
            About <span className="brand-text-gradient">FundFlow Advisory</span>
          </h1>
          <h2 className="text-lg sm:text-xl font-bold text-slate-700 mb-4 max-w-2xl mx-auto">
            Your Financial & Banking Consultancy Partner in the UAE
          </h2>
          <p className="page-hero-subtitle">
            Helping individuals, entrepreneurs and businesses navigate banking and financing solutions with clarity, structure, and proven market knowledge.
          </p>
        </div>
      </section>
     {/* Featured Corporate Leadership Banner with Real Asset Imagery */}
          <div className="max-w-5xl mx-auto mb-12 rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-xl shadow-blue-900/5 grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-5 h-64 md:h-full relative min-h-[220px]">
              <img 
                src={businessmenImg} 
                alt="FundFlow Advisory Leadership Desk" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-navy-900/60 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 p-2 bg-white/95 rounded-xl shadow-md border border-slate-100">
                <img src={logoImg} alt="FundFlow Logo" className="h-6 w-auto" />
              </div>
            </div>
            <div className="md:col-span-7 p-7 sm:p-9 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
                <FaCertificate className="text-emerald-500" />
                <span>Verified UAE Banking Consultancy</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-navy-900">
                20+ Years of Combined Banking Excellence
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                Operating with direct relationships across major UAE commercial banks, our leadership brings institutional know-how to structure credit facilities, mortgage approvals, and corporate treasury management.
              </p>
            </div>
          </div>
      {/* 2. Executive Founders & Leadership Showcase */}
      <section className="py-20 lg:py-24 bg-slate-50/70 border-b border-slate-100/80 relative">
        <div className="section-container">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="page-hero-badge">
              Leadership & Heritage
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              Our <span className="brand-text-gradient">Founders & Leadership</span>
            </h2>
            <p className="text-slate-700 font-bold text-base sm:text-lg">
              Experienced Leadership. Personalised Financial Guidance.
            </p>
            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl mx-auto leading-relaxed">
              FundFlow Advisory is led by professionals focused on helping individuals, entrepreneurs and businesses navigate banking and financial solutions in the UAE.
            </p>
          </div>

     

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
            
            {/* Founder 1: Raja Rajeshwari Chandran */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 hover:border-cyan-300 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white flex items-center justify-center text-2xl shadow-lg shadow-blue-600/20 group-hover:scale-110 group-hover:rotate-2 transition-all duration-300 shrink-0">
                    <FaFemale />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy-900 group-hover:text-blue-600 transition-colors">
                      Raja Rajeshwari Chandran
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-3 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
                        Founder
                      </span>
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <FaAward className="text-xs" /> 20+ Years Banking Experience
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5 text-slate-600 text-sm leading-relaxed font-medium">
                  <p>
                    With 20+ years of banking experience, Raja Rajeshwari Chandran brings extensive industry experience and an understanding of banking processes, customer requirements and financial solutions.
                  </p>
                  <p>
                    Her experience supports FundFlow Advisory’s approach to providing clients with professional guidance across business finance, SME finance, trade finance, mortgage consultancy and other banking solutions.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                <span>Business, SME & Trade Finance Specialist</span>
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Founder 2: Remya Jose */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 hover:border-emerald-300 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white flex items-center justify-center text-2xl shadow-lg shadow-emerald-600/20 group-hover:scale-110 group-hover:rotate-2 transition-all duration-300 shrink-0">
                    <FaUserTie />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy-900 group-hover:text-emerald-600 transition-colors">
                      Remya Jose
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                        Founder
                      </span>
                      <span className="text-xs font-bold text-blue-600">
                        Strategic Financial Consultant
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5 text-slate-600 text-sm leading-relaxed font-medium">
                  <p>
                    Remya Jose is a Founder of FundFlow Advisory, contributing to the company’s vision of providing professional, client-focused banking and financial consultancy services in the UAE.
                  </p>
                  <p>
                    Together, the founders are committed to building a consultancy that focuses on professional guidance, transparent communication and personalised financial solutions.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600">
                <span>Client-Centric Banking Guidance</span>
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. Reimagined Vision & Mission: Dual-Pillar Interactive Architectural Showcase */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-100/80 relative overflow-hidden">
        
        {/* Dynamic Background Glows */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-500/[0.07] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-emerald-500/[0.07] rounded-full blur-3xl pointer-events-none" />

        <div className="section-container relative z-10">
          
          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="page-hero-badge">
              Core Purpose & Future Horizon
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              Our <span className="brand-text-gradient">Mission & Vision</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium">
              The foundational principles driving FundFlow Advisory to simplify banking and foster long-term business growth across the UAE.
            </p>
          </div>

          {/* Dual Pillar Glass Architecture Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-6xl mx-auto">
            
            {/* Mission Card (Electric Blue & Navy Theme) */}
            <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#06173A] via-[#0E2764] to-[#06173A] text-white shadow-2xl border border-blue-500/20 flex flex-col justify-between relative overflow-hidden group hover:border-blue-400 transition-all duration-300">
              
              {/* Background Watermark & Glow */}
              <div className="absolute -right-6 -bottom-6 text-white/[0.04] text-9xl font-black select-none pointer-events-none font-mono">
                MISSION
              </div>
              <div className="absolute top-0 right-0 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/30">
                      <div className="w-full h-full bg-[#06173A] rounded-[14px] flex items-center justify-center text-cyan-300 text-2xl">
                        <FaRocket />
                      </div>
                    </div>
                    <div>
                      <span className="text-[11px] font-extrabold tracking-widest uppercase text-cyan-400 block">
                        Core Purpose
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-white">
                        Our Mission
                      </h3>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-blue-500/20 text-cyan-300 text-[10px] font-bold rounded-full border border-blue-400/30">
                    Why We Exist
                  </span>
                </div>

                {/* Core Mission Statement with Visual Thumbnail */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col sm:flex-row items-center gap-4">
                  <img 
                    src={growthSuccessImg} 
                    alt="FundFlow Mission Growth" 
                    className="w-full sm:w-28 h-20 rounded-xl object-cover border border-white/20 shadow-md shrink-0" 
                  />
                  <p className="text-sm sm:text-base text-slate-100 font-semibold leading-relaxed">
                    "Our mission is to make financial and banking solutions more accessible, transparent and easier to understand for our clients."
                  </p>
                </div>

                {/* Key Mission Pillars */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5 border border-cyan-500/30">
                      <FaCheck className="text-[10px]" />
                    </div>
                    <span><strong className="text-white">Demystify Banking:</strong> Breaking down complex eligibility criteria into clear, actionable steps.</span>
                  </div>

                  <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5 border border-cyan-500/30">
                      <FaCheck className="text-[10px]" />
                    </div>
                    <span><strong className="text-white">Complete Transparency:</strong> Open, upfront guidance on documentation, pricing, and bank policies.</span>
                  </div>

                  <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5 border border-cyan-500/30">
                      <FaCheck className="text-[10px]" />
                    </div>
                    <span><strong className="text-white">Empower Client Growth:</strong> Connecting businesses with the liquidity they need to scale.</span>
                  </div>
                </div>

              </div>

              {/* Bottom Tag */}
              <div className="relative z-10 mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-cyan-300 font-semibold">
                <span>FundFlow Advisory Client Promise</span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              </div>

            </div>

            {/* Vision Card (Growth Green & Cyan Theme) */}
            <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#06173A] via-[#0A2F3D] to-[#062419] text-white shadow-2xl border border-emerald-500/20 flex flex-col justify-between relative overflow-hidden group hover:border-emerald-400 transition-all duration-300">
              
              {/* Background Watermark & Glow */}
              <div className="absolute -right-6 -bottom-6 text-white/[0.04] text-9xl font-black select-none pointer-events-none font-mono">
                VISION
              </div>
              <div className="absolute top-0 right-0 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-500 p-0.5 shadow-lg shadow-emerald-500/30">
                      <div className="w-full h-full bg-[#06173A] rounded-[14px] flex items-center justify-center text-emerald-400 text-2xl">
                        <FaEye />
                      </div>
                    </div>
                    <div>
                      <span className="text-[11px] font-extrabold tracking-widest uppercase text-emerald-400 block">
                        Future Horizon
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-white">
                        Our Vision
                      </h3>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold rounded-full border border-emerald-400/30">
                    Where We're Headed
                  </span>
                </div>

                {/* Core Vision Statement with Visual Thumbnail */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col sm:flex-row items-center gap-4">
                  <img 
                    src={globeImg} 
                    alt="FundFlow Vision Horizon" 
                    className="w-full sm:w-28 h-20 rounded-xl object-cover border border-white/20 shadow-md shrink-0 bg-blue-900/30" 
                  />
                  <p className="text-sm sm:text-base text-slate-100 font-semibold leading-relaxed">
                    "To become a trusted financial and banking consultancy in the UAE by making banking and financing solutions easier to understand and access for individuals and businesses."
                  </p>
                </div>

                {/* Key Vision Pillars */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/30">
                      <FaCheck className="text-[10px]" />
                    </div>
                    <span><strong className="text-white">Institutional Trust:</strong> Establishing the benchmark for reliable, regulated financial advisory.</span>
                  </div>

                  <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/30">
                      <FaCheck className="text-[10px]" />
                    </div>
                    <span><strong className="text-white">Ecosystem Leadership:</strong> Expanding multi-bank partnerships for seamless financing access.</span>
                  </div>

                  <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/30">
                      <FaCheck className="text-[10px]" />
                    </div>
                    <span><strong className="text-white">Enduring Impact:</strong> Supporting sustainable SME and corporate growth across UAE emirates.</span>
                  </div>
                </div>

              </div>

              {/* Bottom Tag */}
              <div className="relative z-10 mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-emerald-300 font-semibold">
                <span>Finance Smarter. Grow Stronger.</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>

            </div>

          </div>

          {/* Central Connecting Motto Ribbon */}
          <div className="mt-12 max-w-4xl mx-auto p-6 rounded-2xl bg-gradient-to-r from-blue-50 via-cyan-50 to-emerald-50 border border-cyan-200/80 shadow-sm flex items-center justify-center gap-4 text-center">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 text-white flex items-center justify-center text-lg shrink-0 shadow-md">
                <FaHandshake />
              </div>
              <div className="text-center sm:text-left">
                <h4 className="text-sm font-bold text-navy-900">FundFlow Advisory Core Commitment</h4>
                <p className="text-xs text-slate-600 font-medium">Professional Guidance • Transparent Communication • Personalised Solutions</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Our Approach Section (6-Step Structured Pathway) */}
      <section className="py-20 lg:py-24 bg-slate-50/70 border-b border-slate-100/80">
        <div className="section-container">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="page-hero-badge">
              Methodology & Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              Our <span className="brand-text-gradient">Approach</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium">
              We believe every client deserves a solution based on their individual circumstances. Our approach is built around:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {approachSteps.map((step, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl p-7 border border-slate-200/90 hover:border-cyan-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-blue-100 group-hover:text-blue-600 font-mono transition-colors">
                      {step.num}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <FaCompass />
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-navy-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Who We Serve Section (7 Demographics) */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="section-container">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="page-hero-badge">
              Client Sectors
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              Who We <span className="brand-text-gradient">Serve</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl mx-auto">
              Whether you are looking for your first business facility or additional funding for an established company, FundFlow Advisory can help you understand your available options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetAudience.map((item, idx) => (
              <div 
                key={idx}
                className="p-7 rounded-2xl bg-slate-50/70 border border-slate-200/90 hover:border-cyan-300 hover:bg-white hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 group flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm">
                  <FaCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-navy-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Slogan Banner */}
          <div className="mt-16 text-center gradient-banner p-8 sm:p-12">
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white">FundFlow Advisory</h3>
            <p className="text-cyan-50 font-bold text-lg sm:text-xl mt-2 tracking-wide">
              Finance Smarter. Grow Stronger.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => onOpenConsultation('About Us Page CTA')}
                className="px-8 py-3.5 bg-white text-navy-900 hover:bg-slate-50 font-bold text-sm rounded-xl transition-all shadow-lg inline-flex items-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Discuss Your Requirements</span>
                <FaArrowRight className="w-4 h-4 text-blue-600" />
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default About;
