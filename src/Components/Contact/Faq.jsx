import React, { useState } from 'react';
import { FaChevronDown, FaQuestionCircle, FaSearch, FaRegLightbulb, FaWhatsapp } from 'react-icons/fa';

const Faq = ({ onOpenConsultation }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const faqData = [
    {
      q: "Do you guarantee loan approval?",
      a: "No. Financing approval is always subject to the eligibility criteria, credit assessment, policies and final decision of the relevant bank or financial institution."
    },
    {
      q: "Which banks do you work with?",
      a: "We assist clients in exploring banking and financial solutions available through relevant banks and financial institutions, subject to the applicable products and eligibility criteria."
    },
    {
      q: "Can self-employed individuals apply for financing?",
      a: "Self-employed individuals may be eligible for certain financing products depending on their business profile, income, financial history and the requirements of the relevant bank."
    },
    {
      q: "Can new companies get business finance?",
      a: "Eligibility for new businesses depends on the bank, business activity, financial profile, banking history and other requirements. Our team can review your situation and explain the options that may be available."
    },
    {
      q: "Do you provide mortgage consultancy?",
      a: "Yes. We provide mortgage consultancy and application support for eligible individuals and businesses exploring property financing."
    },
    {
      q: "Can you help with trade finance?",
      a: "Yes. We assist businesses exploring trade finance solutions such as LC and other eligible trade-related facilities."
    },
    {
      q: "What documents are required?",
      a: "Documents vary depending on the financing product and bank. Common requirements may include identification documents, bank statements, financial statements, business documents, income documents and other supporting information."
    },
    {
      q: "How long does financing approval take?",
      a: "Processing times vary depending on the bank, product, customer profile, documentation and internal credit assessment."
    },
    {
      q: "Are your services available across the UAE?",
      a: "Yes. FundFlow Advisory is based in the UAE and provides consultancy support for clients with UAE banking and financing requirements across all emirates."
    }
  ];

  const filteredFaqs = faqData.filter(item => 
    item.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello FundFlow Advisory! I have a question regarding UAE banking and financing solutions.");
    window.open(`https://wa.me/971585734500?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white py-16 text-navy-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search Input */}
        <div className="mb-10 relative">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
            <FaSearch className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search FAQs (e.g., loan approval, documents, mortgage)..."
            className="w-full pl-11 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all font-medium"
          />
        </div>

        {/* FAQ List */}
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
            <FaQuestionCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-600 font-semibold">No questions matched your search term.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`bg-white border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen ? 'border-blue-600 shadow-md ring-1 ring-blue-600/20' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-navy-900 text-sm sm:text-base focus:outline-none"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 text-xs flex items-center justify-center font-black shrink-0">
                        Q{idx + 1}
                      </span>
                      <span>{faq.q}</span>
                    </span>
                    <FaChevronDown
                      className={`w-4 h-4 text-blue-600 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50 font-medium">
                      <div className="flex items-start gap-3">
                        <FaRegLightbulb className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Still Have Questions Box */}
        <div className="mt-14 p-8 bg-gradient-to-r from-blue-600 via-blue-700 to-navy-900 text-white rounded-3xl border border-blue-500/20 text-center space-y-4 shadow-xl shadow-blue-900/10">
          <h3 className="text-xl font-bold text-white">Have additional questions about UAE financing?</h3>
          <p className="text-xs text-cyan-100 max-w-md mx-auto font-medium">
            Our team of financial advisors is available to answer your queries and guide you based on your financial requirements.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onOpenConsultation('FAQ Inquiry')}
              className="px-6 py-2.5 bg-white text-blue-700 hover:bg-blue-50 font-extrabold text-xs rounded-xl shadow-md transition-all"
            >
              Ask Our Consultants
            </button>
            <button
              onClick={handleWhatsApp}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <FaWhatsapp className="w-4 h-4" /> WhatsApp Us
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Faq;

