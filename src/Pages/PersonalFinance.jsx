import React from 'react';
import { 
  FaUserAlt, FaCompressArrowsAlt, FaMoneyCheckAlt, FaUserTie, 
  FaUserMd, FaCheckCircle, FaArrowRight, 
  FaWhatsapp, FaShieldAlt, FaListUl, FaFileSignature, 
  FaLayerGroup, FaHandsHelping, FaFileInvoice
} from 'react-icons/fa';

const PersonalFinance = ({ onOpenConsultation }) => {
  const assistItems = [
    {
      icon: FaUserAlt,
      title: "Personal Finance",
      desc: "Unsecured and flexible personal financing facilities designed to meet personal, educational, medical, or family requirements."
    },
    {
      icon: FaCompressArrowsAlt,
      title: "Debt Consolidation Options",
      desc: "Solutions to combine multiple existing liabilities into a single, manageable monthly installment with potentially lower rates."
    },
    {
      icon: FaMoneyCheckAlt,
      title: "Salary Transfer Finance",
      desc: "Financing options available for eligible salaried individuals with salary transfer to partner banking institutions."
    },
    {
      icon: FaUserTie,
      title: "Self-Employed Personal Finance",
      desc: "Specialized personal finance solutions for business owners, partners, and self-employed professionals."
    },
    {
      icon: FaUserMd,
      title: "Financing for Eligible Professionals",
      desc: "Tailored programs with preferential rates and higher limits for doctors, engineers, pilots, and other eligible professionals."
    }
  ];

  const whyConsultPoints = [
    {
      icon: FaListUl,
      title: "General Eligibility Requirements",
      desc: "Clarifying minimum salary limits, age thresholds, employer listing categories, and banking history criteria across UAE banks."
    },
    {
      icon: FaFileInvoice,
      title: "Required Documentation",
      desc: "Guidance on gathering salary certificates, Emirates ID, bank statements, AECB reports, and liability letters accurately."
    },
    {
      icon: FaLayerGroup,
      title: "Available Financing Structures",
      desc: "Comparing conventional personal loans and Sharia-compliant Islamic financing alternatives suited to your preferences."
    },
    {
      icon: FaHandsHelping,
      title: "Application Procedures",
      desc: "Coordinating smoothly with bank officers to submit clean applications and follow up on progress."
    },
    {
      icon: FaFileSignature,
      title: "Important Terms and Conditions",
      desc: "Understanding profit/interest rates (reducing vs flat), early settlement fees, processing charges, and insurance terms."
    }
  ];

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to explore personal financing options.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white text-navy-900">

      {/* Hero Banner */}
      <section className="page-hero relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-cyan-50/50 rounded-full blur-3xl pointer-events-none" />
        
        <div className="section-container relative z-10">
          <span className="page-hero-badge">Personal & Salaried Solutions</span>
          <h1 className="page-hero-title">
            Personal <span className="text-blue-600">Finance</span>
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-700 mb-3">
            Personal Financing Guidance in the UAE
          </h2>
          <p className="page-hero-subtitle">
            FundFlow Advisory assists eligible UAE residents in exploring personal financing options based on their income, employment status and financial profile.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get Personal Finance Consultation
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

      {/* We Can Assist With Grid */}
      <section className="py-20 bg-slate-50/60 border-y border-slate-100">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
              Tailored Personal Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mt-4 mb-4 tracking-tight">
              We Can Assist With
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Explore individual financing facilities designed around your career, income stability, and lifestyle goals in the UAE.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assistItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-7 border border-slate-200/80 hover:border-blue-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                      <Icon />
                    </div>
                    <h3 className="text-lg font-bold text-navy-900 mb-2.5 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Consult With Us Section */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
                Clear Guidance
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mt-4 mb-5 tracking-tight">
                Why Consult With Us?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Every bank has different eligibility requirements, risk appetites, and pricing tiers. Our role is to provide transparency and simplify the entire process so you make informed choices.
              </p>
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 mb-6">
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Our team helps simplify the application journey while the final decision regarding interest rates, loan limits, tenure, and approvals remains with the relevant bank or financial institution.
                </p>
              </div>
              <button
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-md transition-all duration-300"
              >
                <FaWhatsapp className="text-lg" />
                Discuss on WhatsApp
              </button>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {whyConsultPoints.map((point, index) => {
                const Icon = point.icon;
                return (
                  <div 
                    key={index}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg flex-shrink-0 mt-0.5">
                      <Icon />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy-900 text-base mb-1">
                        {point.title}
                      </h4>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-600 via-blue-700 to-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="section-container relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 tracking-tight">
            Have a Personal Finance Requirement?
          </h2>
          <p className="text-blue-100 text-base sm:text-lg mb-8 leading-relaxed">
            Contact FundFlow Advisory today for personalized guidance on eligible personal finance and credit options in the UAE.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 bg-white hover:bg-blue-50 text-blue-900 font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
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

export default PersonalFinance;
