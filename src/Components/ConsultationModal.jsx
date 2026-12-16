import React, { useState, useEffect } from 'react';
import { FaTimes, FaWhatsapp, FaPaperPlane, FaCheckCircle, FaUser, FaEnvelope, FaPhoneAlt, FaBuilding } from 'react-icons/fa';
import logoImg from '../assets/logo.png';

const ConsultationModal = ({ isOpen, onClose, initialService = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: initialService || 'Business Loans',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(
      `Hello FundFlow Advisory! I would like to request a consultation.\n\n*Name:* ${formData.name || 'Not provided'}\n*Service:* ${formData.service}\n*Phone:* ${formData.phone || 'Not provided'}\n*Message:* ${formData.message || 'Consultation request'}`
    );
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/60 backdrop-blur-md transition-all duration-300">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-zoom-in">
        
        {/* Header with Branded Logo */}
        <div className="bg-gradient-to-r from-[#0057FF] via-[#009FB5] to-[#10C836] p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Close modal"
          >
            <FaTimes className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-white/95 px-3 py-1 rounded-xl shadow-sm inline-flex items-center">
              <img src={logoImg} alt="FundFlow" className="h-5 w-auto" />
            </div>
            <div className="inline-block px-3 py-1 bg-white/20 border border-white/30 rounded-full text-white text-xs font-bold">
              FREE CONSULTATION
            </div>
          </div>
          <h3 className="text-2xl font-extrabold text-white">Speak with FundFlow Advisory</h3>
          <p className="text-xs text-cyan-100 mt-1 font-medium">
            Fill in your details below and our team will get in touch with you shortly.
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <FaCheckCircle className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
              <h4 className="text-xl font-bold text-navy-900">Consultation Request Received!</h4>
              <p className="text-slate-600 text-sm max-w-xs mx-auto font-medium">
                Thank you for contacting FundFlow Advisory. One of our financial consultants will reach out to you within 24 hours.
              </p>
              <div className="pt-4 flex flex-col gap-2">
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all text-sm"
                >
                  <FaWhatsapp className="w-5 h-5" /> Chat Immediately on WhatsApp
                </button>
                <button
                  onClick={() => { setSubmitted(false); onClose(); }}
                  className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1">Your Full Name *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <FaUser className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1">Phone Number (UAE) *</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <FaPhoneAlt className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+971 50 123 4567"
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1">Email Address *</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <FaEnvelope className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.ae"
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1">Service Required *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <FaBuilding className="w-3.5 h-3.5" />
                  </span>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all appearance-none font-medium"
                  >
                    <option value="Business Loans">Business Loans</option>
                    <option value="SME Finance">SME Finance</option>
                    <option value="Working Capital Finance">Working Capital Finance</option>
                    <option value="Fleet Finance">Fleet Finance</option>
                    <option value="Merchant & POS Finance">Merchant & POS Finance</option>
                    <option value="Mortgage Consultancy">Mortgage Consultancy</option>
                    <option value="Commercial Mortgage Loan">Commercial Mortgage Loan</option>
                    <option value="Loan Against Property / Equity Release">Loan Against Property / Equity Release</option>
                    <option value="Personal Finance">Personal Finance</option>
                    <option value="Banking & Financial Consultancy">Banking & Financial Consultancy</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1">Brief Description of Requirement</label>
                <textarea
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your business or personal financing needs..."
                  className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all resize-none font-medium"
                ></textarea>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="py-3 px-4 btn-brand-gradient text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <FaPaperPlane className="w-3.5 h-3.5 text-cyan-200" /> Submit Request
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppClick}
                  className="py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all"
                >
                  <FaWhatsapp className="w-4 h-4" /> WhatsApp Us
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConsultationModal;

