import React, { useState } from 'react';
import { 
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock, 
  FaCheckCircle, FaPaperPlane, FaExternalLinkAlt, FaDirections, FaBuilding
} from 'react-icons/fa';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Business Loans',
    message: ''
  });

  const [activeOffice, setActiveOffice] = useState('corporate');

  const offices = {
    corporate: {
      name: "Corporate Office",
      label: "Corporate Address",
      address: "Business Village Block B, Unit 701-26, Port Saeed, Dubai, United Arab Emirates",
      mapLink: "https://maps.google.com/?q=Business+Village+Block+B,+Port+Saeed,+Dubai,+United+Arab+Emirates",
      iframeSrc: "https://maps.google.com/maps?q=Business+Village+Block+B,+Port+Saeed,+Dubai,+United+Arab+Emirates&t=&z=15&ie=UTF8&iwloc=&output=embed"
    },
    registered: {
      name: "Registered Office",
      label: "Registered Address",
      address: "SPC free zone, Sharjah, UAE.",
      mapLink: "https://maps.google.com/?q=SPC+Free+Zone,+Sharjah,+UAE",
      iframeSrc: "https://maps.google.com/maps?q=SPC+Free+Zone,+Sharjah,+UAE&t=&z=15&ie=UTF8&iwloc=&output=embed"
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello FundFlow Advisory!\n\n*Name:* ${formData.name || 'Not provided'}\n*Phone:* ${formData.phone || 'Not provided'}\n*Service:* ${formData.service}\n*Message:* ${formData.message || 'Consultation request'}`
    );
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white py-16 lg:py-20 text-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Form & Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-2">
              <span className="page-hero-badge">
                Connect With Us
              </span>
              <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
                Let's Discuss Your <span className="brand-text-gradient">Financial Needs</span>
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                Reach out to FundFlow Advisory today for expert guidance on UAE banking and financing solutions.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-3.5 pt-2">
              
              {/* Corporate Address Card */}
              <div className="p-5 bg-white border border-slate-200/90 rounded-2xl flex items-start gap-4 shadow-sm hover:border-cyan-300 hover:shadow-md transition-all group">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-600/20 group-hover:scale-110 transition-transform">
                  <FaMapMarkerAlt className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-navy-900">Corporate Address</h4>
                    <a
                      href={offices.corporate.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      <span>Google Map</span>
                      <FaExternalLinkAlt className="w-2.5 h-2.5" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">
                    Business Village Block B, Unit 701-26, Port Saeed, Dubai, United Arab Emirates
                  </p>
                </div>
              </div>

              {/* Registered Address Card */}
              <div className="p-5 bg-white border border-slate-200/90 rounded-2xl flex items-start gap-4 shadow-sm hover:border-cyan-300 hover:shadow-md transition-all group">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-cyan-600/20 group-hover:scale-110 transition-transform">
                  <FaBuilding className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-navy-900">Registered Address</h4>
                    <a
                      href={offices.registered.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      <span>Google Map</span>
                      <FaExternalLinkAlt className="w-2.5 h-2.5" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">
                    SPC free zone, Sharjah, UAE.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="p-5 bg-white border border-slate-200/90 rounded-2xl flex items-start gap-4 shadow-sm hover:border-cyan-300 hover:shadow-md transition-all group">
                <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-600/20 group-hover:scale-110 transition-transform">
                  <FaPhoneAlt className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-900">Phone Support</h4>
                  <a href="tel:+971585734500" className="text-xs text-blue-600 hover:text-blue-700 font-bold transition-colors block mt-0.5">
                    +971585734500
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="p-5 bg-white border border-slate-200/90 rounded-2xl flex items-start gap-4 shadow-sm hover:border-cyan-300 hover:shadow-md transition-all group">
                <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-600/20 group-hover:scale-110 transition-transform">
                  <FaEnvelope className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-900">Email Address</h4>
                  <a href="mailto:info@fundflow.ae" className="text-xs text-blue-600 hover:text-blue-700 font-bold transition-colors block mt-0.5">
                    info@fundflow.ae
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="p-5 bg-white border border-slate-200/90 rounded-2xl flex items-start gap-4 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all group">
                <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-600/20 group-hover:scale-110 transition-transform">
                  <FaWhatsapp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-900">Instant WhatsApp Chat</h4>
                  <button onClick={handleWhatsApp} className="text-xs text-emerald-600 hover:underline font-bold mt-0.5 block">
                    Chat on WhatsApp (+971585734500)
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-10 shadow-xl shadow-blue-900/5 relative overflow-hidden">
              
              <h3 className="text-2xl font-bold text-navy-900 mb-2">Request a Consultation</h3>
              <p className="text-xs text-slate-500 mb-6 font-medium">
                Fill in your contact details and financing requirements below.
              </p>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <FaCheckCircle className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
                  <h4 className="text-2xl font-bold text-navy-900">Thank You!</h4>
                  <p className="text-sm text-slate-600 max-w-sm mx-auto font-medium">
                    Your inquiry has been submitted to FundFlow Advisory. Our financial experts will reach out to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl shadow-md"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  <div>
                    <label className="block text-xs font-bold text-navy-900 mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ahmed Al Mansoori"
                      className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-navy-900 mb-1">Phone Number (UAE) *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+971 50 123 4567"
                        className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-navy-900 mb-1">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@domain.ae"
                        className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy-900 mb-1">Financing Service Required *</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 font-medium"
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

                  <div>
                    <label className="block text-xs font-bold text-navy-900 mb-1">Message / Requirements</label>
                    <textarea
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Specify your business profile, funding amount, or key requirements..."
                      className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 resize-none font-medium"
                    ></textarea>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 py-3.5 px-6 btn-brand-gradient text-white font-bold text-sm flex items-center justify-center gap-2"
                    >
                      <FaPaperPlane className="w-3.5 h-3.5 text-cyan-200" />
                      <span>Submit Request</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleWhatsApp}
                      className="py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all"
                    >
                      <FaWhatsapp className="w-4 h-4" />
                      <span>WhatsApp Us</span>
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

        {/* Embedded Google Map Section */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xl shadow-blue-900/5 space-y-6">
          
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white flex items-center justify-center text-lg shadow-md shrink-0">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="text-lg font-bold text-navy-900">FundFlow Advisory - {offices[activeOffice].name}</h3>
                <p className="text-xs text-slate-500 font-medium">{offices[activeOffice].address}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full lg:w-auto">
              <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setActiveOffice('corporate')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeOffice === 'corporate'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  Corporate Office (Dubai)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveOffice('registered')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeOffice === 'registered'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  Registered Office (Sharjah)
                </button>
              </div>

              <a
                href={offices[activeOffice].mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-xl border border-blue-200 transition-all shadow-sm shrink-0"
              >
                <FaDirections className="text-sm" />
                <span>Get Directions</span>
                <FaExternalLinkAlt className="text-[10px]" />
              </a>
            </div>
          </div>

          {/* Interactive Responsive Map Iframe */}
          <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 shadow-inner relative">
            <iframe
              key={activeOffice}
              title={`${offices[activeOffice].name} - FundFlow Advisory Location Map`}
              src={offices[activeOffice].iframeSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter saturate-[1.05]"
            ></iframe>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;
