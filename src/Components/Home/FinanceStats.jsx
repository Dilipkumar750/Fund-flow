import React from 'react';
import { FaAward, FaUniversity, FaLayerGroup, FaShieldAlt, FaHandshake, FaCoins } from 'react-icons/fa';

const FinanceStats = () => {
  const stats = [
    {
      icon: FaAward,
      number: "20+",
      unit: "Years",
      label: "UAE Banking Experience",
      desc: "Deep knowledge of UAE lending guidelines and credit policies."
    },
    {
      icon: FaLayerGroup,
      number: "12+",
      unit: "Solutions",
      label: "Financing Products",
      desc: "Business, SME, Fleet Finance, Mortgages & Personal Finance."
    },
    {
      icon: FaUniversity,
      number: "20+",
      unit: "Partners",
      label: "Banking Institutions",
      desc: "Access to top UAE conventional and Islamic banks."
    },
    {
      icon: FaShieldAlt,
      number: "100%",
      unit: "Tailored",
      label: "Client Focus",
      desc: "Customized solutions built around your exact financial profile."
    }
  ];

  return (
    <section className="py-12 bg-white/70 backdrop-blur-sm border-b border-slate-100/80 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-cyan-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1.5 transition-all duration-300 group flex items-start gap-4 animate-fade-in-up"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-cyan-100 text-blue-600 flex items-center justify-center text-xl shrink-0 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:via-cyan-500 group-hover:to-emerald-500 group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm">
                  <Icon />
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-black text-navy-900 font-mono tracking-tight">
                      {stat.number}
                    </span>
                    <span className="text-xs font-extrabold text-blue-600 uppercase tracking-wider">
                      {stat.unit}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 mt-0.5">
                    {stat.label}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed font-medium">
                    {stat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FinanceStats;
