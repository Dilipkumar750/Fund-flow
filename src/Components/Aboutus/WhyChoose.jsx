import React from 'react';
import { FaUserShield, FaLayerGroup, FaSlidersH, FaHandsHelping, FaArrowRight } from 'react-icons/fa';

const WhyChoose = ({ onOpenConsultation }) => {
  const pillars = [
    {
      icon: FaUserShield,
      title: "Professional Guidance",
      desc: "We understand the UAE banking and financing environment and help you navigate the process efficiently."
    },
    {
      icon: FaLayerGroup,
      title: "Multiple Financing Solutions",
      desc: "We assist clients in exploring suitable financing options across different banking and financial institutions."
    },
    {
      icon: FaSlidersH,
      title: "Tailored Approach",
      desc: "Every business and individual has different requirements. We assess your situation and help identify relevant financing options."
    },
    {
      icon: FaHandsHelping,
      title: "End-to-End Support",
      desc: "From initial consultation and document preparation to application coordination, we support you throughout the process."
    }
  ];

  return (
    <section className="py-20 bg-white text-navy-900 relative overflow-hidden border-b border-slate-100">
      {/* Glow Effects */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold tracking-widest uppercase">
            Value Proposition
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
            Why Choose <span className="text-blue-600">FundFlow Advisory</span>?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            We bridge the gap between borrowers and banking institutions across the UAE with expert guidance and transparent support.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item, index) => (
            <div
              key={index}
              className="bg-slate-50/70 border border-slate-200 hover:border-blue-300 hover:bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 shadow-sm hover:shadow-xl group relative"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xl mb-5 group-hover:scale-110 transition-transform shadow-md shadow-blue-600/20">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-3 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChoose;

