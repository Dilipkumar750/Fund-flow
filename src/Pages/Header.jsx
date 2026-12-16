import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaBars, FaTimes, FaChevronRight, FaChevronDown } from 'react-icons/fa';
import logoImg from '../assets/logo.png';

const Header = ({ onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDesktopServicesOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDesktopServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    {
      name: 'Our Services',
      path: '/services',
      dropdown: [
        { name: 'All Services Overview', path: '/services' },
        { name: 'Business Finance', path: '/business-finance' },
        { name: 'Trade Finance', path: '/trade-finance' },
        { name: 'Mortgage Consultancy', path: '/mortgage-consultancy' },
        { name: 'Personal Finance', path: '/personal-finance' },
      ]
    },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I would like to enquire about your banking & financing solutions.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setDesktopServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-all duration-300 shadow-sm">

      {/* Top Bar with Logo Signature Gradient */}
      <div className="bg-gradient-to-r from-[#0057FF] via-[#00C2CB] to-[#10C836] text-white text-xs py-2 shadow-sm relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 relative z-10 font-medium">

          <div className="flex items-center space-x-3 sm:space-x-6 min-w-0">
            <span className="flex items-center space-x-1.5 text-white/95 truncate">
              <FaMapMarkerAlt className="text-white w-3 h-3 flex-shrink-0 drop-shadow-sm" />
              <span className="font-semibold drop-shadow-sm truncate">Dubai, UAE</span>
            </span>
            <a href="mailto:info@fundflow.ae" className="hidden sm:flex items-center space-x-1.5 text-white/90 hover:text-white transition-colors">
              <FaEnvelope className="text-white/90 w-3 h-3 flex-shrink-0" />
              <span>info@fundflow.ae</span>
            </a>
            <a href="tel:+971585734500" className="hidden md:flex items-center space-x-1.5 text-white/90 hover:text-white transition-colors">
              <FaPhoneAlt className="text-white/90 w-3 h-3 flex-shrink-0" />
              <span>+971 58 573 4500</span>
            </a>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
            <button
              onClick={handleWhatsAppClick}
              className="flex items-center space-x-1.5 bg-white/20 hover:bg-white/30 text-white px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold transition-all border border-white/30 shadow-sm backdrop-blur-sm"
            >
              <FaWhatsapp className="w-3.5 h-3.5 text-emerald-100" />
              <span className="hidden xs:inline">WhatsApp</span>
              <span className="xs:hidden">Chat</span>
            </button>
            <span className="text-white/40 hidden sm:inline">|</span>
            <span className="hidden sm:inline-block text-white font-bold text-[11px] tracking-wider uppercase bg-black/15 px-2.5 py-1 rounded-full border border-white/20 backdrop-blur-sm shadow-inner">
              UAE Banking Consultancy
            </span>
          </div>

        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 bg-white ${
          isScrolled
            ? 'shadow-md py-2 border-b border-slate-100'
            : 'py-3 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" onClick={closeMobileMenu} className="flex items-center gap-2 group">
            <img
              src={logoImg}
              alt="FundFlow Advisory"
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-800 border-l border-slate-200 pl-2.5 py-0.5 hidden sm:inline-block">
              Advisory
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path ||
                (link.dropdown && link.dropdown.some(d => d.path === location.pathname));

              if (link.dropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    ref={dropdownRef}
                    onMouseEnter={() => setDesktopServicesOpen(true)}
                    onMouseLeave={() => setDesktopServicesOpen(false)}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setDesktopServicesOpen(false)}
                      className={`text-sm font-semibold transition-all relative py-1.5 flex items-center gap-1.5 ${
                        isActive
                          ? 'text-blue-600 font-bold'
                          : 'text-slate-700 hover:text-blue-600'
                      }`}
                    >
                      <span>{link.name}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setDesktopServicesOpen(!desktopServicesOpen);
                        }}
                        className="focus:outline-none p-0.5 hover:text-blue-600"
                        aria-label="Toggle services menu"
                      >
                        <FaChevronDown className={`w-2.5 h-2.5 transition-transform duration-200 ${desktopServicesOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isActive && (
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-500 rounded-full" />
                      )}
                    </Link>

                    {desktopServicesOpen && (
                      <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 animate-fade-in">
                        {link.dropdown.map((subLink) => (
                          <Link
                            key={subLink.name}
                            to={subLink.path}
                            onClick={() => setDesktopServicesOpen(false)}
                            className={`block px-4 py-2.5 text-xs font-semibold transition-colors ${
                              location.pathname === subLink.path
                                ? 'text-blue-600 bg-blue-50 font-bold'
                                : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
                            }`}
                          >
                            {subLink.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-semibold transition-all relative py-1.5 ${
                    isActive
                      ? 'text-blue-600 font-bold'
                      : 'text-slate-700 hover:text-blue-600'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Header Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={handleWhatsAppClick}
              className="px-4 py-2 rounded-xl border border-emerald-300 text-emerald-700 bg-emerald-50/80 hover:bg-emerald-100 font-semibold text-xs flex items-center gap-1.5 transition-all shadow-sm"
            >
              <FaWhatsapp className="w-4 h-4 text-emerald-600" /> WhatsApp Us
            </button>
            <button
              onClick={() => onOpenConsultation()}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-xs tracking-wide shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-1.5"
            >
              <span>Get Consultation</span>
              <FaChevronRight className="w-2.5 h-2.5 text-cyan-200" />
            </button>
          </div>

          {/* Mobile Right Controls: Quick CTA + Menu Button */}
          <div className="flex lg:hidden items-center space-x-2.5">
            <button
              onClick={() => onOpenConsultation()}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-xs shadow-sm flex items-center gap-1 hover:from-blue-700 hover:to-blue-800 transition-all"
            >
              <span>Consult</span>
              <FaChevronRight className="w-2 h-2 text-cyan-200" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-800 hover:bg-slate-100 transition-colors focus:outline-none border border-slate-200/80"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FaTimes className="w-5 h-5 text-blue-600" /> : <FaBars className="w-5 h-5" />}
            </button>
          </div>

        </div>

      </nav>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-[90px] bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden animate-fade-in"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-2xl z-50 max-h-[calc(100vh-100px)] overflow-y-auto animate-fade-in">
          <div className="flex flex-col space-y-1.5">
            {navLinks.map((link) => {
              if (link.dropdown) {
                return (
                  <div key={link.name} className="rounded-xl overflow-hidden bg-slate-50/80 border border-slate-200/60">
                    <div className="flex items-center justify-between px-4 py-2.5">
                      <Link
                        to={link.path}
                        onClick={closeMobileMenu}
                        className={`text-sm font-semibold transition-colors flex items-center gap-2 ${
                          location.pathname === link.path ? 'text-blue-600 font-bold' : 'text-slate-800 hover:text-blue-600'
                        }`}
                      >
                        <span>{link.name}</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-slate-200/60 transition-colors focus:outline-none flex items-center justify-center"
                        aria-label="Toggle sub-services menu"
                      >
                        <FaChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-blue-600' : ''}`} />
                      </button>
                    </div>

                    {mobileServicesOpen && (
                      <div className="px-3 pb-2.5 pt-1 space-y-1 border-t border-slate-200/80 bg-white">
                        {link.dropdown.map((subLink) => (
                          <Link
                            key={subLink.name}
                            to={subLink.path}
                            onClick={closeMobileMenu}
                            className={`block px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                              location.pathname === subLink.path
                                ? 'bg-blue-600 text-white font-bold shadow-xs'
                                : 'text-slate-600 hover:bg-slate-100 hover:text-blue-600'
                            }`}
                          >
                            {subLink.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={closeMobileMenu}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-blue-600 text-white font-bold shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{link.name}</span>
                  <FaChevronRight className={`w-3 h-3 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              onClick={() => { closeMobileMenu(); onOpenConsultation(); }}
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold text-sm shadow-md flex items-center justify-center gap-2 hover:from-blue-700 hover:to-blue-800 transition-all"
            >
              <span>Get a Consultation</span>
              <FaChevronRight className="w-3 h-3 text-cyan-200" />
            </button>
            <button
              onClick={() => { closeMobileMenu(); handleWhatsAppClick(); }}
              className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm shadow-md flex items-center justify-center gap-2 transition-all"
            >
              <FaWhatsapp className="w-4.5 h-4.5" />
              <span>WhatsApp Us</span>
            </button>
          </div>
        </div>
      )}

    </header>
  );
};

export default Header;


