import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaBriefcase, FaStore, FaCoins, FaTruck, 
  FaHome, FaUserCheck, FaBuilding, FaKey,
  FaArrowRight, FaChevronRight, FaCheckCircle, FaSearch, 
  FaLayerGroup, FaShieldAlt, FaClock, FaUniversity, FaBolt, FaThumbtack
} from 'react-icons/fa';
import logoImg from '../../assets/logo.png';
import growthSuccessImg from '../../assets/business-growth-success.jpeg';
import growthImg from '../../assets/growth.jpeg';
import globeImg from '../../assets/globe.webp';
import fundImg from '../../assets/fund.webp';
import coinsImg from '../../assets/coins.jpg';
import businessmenImg from '../../assets/businessmen.jpeg';
import businessLoanImg from '../../assets/businessloan.avif';
import smeLoanImg from '../../assets/sme-loan.webp';
import workingCapitalImg from '../../assets/Working-Capital.webp';

const KeyServicesGrid = ({ onOpenConsultation }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCardId, setActiveCardId] = useState(1);

  const categories = [
    { id: 'All', name: 'All Solutions (10)' },
    { id: 'Business', name: '🏢 Business & SME' },
    { id: 'Property', name: '🏡 Mortgage & Personal' },
  ];

  const services = [
    {
      id: 1,
      title: "Business Loans",
      category: "Business",
      icon: FaBriefcase,
      image: businessLoanImg,
      badge: "Most Popular",
      badgeColor: "bg-blue-600 text-white",
      desc: "Funding solutions for businesses looking to expand operations, purchase assets, manage cash flow or meet other business requirements.",
      route: "/business-finance",
      highlights: ["Expansion & Asset Purchase", "Flexible Repayment Tenures", "Tailored to UAE Companies"],
      turnaround: "5 - 7 Banking Days",
      target: "Operating UAE Companies & LLCs"
    },
    {
      id: 2,
      title: "SME Finance",
      category: "Business",
      icon: FaStore,
      image: smeLoanImg,
      badge: "SME Focus",
      badgeColor: "bg-cyan-600 text-white",
      desc: "Financing solutions designed for small and medium-sized enterprises based on their business profile, financial position and funding requirements.",
      route: "/business-finance",
      highlights: ["Profile-Based Structuring", "Collateral-Flexible Options", "Growth Capital Allocation"],
      turnaround: "5 - 10 Banking Days",
      target: "SMEs & Emerging Enterprises"
    },
    {
      id: 3,
      title: "Working Capital Finance",
      category: "Business",
      icon: FaCoins,
      image: workingCapitalImg,
      badge: "Liquidity",
      badgeColor: "bg-emerald-600 text-white",
      desc: "Solutions to help businesses manage day-to-day operating requirements, cash-flow gaps and working capital needs.",
      route: "/business-finance",
      highlights: ["Short-term Liquidity Support", "Overdraft & Revolving Credit", "Supplier Payment Alignment"],
      turnaround: "3 - 5 Banking Days",
      target: "Commercial & Industrial Firms"
    },
    {
      id: 4,
      title: "Fleet Finance",
      category: "Business",
      icon: FaTruck,
      image: growthSuccessImg,
      badge: "Vehicle Fleet",
      badgeColor: "bg-indigo-600 text-white",
      desc: "Financing solutions for businesses looking to acquire, expand or upgrade vehicle fleets for commercial and operational use.",
      route: "/business-finance",
      highlights: ["Commercial Vehicle Acquisition", "Asset-backed Facility", "Flexible Repayment Terms"],
      turnaround: "5 - 7 Banking Days",
      target: "Logistics & Transport Companies"
    },
    {
      id: 5,
      title: "Merchant & POS Finance",
      category: "Business",
      icon: FaCoins,
      image: coinsImg,
      badge: "POS Backed",
      badgeColor: "bg-cyan-700 text-white",
      desc: "Financing solutions for eligible businesses with card/POS transaction history and established business operations.",
      route: "/business-finance",
      highlights: ["Based on Monthly POS Volume", "Daily/Weekly Flexible Settlement", "Minimal Fixed Asset Needs"],
      turnaround: "3 - 5 Banking Days",
      target: "Retail, F&B & Hospitality"
    },
    {
      id: 6,
      title: "Mortgage Consultancy",
      category: "Property",
      icon: FaHome,
      image: fundImg,
      badge: "Real Estate",
      badgeColor: "bg-blue-600 text-white",
      desc: "Guidance for individuals and businesses exploring property financing options, including residential and investment property requirements.",
      route: "/mortgage-consultancy",
      highlights: ["Ready & Off-Plan Properties", "Equity Release & Buyouts", "Salaried & Self-Employed"],
      turnaround: "7 - 14 Banking Days",
      target: "Home Buyers & Property Investors"
    },
    {
      id: 7,
      title: "Commercial Mortgage Loan",
      category: "Property",
      icon: FaBuilding,
      image: growthImg,
      badge: "Commercial",
      badgeColor: "bg-blue-700 text-white",
      desc: "Mortgage financing solutions for businesses and investors looking to acquire commercial properties, offices, or income-generating assets.",
      route: "/mortgage-consultancy",
      highlights: ["Commercial Property Purchase", "Income-Generating Assets", "Business Owner Focus"],
      turnaround: "7 - 14 Banking Days",
      target: "Business Owners & Investors"
    },
    {
      id: 8,
      title: "Loan Against Property / Equity Release",
      category: "Property",
      icon: FaKey,
      image: globeImg,
      badge: "Equity Release",
      badgeColor: "bg-emerald-700 text-white",
      desc: "Leveraging existing property assets to access additional financing for business or personal requirements through equity release.",
      route: "/mortgage-consultancy",
      highlights: ["Property as Collateral", "Higher Loan Limits", "Business & Personal Use"],
      turnaround: "7 - 14 Banking Days",
      target: "Property Owners & Investors"
    },
    {
      id: 9,
      title: "Personal Finance",
      category: "Property",
      icon: FaUserCheck,
      image: businessmenImg,
      badge: "Individual",
      badgeColor: "bg-cyan-600 text-white",
      desc: "Assistance with personal financing requirements for eligible salaried and self-employed individuals, subject to bank eligibility criteria.",
      route: "/personal-finance",
      highlights: ["Salary Transfer Facilities", "Debt Consolidation Plans", "Competitive Rate Guidance"],
      turnaround: "2 - 4 Banking Days",
      target: "UAE Residents & Professionals"
    },
    {
      id: 10,
      title: "Banking & Financial Consultancy",
      category: "Business",
      icon: FaBriefcase,
      image: growthSuccessImg,
      badge: "Advisory",
      badgeColor: "bg-slate-600 text-white",
      desc: "We help clients understand banking requirements, prepare documentation and navigate the application process with greater clarity.",
      route: "/services",
      highlights: ["Document Review & Audit", "Financial Profile Packaging", "Bank Selection Advice"],
      turnaround: "1 - 3 Banking Days",
      target: "All Client Profiles"
    }
  ];

  const filteredServices = services.filter((s) => {
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.target.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeService = services.find((s) => s.id === activeCardId) || services[0];
  const ActiveIcon = activeService.icon;

  return (
    <section className="py-20 lg:py-24 bg-white/80 backdrop-blur-sm border-b border-slate-100/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="page-hero-badge">
            Full-Spectrum Banking Facilities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
            Our Key <span className="brand-text-gradient">Financing Services</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium">
            Discover tailored commercial and personal banking solutions designed to navigate UAE banking criteria smoothly and successfully.
          </p>
        </div>

        {/* Filter Navigation Bar & Search Controls */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10 p-2.5 bg-slate-100/80 rounded-2xl border border-slate-200/80 backdrop-blur-md">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-white/80 text-slate-700 hover:bg-white hover:text-navy-900'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <FaSearch className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search solutions (e.g., LC, SME, Mortgage)..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-white rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/20 font-medium"
            />
          </div>

        </div>

        {/* Interactive Showcase: Featured Sticky Spotlight + Grid Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative">
          
          {/* Left Sticky Spotlight Card (Pinned on Scroll) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 z-30 self-start transition-all duration-300">
            <div className="bg-gradient-to-br from-slate-900 via-navy-900 to-blue-950 text-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-white/10 relative overflow-hidden">
              
              {/* Subtle Ambient Glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-4">
                
                {/* Brand Header with Logo */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/15 backdrop-blur-sm">
                    <img src={logoImg} alt="FundFlow Logo" className="h-5 w-auto" />
                    <span className="text-[10px] font-bold text-cyan-200 uppercase tracking-wider">
                      Verified Facility
                    </span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${activeService.badgeColor}`}>
                    {activeService.badge}
                  </span>
                </div>

                {/* Dynamic Service Preview Image */}
                <div className="relative h-52 w-full rounded-2xl overflow-hidden border border-white/15 shadow-inner">
                  <img 
                    src={activeService.image} 
                    alt={activeService.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-900/30 to-transparent flex items-end p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-sm shadow-md">
                        <ActiveIcon />
                      </div>
                      <h3 className="text-base font-bold text-white leading-tight drop-shadow-sm">
                        {activeService.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {activeService.desc}
                </p>

                {/* Service Specs Box */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs py-1.5 border-b border-white/10 text-slate-300">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <FaClock className="text-cyan-400" /> Typical Turnaround:
                    </span>
                    <span className="font-bold text-white">{activeService.turnaround}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs py-1.5 border-b border-white/10 text-slate-300">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <FaUniversity className="text-emerald-400" /> Target Profile:
                    </span>
                    <span className="font-bold text-white">{activeService.target}</span>
                  </div>
                </div>

                {/* Key Product Highlights */}
                <div className="space-y-1 pt-1">
                  <span className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider block">
                    Key Features & Benefits:
                  </span>
                  {activeService.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                      <FaCheckCircle className="text-emerald-400 shrink-0 text-xs" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Spotlight CTA Buttons */}
                <div className="pt-2 space-y-2">
                  <button
                    onClick={() => onOpenConsultation(activeService.title)}
                    className="w-full py-3.5 btn-brand-gradient text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25"
                  >
                    <span>Enquire About {activeService.title}</span>
                    <FaArrowRight className="text-xs" />
                  </button>

                  <Link
                    to={activeService.route}
                    className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold text-center block transition-all border border-white/10"
                  >
                    Explore Dedicated Page →
                  </Link>
                </div>

              </div>

            </div>
          </div>

          {/* Right Matrix: Service Interactive Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredServices.map((service) => {
                const Icon = service.icon;
                const isSelected = activeService.id === service.id;
                
                return (
                  <div
                    key={service.id}
                    onClick={() => setActiveCardId(service.id)}
                    className={`rounded-2xl cursor-pointer transition-all duration-300 relative group flex flex-col justify-between border overflow-hidden ${
                      isSelected
                        ? 'bg-gradient-to-br from-blue-50/95 via-white to-cyan-50/70 border-blue-500 shadow-xl shadow-blue-500/15 ring-2 ring-blue-500/30 -translate-y-1'
                        : 'bg-white border-slate-200/90 hover:border-cyan-300 hover:shadow-md hover:-translate-y-0.5'
                    }`}
                  >
                    {/* Card Image Strip */}
                    <div className="relative h-32 w-full overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isSelected ? 'bg-blue-600 text-white shadow-sm' : 'bg-white/90 text-slate-700'
                      }`}>
                        {service.badge}
                      </span>
                      <div className={`absolute bottom-2 left-2 w-8 h-8 rounded-lg flex items-center justify-center text-sm shadow-md border-2 border-white ${
                        isSelected ? 'bg-blue-600 text-white' : 'bg-white text-blue-600'
                      }`}>
                        <Icon />
                      </div>
                    </div>

                    <div className="p-4">
                      {/* Title */}
                      <h4 className={`text-sm font-bold mb-1.5 transition-colors ${
                        isSelected ? 'text-blue-700 font-extrabold' : 'text-navy-900 group-hover:text-blue-600'
                      }`}>
                        {service.title}
                      </h4>

                      {/* Snippet Description */}
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-3">
                        {service.desc}
                      </p>

                      {/* Bottom Info Bar */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold">
                        <span className="text-slate-500">
                          {service.turnaround}
                        </span>
                        <span className={`flex items-center gap-1 transition-transform ${
                          isSelected ? 'text-blue-600 font-extrabold' : 'text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5'
                        }`}>
                          <span>{isSelected ? 'Active Details' : 'Select'}</span>
                          <FaChevronRight className="text-[9px]" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Global View All CTA */}
            <div className="mt-8 p-5 bg-gradient-to-r from-blue-50 via-cyan-50 to-emerald-50 rounded-2xl border border-cyan-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-600/20">
                  <FaBolt className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-navy-900">Need a custom banking structure or multiple facilities?</h4>
                  <p className="text-[11px] text-slate-600">Our advisory team packages multi-product banking requirements for maximum efficiency.</p>
                </div>
              </div>
              <button
                onClick={() => onOpenConsultation('Comprehensive Banking Review')}
                className="px-5 py-2.5 bg-navy-900 hover:bg-blue-600 text-white text-xs font-bold rounded-xl transition-all shadow-md shrink-0"
              >
                Schedule Facility Audit
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default KeyServicesGrid;
