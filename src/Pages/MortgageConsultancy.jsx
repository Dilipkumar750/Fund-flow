import React from 'react';
import { 
  FaHome, FaChartLine, FaKey, FaSyncAlt, FaExchangeAlt, 
  FaFileContract, FaUserTie, FaUserGraduate, FaCheckCircle, 
  FaArrowRight, FaWhatsapp, FaShieldAlt, FaInfoCircle, FaFileInvoiceDollar,
  FaCalculator, FaBuilding, FaUserCheck
} from 'react-icons/fa';

const MortgageConsultancy = ({ onOpenConsultation }) => {
  const mortgageServices = [
    { 
      icon: FaHome, 
      title: "Residential Mortgage Consultancy",
      desc: "Tailored guidance for buying primary residential homes and villas across the UAE."
    },
    { 
      icon: FaChartLine, 
      title: "Investment Property Finance",
      desc: "Financing advisory for real estate investors looking to build or expand their rental property portfolio."
    },
    { 
      icon: FaKey, 
      title: "Property Purchase Finance",
      desc: "Guidance on end-to-end financing for ready-to-move properties, off-plan options, and land acquisitions."
    },
    { 
      icon: FaSyncAlt, 
      title: "Refinancing Guidance",
      desc: "Explore refinancing your existing mortgage to secure competitive rates or release equity."
    },
    { 
      icon: FaExchangeAlt, 
      title: "Buyout / Transfer Guidance",
      desc: "Assistance with transferring existing mortgage facilities to another lender with favorable terms."
    },
    { 
      icon: FaFileContract, 
      title: "Mortgage Application Support",
      desc: "Comprehensive documentation review and application coordination through the banking approval stage."
    },
    { 
      icon: FaUserTie, 
      title: "Self-Employed Mortgage Consultancy",
      desc: "Specialized assistance tailored to business owners and self-employed professionals with complex income structures."
    },
    { 
      icon: FaUserGraduate, 
      title: "Salaried Individual Mortgage Consultancy",
      desc: "Dedicated support for salaried professionals seeking competitive rates based on employer category and salary profile."
    }
  ];

  const approachItems = [
    { title: "Income Profile", desc: "Evaluating your stable income streams, salary or business drawings to determine borrowing power." },
    { title: "Employment or Business Status", desc: "Assessing employment length, company listing status, or trading history for self-employed applicants." },
    { title: "Existing Financial Commitments", desc: "Reviewing existing liabilities and Debt Burden Ratio (DBR) calculations under UAE Central Bank guidelines." },
    { title: "Property Requirement", desc: "Understanding the property type, valuation, location, developer standing, and project completion status." },
    { title: "Financing Requirement", desc: "Identifying the loan-to-value (LTV) requirement, preferred tenure, and fixed vs. variable rate preferences." },
    { title: "Available Documentation", desc: "Guiding you on assembling bank statements, salary certificates, AECB reports, and title deeds." }
  ];

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to inquire about Mortgage Consultancy and property financing options.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white text-navy-900">

      {/* Hero Banner */}
      <section className="page-hero relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-cyan-50/50 rounded-full blur-3xl pointer-events-none" />
        
        <div className="section-container relative z-10">
          <span className="page-hero-badge">Property & Real Estate Financing</span>
          <h1 className="page-hero-title">
            Mortgage <span className="text-blue-600">Consultancy</span>
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-700 mb-3">
            Helping You Navigate Property Finance in the UAE
          </h2>
          <p className="page-hero-subtitle">
            Buying a property is an important financial decision. Understanding financing options, eligibility requirements and documentation can make the process easier. FundFlow Advisory provides mortgage consultancy and application support for eligible customers exploring property financing options in the UAE.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get a Mortgage Consultation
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

      {/* Mortgage Services Grid */}
      <section className="py-20 bg-slate-50/60 border-y border-slate-100">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
              Comprehensive Property Finance
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mt-4 mb-4 tracking-tight">
              Our Mortgage Services
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              We connect you with leading UAE banks and financial institutions for varied residential and commercial property financing requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mortgageServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-blue-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                      <Icon />
                    </div>
                    <h3 className="text-lg font-bold text-navy-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
                Structured & Personalized
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mt-4 mb-5 tracking-tight">
                Our Approach to Property Financing
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                We believe every client deserves a solution tailored to their specific financial profile. We begin by thoroughly understanding your unique background before evaluating lending structures.
              </p>
              <div className="p-5 bg-blue-50/60 rounded-2xl border border-blue-100 mb-6">
                <div className="flex items-start gap-3.5">
                  <FaInfoCircle className="text-blue-600 text-xl flex-shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Based on the information provided, we help you understand relevant financing options and application requirements. Final approval, interest/profit rate, financing amount, tenure and other terms are subject to the relevant bank or financial institution's policies and credit assessment.
                  </p>
                </div>
              </div>
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 hover:bg-blue-600 text-white font-medium rounded-xl transition-all duration-300 shadow-md"
              >
                Schedule Mortgage Evaluation
                <FaArrowRight className="text-sm" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {approachItems.map((item, index) => (
                  <div 
                    key={index}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 font-bold text-xs flex items-center justify-center flex-shrink-0">
                        0{index + 1}
                      </div>
                      <h4 className="font-bold text-navy-900 text-base">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-slate-600 text-sm pl-10 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-600 via-blue-700 to-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="section-container relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 tracking-tight">
            Planning to Buy a Property?
          </h2>
          <p className="text-blue-100 text-base sm:text-lg mb-8 leading-relaxed">
            Speak with FundFlow Advisory before starting your financing journey to understand the best options available across UAE banks.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 bg-white hover:bg-blue-50 text-blue-900 font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Contact Us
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

export default MortgageConsultancy;
