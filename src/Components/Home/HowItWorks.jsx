import React from 'react';
import { FaComments, FaFileAlt, FaUniversity, FaCheckCircle } from 'react-icons/fa';

const HowItWorks = () => {
  const steps = [
    {
      num: "01",
      icon: FaComments,
      title: "Initial Consultation",
      desc: "We discuss your financial requirements, business background, and funding timeline."
    },
    {
      num: "02",
      icon: FaFileAlt,
      title: "Profile Review & Documentation",
      desc: "Our team assesses your financial profile and assists in gathering necessary bank documentation."
    },
    {
      num: "03",
      icon: FaUniversity,
      title: "Identifying Banking Options",
      desc: "We match your requirements with suitable banking institutions based on credit policies."
    },
    {
      num: "04",
      icon: FaCheckCircle,
      title: "Application & Coordination",
      desc: "We coordinate your application through the bank evaluation process until completion."
    }
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold tracking-widest uppercase">
            Simplified Advisory Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
            How <span className="text-blue-600">FundFlow Advisory</span> Works
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium">
            Our structured 4-step approach ensures transparency, efficiency, and clarity at every stage of your banking journey.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative bg-slate-50/70 border border-slate-200/80 rounded-2xl p-6 transition-all hover:bg-white hover:border-blue-300 hover:shadow-xl hover:-translate-y-1 group"
            >
              {/* Step Number Badge */}
              <div className="absolute top-4 right-4 text-3xl font-black text-slate-200 group-hover:text-blue-600/20 transition-colors">
                {step.num}
              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg mb-5 shadow-md shadow-blue-600/20 group-hover:scale-110 transition-transform">
                <step.icon className="w-5 h-5" />
              </div>

              <h3 className="text-base font-bold text-navy-900 mb-2">
                {step.title}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;

