import React from 'react';
import { 
  FaUniversity, FaShieldAlt, FaFileContract, FaChartLine, 
  FaHandshake, FaCheckCircle, FaArrowRight, FaWhatsapp, 
  FaAward, FaCoins, FaCheck, FaBuilding, FaUserCheck
} from 'react-icons/fa';

const ComparisonMatrix = ({ onOpenConsultation }) => {
  const advantages = [
    {
      num: "01",
      icon: FaUniversity,
      tag: "Lender Breadth",
      title: "Multi-Bank Institutional Network",
      desc: "Rather than being restricted to one bank's rigid lending criteria, we provide direct connectivity across leading UAE national, Islamic, and international banks to identify institutions with active lending appetite for your profile.",
      points: ["20+ UAE banking partners", "Commercial & Islamic options", "Tailored credit facilities"]
    },
    {
      num: "02",
      icon: FaShieldAlt,
      tag: "Risk Mitigation",
      title: "Pre-Application Eligibility Screening",
      desc: "Blind applications can lead to rejections that negatively impact your credit record. We thoroughly pre-screen your financial position, Debt-Burden Ratio (DBR), and AECB criteria before initiating any formal submission.",
      points: ["Pre-submission policy review", "AECB score protection", "Minimized rejection risks"]
    },
    {
      num: "03",
      icon: FaFileContract,
      tag: "Audit & Compilation",
      title: "Bank-Ready File Structuring & Audit",
      desc: "Incomplete or poorly presented files cause weeks of underwriting delay. Our team organizes, verifies, and packages your financial statements, audit reports, VAT returns, and corporate dossiers into compliant, bank-ready files.",
      points: ["Audit-grade dossier packaging", "Clear revenue & cash-flow narrative", "Accelerated underwriter evaluation"]
    },
    {
      num: "04",
      icon: FaChartLine,
      tag: "Cost Efficiency",
      title: "Competitive Rate & Facility Optimization",
      desc: "We perform an unbiased market comparison of profit rates, financing tenures, processing fees, and collateral requirements across institutions to negotiate the most advantageous borrowing terms for your business.",
      points: ["Transparent margin comparison", "Optimized tenure & repayment structures", "Zero hidden borrowing fees"]
    },
    {
      num: "05",
      icon: FaHandshake,
      tag: "Relationship Advocacy",
      title: "Dedicated Banking Liaisons & Follow-Up",
      desc: "You won't get stuck in branch queues. We coordinate directly with senior bank relationship managers and credit teams, providing continuous follow-up from application filing through to sanction letter and disbursement.",
      points: ["Direct relationship manager liaison", "Proactive milestone updates", "End-to-end disbursement coordination"]
    }
  ];

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to consult with an advisor regarding financing options.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <section className="py-20 bg-slate-50/70 border-b border-slate-100/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Split Layout: Sticky Overview on Left + Clean Timeline Flow on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Sticky Section Header & Value Highlights (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span>The Advisory Advantage</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-navy-900 tracking-tight leading-[1.18]">
              The <span className="brand-text-gradient">FundFlow Advisory</span> Advantage
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              Navigating UAE banking and finance requires specialized market knowledge. We act as your strategic advocate, connecting you with suitable financial institutions while structuring applications for optimal success.
            </p>

            {/* Quick Metrics Bar */}
            <div className="py-4 border-y border-slate-200/80 grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-black text-navy-900">20+</div>
                <div className="text-xs text-slate-500 font-medium">UAE Partner Banks</div>
              </div>
              <div>
                <div className="text-2xl font-black text-blue-600">100%</div>
                <div className="text-xs text-slate-500 font-medium">Pre-Audited Files</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={onOpenConsultation}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
              >
                <span>Request Consultation</span>
                <FaArrowRight className="w-3 h-3" />
              </button>
              <button
                onClick={handleWhatsApp}
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </button>
            </div>

            {/* Trust Note */}
            <p className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5 pt-1">
              <FaShieldAlt className="text-emerald-500 shrink-0" />
              <span>Confidential evaluation • UAE Central Bank compliance</span>
            </p>

          </div>

          {/* Right Column: Clean Non-Box Timeline Flow (7 cols) */}
          <div className="lg:col-span-7 divide-y divide-slate-200">
            {advantages.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={item.num}
                  className={`py-8 first:pt-0 last:pb-0 flex items-start gap-5 sm:gap-7 group transition-all`}
                >
                  {/* Left Number / Icon Column */}
                  <div className="shrink-0 flex flex-col items-center">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 group-hover:shadow-md group-hover:shadow-blue-600/20 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-black text-slate-400 mt-2">
                      {item.num}
                    </span>
                  </div>

                  {/* Right Content */}
                  <div className="flex-1 space-y-2.5">
                    
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-navy-900 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                      {item.desc}
                    </p>

                    {/* Inline Checkpoint Pills */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
                      {item.points.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
                          <FaCheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default ComparisonMatrix;
