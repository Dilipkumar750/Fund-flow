import React from 'react';
import FaqContent from '../Components/Contact/Faq';

const FaqPage = ({ onOpenConsultation }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Banner */}
      <section className="bg-white text-navy-900 py-16 border-b border-slate-100 relative overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest border border-blue-200 inline-block mb-3">
            Got Questions?
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-navy-900 tracking-tight mb-3">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-medium">
            Find quick, transparent answers to common queries regarding UAE bank eligibility, loan approvals, documentation, and advisory services.
          </p>
        </div>
      </section>

      <FaqContent onOpenConsultation={onOpenConsultation} />
    </div>
  );
};

export default FaqPage;

