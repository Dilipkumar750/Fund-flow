import React from 'react';
import { 
  FaBriefcase, FaStore, FaCoins, FaExpandArrowsAlt, FaCogs, FaCreditCard,
  FaTruck, FaBuilding, FaKey, FaCheckCircle,
  FaArrowRight, FaWhatsapp, FaComments, FaFileAlt, FaSearch, FaClipboardList,
  FaHandshake, FaUniversity, FaCertificate
} from 'react-icons/fa';
import logoImg from '../assets/logo.png';
import growthSuccessImg from '../assets/business-growth-success.jpeg';
import businessmenImg from '../assets/businessmen.jpeg';

const BusinessFinance = ({ onOpenConsultation }) => {
  const solutions = [
    { icon: FaBriefcase, title: "Business Loans" },
    { icon: FaStore, title: "SME Finance" },
    { icon: FaCoins, title: "Working Capital Finance" },
    { icon: FaExpandArrowsAlt, title: "Business Expansion Finance" },
    { icon: FaCogs, title: "Equipment & Asset Finance" },
    { icon: FaCreditCard, title: "Merchant/POS Finance" },
    { icon: FaTruck, title: "Fleet Finance" },
    { icon: FaBuilding, title: "Commercial Mortgage Loan" },
    { icon: FaKey, title: "Loan Against Property / Equity Release" },
  ];

  const beneficiaries = [
    "Existing UAE businesses",
    "SMEs",
    "Established companies",
    "Self-employed business owners",
    "Businesses seeking expansion funding",
    "Companies requiring working capital",
    "Businesses involved in trading and commercial activities"
  ];

  const processSteps = [
    { num: "1", icon: FaComments, title: "Consultation", desc: "We understand your business and funding requirement." },
    { num: "2", icon: FaFileAlt, title: "Profile Assessment", desc: "We review relevant business and financial information." },
    { num: "3", icon: FaSearch, title: "Solution Identification", desc: "We help identify financing options that may be relevant to your profile." },
    { num: "4", icon: FaClipboardList, title: "Documentation Support", desc: "We guide you on the documents generally required for the application." },
    { num: "5", icon: FaHandshake, title: "Application Coordination", desc: "We assist with coordinating the application process." },
    { num: "6", icon: FaUniversity, title: "Bank Decision", desc: "The final approval, financing amount, pricing and terms are determined by the relevant bank or financial institution." },
  ];

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to discuss business financing options.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white text-navy-900">

      {/* Hero Banner */}
      <section className="page-hero relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-emerald-50/40 rounded-full blur-3xl pointer-events-none" />
        <div className="section-container relative z-10">
          <span className="page-hero-badge">Business Finance</span>
          <h1 className="page-hero-title">
            Business <span className="text-blue-600">Finance Solutions</span>
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-700 mb-2">
            Funding Solutions for Your Business
          </h2>
          <p className="page-hero-subtitle">
            Business growth often requires access to the right financial resources. At FundFlow Advisory, we help UAE-based businesses explore suitable business financing options based on their requirements, financial profile and eligibility.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="page-hero-badge">Comprehensive Solutions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
              Our Business Finance <span className="text-blue-600">Solutions</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {solutions.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-sm group cursor-pointer"
                onClick={() => onOpenConsultation(item.title)}
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-md shadow-blue-600/20">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xs font-bold text-navy-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Can Benefit */}
      <section className="py-20 bg-slate-50/60 border-y border-slate-100">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="page-hero-badge">Eligibility</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
                Who Can <span className="text-blue-600">Benefit?</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base font-medium">
                Our consultancy services may be suitable for:
              </p>
              <div className="space-y-3">
                {beneficiaries.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <FaCheckCircle className="text-emerald-500 w-4 h-4 shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xl bg-white space-y-0">
              <div className="h-48 sm:h-56 relative w-full overflow-hidden">
                <img 
                  src={growthSuccessImg} 
                  alt="UAE Business Growth Financing" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/50 to-transparent" />
                <div className="absolute top-4 left-4 p-2 bg-white/95 rounded-xl shadow-md">
                  <img src={logoImg} alt="FundFlow Logo" className="h-5 w-auto" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-widest block">
                    Strategic Facilities
                  </span>
                  <h4 className="text-lg font-bold">Empowering UAE Commercial Enterprises</h4>
                </div>
              </div>

              <div className="p-7 bg-white space-y-4">
                <h3 className="text-lg font-bold text-navy-900">Ready to Explore Business Finance?</h3>
                <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                  Let us understand your business requirements and connect you with matching UAE banking facilities.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => onOpenConsultation('Business Finance')}
                    className="flex-1 py-3 btn-brand-gradient text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/20"
                  >
                    <span>Request Consultation</span>
                    <FaArrowRight className="w-3 h-3" />
                  </button>
                  <button
                    onClick={handleWhatsApp}
                    className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
                  >
                    <FaWhatsapp className="w-4 h-4" /> WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="page-hero-badge">Step-by-Step</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
              Our <span className="text-blue-600">Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="relative bg-slate-50/70 border border-slate-200/80 rounded-2xl p-6 transition-all hover:bg-white hover:border-blue-300 hover:shadow-xl hover:-translate-y-1 group"
              >
                <div className="absolute top-4 right-4 text-3xl font-black text-slate-200 group-hover:text-blue-600/20 transition-colors">
                  {step.num.padStart(2, '0')}
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold mb-4 shadow-md shadow-blue-600/20 group-hover:scale-110 transition-transform">
                  <step.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-navy-900 mb-2">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="section-container">
          <div className="gradient-banner p-8 sm:p-12 text-center max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Talk to Our Business Finance Team
            </h3>
            <p className="text-slate-200 text-sm sm:text-base mb-6 max-w-xl mx-auto font-medium">
              Let us understand your business requirement and help you explore available financing options.
            </p>
            <button
              onClick={() => onOpenConsultation('Business Finance')}
              className="px-8 py-3.5 bg-white text-blue-700 hover:bg-blue-50 font-extrabold text-sm rounded-xl shadow-xl transition-all inline-flex items-center gap-2"
            >
              <span>Contact FundFlow Advisory</span>
              <FaArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default BusinessFinance;
