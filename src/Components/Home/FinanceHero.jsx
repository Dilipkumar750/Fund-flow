import React, { useState } from 'react';
import { 
  FaChevronRight, FaWhatsapp, FaShieldAlt, FaBriefcase, FaBuilding, 
  FaChartLine, FaCheckCircle, FaCalculator, FaExchangeAlt, FaArrowRight,
  FaCoins, FaHome, FaUserCheck, FaPercent, FaClock, FaLock, FaAward
} from 'react-icons/fa';
import logoImg from '../../assets/logo.png';

const FinanceHero = ({ onOpenConsultation }) => {
  const [activeTab, setActiveTab] = useState('business');
  const [loanAmount, setLoanAmount] = useState(1500000);
  const [tenureYears, setTenureYears] = useState(3);

  const productDetails = {
    business: {
      name: "Business & SME Loans",
      min: 200000,
      max: 15000000,
      step: 100000,
      baseRate: 9.44,
      maxTenor: 4,
      type: "Commercial Facility",
      tag: "Business Growth"
    },
    mortgage: {
      name: "Mortgage Consultancy",
      min: 1000000,
      max: 30000000,
      step: 500000,
      baseRate: 3.5,
      maxTenor: 25,
      type: "Property Finance",
      tag: "Residential & Investment"
    },
    personal: {
      name: "Personal Finance",
      min: 50000,
      max: 2000000,
      step: 25000,
      baseRate: 9.44,
      maxTenor: 4,
      type: "Individual Loans",
      tag: "Salaried & Self-Employed"
    }
  };

  const currentProduct = productDetails[activeTab];

  // Estimated monthly repayment calculation (indicative benchmark)
  const monthlyRate = (currentProduct.baseRate / 100) / 12;
  const totalMonths = tenureYears * 12;
  const estimatedMonthly = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
    (Math.pow(1 + monthlyRate, totalMonths) - 1)
  );

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello FundFlow Advisory! I am inquiring about ${currentProduct.name} for an estimated amount of AED ${loanAmount.toLocaleString()} over ${tenureYears} years.`
    );
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <section className="relative py-16 lg:py-24 overflow-hidden border-b border-slate-100/80">
      
      {/* Dynamic Ambient Mesh Glows */}
      <div className="absolute top-10 left-10 w-[550px] h-[550px] bg-blue-500/[0.08] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[500px] bg-emerald-500/[0.08] rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-400/[0.05] rounded-full blur-[160px] pointer-events-none" />

      {/* Tech Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#0057FF_1.5px,transparent_1.5px)] [background-size:28px_28px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Positioning & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left animate-slide-right">
            
            {/* Branded Trust Pill with Logo */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/95 border border-cyan-200/90 text-navy-900 text-xs font-bold tracking-wide shadow-md shadow-blue-500/5 backdrop-blur-sm">
              <img src={logoImg} alt="FundFlow Logo" className="h-6 w-auto object-contain" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-slate-700 font-semibold border-l border-slate-200 pl-2 text-[11px] uppercase tracking-wider">
                UAE Banking Advisory Partner
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-navy-900 leading-[1.12]">
              Fund<span className="brand-text-gradient">Flow</span> Advisory
            </h1>

            {/* Sub-headline / Tagline */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-800 tracking-tight">
              Finance Smarter. <span className="brand-text-gradient">Grow Stronger.</span>
            </h2>

            {/* Description */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium max-w-2xl">
              At <strong className="text-navy-900 font-bold">FundFlow Advisory</strong>, we help individuals, entrepreneurs and businesses navigate UAE banking and financing solutions with greater clarity and confidence. From business loans and SME finance to trade finance, mortgage consultancy and working capital, our team connects clients with suitable banking institutions.
            </p>

            {/* Key Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/80 border border-slate-200/80 shadow-sm backdrop-blur-sm hover:border-blue-300 transition-colors">
                <FaCheckCircle className="text-emerald-500 text-base shrink-0" />
                <span className="text-xs font-bold text-navy-900">Multi-Bank Solution Matching</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/80 border border-slate-200/80 shadow-sm backdrop-blur-sm hover:border-blue-300 transition-colors">
                <FaCheckCircle className="text-emerald-500 text-base shrink-0" />
                <span className="text-xs font-bold text-navy-900">20+ Years UAE Banking Leadership</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/80 border border-slate-200/80 shadow-sm backdrop-blur-sm hover:border-blue-300 transition-colors">
                <FaCheckCircle className="text-emerald-500 text-base shrink-0" />
                <span className="text-xs font-bold text-navy-900">End-to-End Documentation Support</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/80 border border-slate-200/80 shadow-sm backdrop-blur-sm hover:border-blue-300 transition-colors">
                <FaCheckCircle className="text-emerald-500 text-base shrink-0" />
                <span className="text-xs font-bold text-navy-900">100% Confidential Advisory</span>
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="pt-3 flex flex-wrap gap-4 items-center">
              <button
                onClick={() => onOpenConsultation('General Advisory')}
                className="btn-brand-gradient px-8 py-3.5 text-sm font-bold flex items-center gap-2.5 shadow-xl shadow-blue-500/20"
              >
                <span>Get a Free Consultation</span>
                <FaChevronRight className="w-3 h-3 text-cyan-100" />
              </button>

              <button
                onClick={handleWhatsApp}
                className="px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                <FaWhatsapp className="w-5 h-5 text-white" />
                <span>WhatsApp Us</span>
              </button>
            </div>

          </div>

          {/* Right Column: Live Interactive UAE Finance Estimator */}
          <div className="lg:col-span-5 relative animate-slide-left">
            <div className="relative mx-auto max-w-lg bg-white/90 backdrop-blur-xl border border-slate-200/90 rounded-3xl p-6 sm:p-7 shadow-2xl shadow-blue-900/10">
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-cyan-500 to-emerald-500 p-0.5 shadow-md">
                    <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center text-blue-600">
                      <FaCalculator className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-navy-900">UAE Financing Estimator</h3>
                    <p className="text-[11px] text-slate-500 font-medium">Indicative Banking Pre-Check</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                  Live Preview
                </span>
              </div>

              {/* Product Selector Tabs */}
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100/90 rounded-2xl my-5 text-center">
                {[
                  { id: 'business', label: 'Business' },
                  { id: 'mortgage', label: 'Mortgage' },
                  { id: 'personal', label: 'Personal' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setLoanAmount(productDetails[tab.id].min * 3 || 1000000);
                      setTenureYears(tab.id === 'mortgage' ? 25 : Math.min(tenureYears, productDetails[tab.id].maxTenor));
                    }}
                    className={`py-2 text-xs font-bold rounded-xl transition-all ${
                      activeTab === tab.id
                        ? 'bg-white text-blue-600 shadow-sm border border-slate-200/60'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Slider for Amount */}
              <div className="space-y-3 mb-5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">Estimated Requirement:</label>
                  <span className="text-base font-black text-navy-900 font-mono">
                    AED {loanAmount.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={currentProduct.min}
                  max={currentProduct.max}
                  step={currentProduct.step}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>AED {(currentProduct.min / 1000).toLocaleString()}K</span>
                  <span>AED {(currentProduct.max / 1000000).toLocaleString()}M</span>
                </div>
              </div>

              {/* Slider for Tenure */}
              <div className="space-y-3 mb-5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">Target Facility Tenure:</label>
                  <span className="text-xs font-bold text-blue-600">
                    {tenureYears} {tenureYears === 1 ? 'Year' : 'Years'} ({totalMonths} Months)
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(currentProduct.maxTenor <= 5 
                    ? Array.from({ length: currentProduct.maxTenor }, (_, i) => i + 1)
                    : [5, 10, 15, 20, 25]
                  ).map((y) => (
                    <button
                      key={y}
                      onClick={() => setTenureYears(y)}
                      className={`py-1.5 px-3 text-xs font-bold rounded-xl border transition-all ${
                        tenureYears === y
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {y}Y
                    </button>
                  ))}
                </div>
              </div>

              {/* Indicative Calculation Display */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 via-navy-900 to-blue-950 text-white shadow-lg mb-5">
                <div className="flex items-center justify-between text-xs text-cyan-200 pb-2 border-b border-white/10 font-medium">
                  <span>Indicative Repayment / Month:</span>
                  <span className="flex items-center gap-1">
                    <FaPercent className="text-[10px] text-emerald-400" />
                    ~{currentProduct.baseRate}% p.a.
                  </span>
                </div>
                <div className="pt-2 flex items-baseline justify-between">
                  <div className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">
                    AED {estimatedMonthly.toLocaleString()}
                    <span className="text-xs font-normal text-slate-400 ml-1">/mo*</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                    Fast Track
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <button
                  onClick={() => onOpenConsultation(`${currentProduct.name} - AED ${loanAmount.toLocaleString()}`)}
                  className="w-full py-3.5 btn-brand-gradient text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2"
                >
                  <span>Request Full Evaluation</span>
                  <FaArrowRight className="text-xs" />
                </button>
                
                <p className="text-[10px] text-center text-slate-400 font-medium">
                  *Indicative estimate. Final rates & terms subject to bank approval.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FinanceHero;
