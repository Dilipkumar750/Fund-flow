import React from 'react';
import ServicesList from '../Components/Services/ServicesList';

const Services = ({ onOpenConsultation }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Banner */}
      <section className="bg-white text-navy-900 py-16 border-b border-slate-100 relative overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest border border-blue-200 inline-block mb-3">
            Banking Solutions & Facilities
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-navy-900 tracking-tight mb-3">
            Our <span className="text-blue-600">Services</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-medium">
            At FundFlow Advisory, we provide consultancy and application support for a wide range of banking and financing requirements in the UAE.
          </p>
        </div>
      </section>

      <ServicesList onOpenConsultation={onOpenConsultation} />
    </div>
  );
};

export default Services;

