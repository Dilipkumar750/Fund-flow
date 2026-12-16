import React from 'react';
import { 
  FaFileContract, FaShip, FaGlobeAmericas, FaReceipt, FaCoins,
  FaUniversity, FaTruck, FaBriefcase, FaCheckCircle, FaArrowRight, FaWhatsapp
} from 'react-icons/fa';
import logoImg from '../assets/logo.png';
import globeImg from '../assets/globe.webp';

const TradeFinance = ({ onOpenConsultation }) => {
  const services = [
    { icon: FaFileContract, title: "Letter of Credit (LC)" },
    { icon: FaShip, title: "Import Finance" },
    { icon: FaGlobeAmericas, title: "Export Finance" },
    { icon: FaReceipt, title: "Invoice Discounting" },
    { icon: FaCoins, title: "Working Capital Solutions" },
    { icon: FaUniversity, title: "Trade-related Banking Facilities" },
    { icon: FaTruck, title: "Supplier Payment Solutions" },
    { icon: FaBriefcase, title: "Business Banking Support" },
  ];

  const beneficiaries = [
    "Trading companies",
    "Importers",
    "Exporters",
    "Distributors",
    "Wholesalers",
    "Established SMEs",
    "Companies with regular supplier transactions"
  ];

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to discuss trade finance solutions.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white text-navy-900">

      {/* Hero Banner */}
      <section className="page-hero relative">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl pointer-events-none" />
        <div className="section-container relative z-10">
          <span className="page-hero-badge">Trade Finance</span>
          <h1 className="page-hero-title">
            Trade Finance <span className="text-blue-600">Solutions</span>
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-700 mb-2">
            Supporting Your Trading & Business Transactions
          </h2>
          <p className="page-hero-subtitle">
            Trade finance can help eligible businesses manage the financial requirements associated with purchasing, importing, exporting and supplying goods. FundFlow Advisory provides consultancy and application support for businesses exploring trade finance facilities in the UAE.
          </p>
        </div>
      </section>

      {/* Trade Finance Services */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="page-hero-badge">Trade Solutions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
              Our Trade Finance <span className="text-blue-600">Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {services.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-sm group cursor-pointer"
                onClick={() => onOpenConsultation(item.title)}
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-md shadow-blue-600/20">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-navy-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Can Benefit + How We Help */}
      <section className="py-20 bg-slate-50/60 border-y border-slate-100">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Who Can Benefit */}
            <div className="space-y-6">
              <span className="page-hero-badge">Eligibility</span>
              <h2 className="text-3xl font-extrabold text-navy-900">
                Who Can <span className="text-blue-600">Benefit?</span>
              </h2>
              <p className="text-slate-600 text-sm font-medium">
                Trade finance solutions may be relevant to:
              </p>
              <div className="space-y-3">
                {beneficiaries.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                    <FaCheckCircle className="text-emerald-500 w-4 h-4 shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* How We Help */}
            <div className="space-y-6">
              <span className="page-hero-badge">Our Approach</span>
              <h2 className="text-3xl font-extrabold text-navy-900">
                How We <span className="text-blue-600">Help</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                We understand your business model and trade requirements, review the relevant information and guide you through the available banking options.
              </p>
              <div className="p-5 bg-white border-l-4 border-blue-600 rounded-r-2xl">
                <p className="text-slate-700 text-sm leading-relaxed font-medium">
                  The final facility, amount, pricing and approval remain subject to the respective bank's policies, eligibility criteria and credit assessment.
                </p>
              </div>

              <div className="rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl bg-white space-y-0 mt-6">
                <div className="h-44 relative w-full overflow-hidden bg-slate-900">
                  <img 
                    src={globeImg} 
                    alt="International Trade & Letter of Credit" 
                    className="w-full h-full object-cover opacity-80" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/60 to-transparent" />
                  <div className="absolute top-3 left-3 p-2 bg-white/95 rounded-xl shadow-md">
                    <img src={logoImg} alt="FundFlow Logo" className="h-5 w-auto" />
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-widest block">
                      Cross-Border & Domestic Facilities
                    </span>
                    <h4 className="text-base font-bold">Import, Export, LC & Supplier Credit</h4>
                  </div>
                </div>

                <div className="p-6 bg-white space-y-4">
                  <h3 className="text-base font-bold text-navy-900">Discuss Your Trade Finance Requirement</h3>
                  <p className="text-slate-600 text-xs font-medium leading-relaxed">
                    Speak with our trade advisors to structure letters of credit, invoice discounting, and supplier facilities across UAE banks.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      onClick={() => onOpenConsultation('Trade Finance')}
                      className="flex-1 py-3 btn-brand-gradient text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/20"
                    >
                      <span>Request a Consultation</span>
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
        </div>
      </section>

    </div>
  );
};

export default TradeFinance;
