import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaChevronRight, FaShieldAlt, FaBuilding } from 'react-icons/fa';
import logoImg from '../assets/logo.png';

const Footer = ({ onOpenConsultation }) => {
  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to inquire about banking and financing solutions in the UAE.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <footer className="bg-white text-slate-600 pt-16 pb-8 border-t border-slate-200 relative overflow-hidden">
      
      {/* Background Decorative Accent Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-200">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <img src={logoImg} alt="FundFlow Advisory" className="h-12 w-auto object-contain" />
            </Link>

            <p className="text-xs text-slate-600 leading-relaxed">
              FundFlow Advisory is a UAE-based financial and banking consultancy focused on helping individuals, entrepreneurs and businesses access suitable banking and financing solutions.
            </p>
            <p className="text-xs font-semibold text-blue-600 tracking-wide">
              Finance Smarter. Grow Stronger.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600 inline-block"></span> Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'All Services', path: '/services' },
                { name: 'How It Works', path: '/how-it-works' },
                { name: 'Why Choose Us', path: '/why-choose-us' },
                { name: 'FAQs', path: '/faq' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-2 group font-medium"
                  >
                    <FaChevronRight className="w-2.5 h-2.5 text-blue-500 group-hover:translate-x-1 transition-transform" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Specialized Financing Pages */}
          <div>
            <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> Financing Solutions
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
              {[
                { name: 'Business Finance', path: '/business-finance' },
                { name: 'Fleet Finance', path: '/services' },
                { name: 'Mortgage Consultancy', path: '/mortgage-consultancy' },
                { name: 'Commercial Mortgage Loan', path: '/services' },
                { name: 'Loan Against Property', path: '/services' },
                { name: 'Personal Finance', path: '/personal-finance' },
                { name: 'Working Capital Finance', path: '/services' },
              ].map((service) => (
                <li key={service.name}>
                  <Link to={service.path} className="text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-2 group">
                    <FaChevronRight className="w-2.5 h-2.5 text-emerald-500 group-hover:translate-x-1 transition-transform" />
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: UAE Office Contact */}
          <div>
            <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500 inline-block"></span> Contact
            </h4>
            <div className="space-y-3.5 text-xs text-slate-600 font-medium">
              <div className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-navy-900 block text-[11px] uppercase tracking-wide">Corporate Address:</span>
                  <span className="leading-relaxed">Business Village Block B, Unit 701-26, Port Saeed, Dubai, United Arab Emirates</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <FaBuilding className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-navy-900 block text-[11px] uppercase tracking-wide">Registered Address:</span>
                  <span className="leading-relaxed">SPC free zone, Sharjah, UAE.</span>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <FaPhoneAlt className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <a href="tel:+971585734500" className="hover:text-blue-600 transition-colors">+971585734500</a>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <a href="mailto:info@fundflow.ae" className="hover:text-blue-600 transition-colors">info@fundflow.ae</a>
              </div>
              <div className="flex items-center gap-3">
                <FaWhatsapp className="w-4 h-4 text-emerald-600 shrink-0" />
                <button onClick={handleWhatsApp} className="hover:text-emerald-700 text-emerald-600 transition-colors font-semibold">
                  WhatsApp: +971585734500
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Disclaimer Notice */}
        <div className="py-6 border-b border-slate-200">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col md:flex-row items-start gap-3.5">
            <FaShieldAlt className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="text-[11px] text-slate-600 leading-relaxed space-y-1.5">
              <p>
                <span className="font-bold text-navy-900">Disclaimer:</span> FundFlow Advisory provides financial and banking consultancy and application support services. Financing approval, interest/profit rates, financing amounts, tenure and other terms are subject to the policies, eligibility criteria, documentation requirements and final approval of the relevant bank or financial institution.
              </p>
              <p>
                FundFlow Advisory does not guarantee approval or any specific financing terms. Information provided on this website is for general informational purposes and should not be considered financial, legal or investment advice.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Banner */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4 font-medium">
          <p>© 2026 FundFlow Advisory. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/about" className="hover:text-blue-600 transition-colors">About Us</Link>
            <Link to="/services" className="hover:text-blue-600 transition-colors">Services</Link>
            <Link to="/business-finance" className="hover:text-blue-600 transition-colors">Business Finance</Link>
            <Link to="/trade-finance" className="hover:text-blue-600 transition-colors">Trade Finance</Link>
            <Link to="/mortgage-consultancy" className="hover:text-blue-600 transition-colors">Mortgage Consultancy</Link>
            <Link to="/personal-finance" className="hover:text-blue-600 transition-colors">Personal Finance</Link>
            <Link to="/faq" className="hover:text-blue-600 transition-colors">FAQs</Link>
            <Link to="/contact" className="hover:text-blue-600 transition-colors">Contact Us</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
