import React from 'react';
import { 
  FaExchangeAlt, FaHardHat, FaShoppingCart, FaTruck, 
  FaUserMd, FaBuilding, FaArrowRight 
} from 'react-icons/fa';

const IndustrySectors = ({ onOpenConsultation }) => {
  const sectors = [
    {
      icon: FaExchangeAlt,
      title: "Commercial & General Trading",
      desc: "Letter of Credit (LC), Import/Export trade lines, inventory financing, and supplier payment facilities.",
      facility: "Trade Lines & LC"
    },
    {
      icon: FaHardHat,
      title: "Contracting & Engineering",
      desc: "Project-specific financing, performance bonds, advance payment guarantees, and working capital lines.",
      facility: "Project & Bond Facilities"
    },
    {
      icon: FaShoppingCart,
      title: "Retail & E-Commerce",
      desc: "Merchant POS financing based on card transactions, stock expansion loans, and working capital.",
      facility: "POS & Merchant Loans"
    },
    {
      icon: FaTruck,
      title: "Logistics, Fleet & Transport",
      desc: "Commercial logistics credit lines, heavy equipment asset loans, and freight working capital.",
      facility: "Asset & Fleet Finance"
    },
    {
      icon: FaUserMd,
      title: "Healthcare & Professional Services",
      desc: "Specialized credit lines and practice financing for clinics, consultancies, and licensed entities.",
      facility: "Practice Finance"
    },
    {
      icon: FaBuilding,
      title: "Real Estate & Property Investors",
      desc: "Mortgage consultancy for residential, commercial buildings, plots, and equity release refinancing.",
      facility: "Mortgage Consultancy"
    }
  ];

  return (
    <section className="py-20 bg-slate-50/70 border-b border-slate-100/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="page-hero-badge">
            Industry Focus
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
            Sectors We <span className="brand-text-gradient">Serve Across the UAE</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium">
            We structure tailored banking solutions aligned with the operating dynamics, cash flow cycles, and capital requirements of diverse industries.
          </p>
        </div>

        {/* Sectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sector, index) => {
            const Icon = sector.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-7 border border-slate-200/80 hover:border-cyan-300 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:via-cyan-500 group-hover:to-emerald-500 group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-sm">
                      <Icon />
                    </div>
                    <span className="px-3 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-full">
                      {sector.facility}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-navy-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {sector.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium mb-4">
                    {sector.desc}
                  </p>
                </div>

                <button
                  onClick={() => onOpenConsultation(`${sector.title} Financing`)}
                  className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors group/btn"
                >
                  <span>Discuss Sector Requirements</span>
                  <FaArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default IndustrySectors;
