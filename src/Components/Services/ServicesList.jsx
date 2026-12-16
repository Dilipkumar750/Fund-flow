import React, { useState } from 'react';
import { 
  FaBriefcase, FaStore, FaCoins, FaTruck,
  FaHome, FaUserCheck, FaBuilding, FaKey,
  FaUserShield, FaSearch, FaArrowRight, FaCheck 
} from 'react-icons/fa';
import businessLoanImg from '../../assets/businessloan.avif';
import smeLoanImg from '../../assets/sme-loan.webp';
import workingCapitalImg from '../../assets/Working-Capital.webp';
import coinsImg from '../../assets/coins.jpg';
import fundImg from '../../assets/fund.webp';
import growthImg from '../../assets/growth.jpeg';
import businessmenImg from '../../assets/businessmen.jpeg';
import globeImg from '../../assets/globe.webp';
import growthSuccessImg from '../../assets/business-growth-success.jpeg';

const ServicesList = ({ onOpenConsultation }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const servicesData = [
    {
      id: 1,
      title: "Business Loans",
      category: "Business & Corporate",
      icon: FaBriefcase,
      image: businessLoanImg,           // businessloan.avif
      desc: "Funding solutions for businesses looking to expand operations, purchase assets, manage cash flow or meet other business requirements.",
      features: ["Operational Expansion", "Asset Acquisition", "Flexible Financing Terms", "UAE Business Focus"]
    },
    {
      id: 2,
      title: "SME Finance",
      category: "Business & Corporate",
      icon: FaStore,
      image: smeLoanImg,                // sme-loan.webp
      desc: "Financing solutions designed for small and medium-sized enterprises based on their business profile, financial position and funding requirements.",
      features: ["SME Profile Assessment", "Custom Facility Options", "Financial Position Alignment", "Turnaround Guidance"]
    },
    {
      id: 3,
      title: "Working Capital Finance",
      category: "Business & Corporate",
      icon: FaCoins,
      image: workingCapitalImg,         // Working-Capital.webp
      desc: "Solutions to help businesses manage day-to-day operating requirements, cash-flow gaps and working capital needs.",
      features: ["Day-to-day Cash Flow", "Operating Needs Support", "Short-term Liquidity", "Payroll & Overhead Support"]
    },
    {
      id: 4,
      title: "Fleet Finance",
      category: "Business & Corporate",
      icon: FaTruck,
      image: growthSuccessImg,          // business-growth-success.jpeg
      desc: "Financing solutions for businesses looking to acquire, expand or upgrade vehicle fleets for commercial and operational use.",
      features: ["Commercial Vehicle Fleets", "Asset-backed Facility", "Flexible Repayment Terms", "UAE Business-focused"]
    },
    {
      id: 5,
      title: "Merchant & POS Finance",
      category: "Business & Corporate",
      icon: FaCoins,
      image: coinsImg,                  // coins.jpg
      desc: "Financing solutions for eligible businesses with card/POS transaction history and established business operations.",
      features: ["Based on POS Sales Volume", "Retail & Hospitality Focus", "Fast Review Process", "Established POS History"]
    },
    {
      id: 6,
      title: "Mortgage Consultancy",
      category: "Property & Personal",
      icon: FaHome,
      image: fundImg,                   // fund.webp
      desc: "Guidance for individuals and businesses exploring property financing options, including residential and investment property requirements.",
      features: ["Residential Property", "Commercial & Investment Real Estate", "Equity Release Options", "UAE Bank Rate Comparisons"]
    },
    {
      id: 7,
      title: "Commercial Mortgage Loan",
      category: "Property & Personal",
      icon: FaBuilding,
      image: growthImg,                 // growth.jpeg
      desc: "Mortgage financing solutions for businesses and investors looking to acquire commercial properties, offices, or income-generating assets.",
      features: ["Commercial Property Purchase", "Income-Generating Assets", "Business Owner Focus", "Competitive Rate Guidance"]
    },
    {
      id: 8,
      title: "Loan Against Property / Equity Release",
      category: "Property & Personal",
      icon: FaKey,
      image: globeImg,                  // globe.webp
      desc: "Leveraging existing property assets to access additional financing for business or personal requirements through equity release or property-backed loans.",
      features: ["Property as Collateral", "Higher Loan Limits", "Business & Personal Use", "Equity Unlocking"]
    },
    {
      id: 9,
      title: "Personal Finance",
      category: "Property & Personal",
      icon: FaUserCheck,
      image: businessmenImg,            // businessmen.jpeg
      desc: "Assistance with personal financing requirements for eligible salaried and self-employed individuals, subject to bank eligibility criteria.",
      features: ["Salaried Individuals", "Self-employed Professionals", "Bank Eligibility Check", "Clear Documentation"]
    },
    {
      id: 10,
      title: "Banking & Financial Consultancy",
      category: "Consultancy",
      icon: FaUserShield,
      image: growthSuccessImg,          // business-growth-success.jpeg
      desc: "We help clients understand banking requirements, prepare documentation and navigate the application process with greater clarity.",
      features: ["Document Review & Audit", "Financial Profile Packaging", "Bank Selection Advice", "End-to-End Coordination"]
    }
  ];

  const filteredServices = servicesData.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.desc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white py-16 text-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Controls: Filter tabs & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12 bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-sm">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {['All', 'Business & Corporate', 'Property & Personal', 'Consultancy'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <FaSearch className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search services..."
              className="w-full pl-10 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-medium"
            />
          </div>

        </div>

        {/* Services Cards */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-slate-500 text-sm font-medium">No financing services match your search criteria.</p>
            <button
              onClick={() => { setActiveCategory('All'); setSearchTerm(''); }}
              className="mt-3 text-blue-600 font-bold text-xs underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden"
              >
                {/* Card Image Header */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-navy-900/10 to-transparent" />
                  {/* Category badge over image */}
                  <span className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-blue-700 text-[11px] font-bold rounded-full border border-blue-100 shadow-sm">
                    {service.category}
                  </span>
                  {/* Icon on image bottom-left */}
                  <div className="absolute bottom-3 left-4 w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center text-lg shadow-lg shadow-blue-600/30 border-2 border-white">
                    <service.icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed mb-6 font-medium">
                    {service.desc}
                  </p>

                  {/* Service Features List */}
                  <div className="space-y-2 mb-6 border-t border-slate-100 pt-4 flex-1">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-700 font-medium">
                        <FaCheck className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => onOpenConsultation(service.title)}
                    className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Request Consultation</span>
                    <FaArrowRight className="w-3 h-3 text-cyan-200 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Services Bottom CTA Block */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 via-blue-700 to-navy-900 text-white rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-xl shadow-blue-900/10">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Need a Financing Solution?
          </h3>
          <p className="text-slate-200 text-sm sm:text-base mb-6 max-w-xl mx-auto font-medium">
            Tell us about your requirement and our team will help you understand the available options.
          </p>
          <button
            onClick={() => onOpenConsultation('General Enquiry')}
            className="px-8 py-3.5 bg-white text-blue-700 hover:bg-blue-50 font-extrabold text-sm rounded-xl shadow-xl transition-all inline-flex items-center gap-2"
          >
            <span>Request a Consultation</span>
            <FaArrowRight className="w-3.5 h-3.5 text-blue-700" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ServicesList;

