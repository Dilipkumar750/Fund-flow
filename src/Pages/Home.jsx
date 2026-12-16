import React from 'react';
import FinanceHero from '../Components/Home/FinanceHero';
import FinanceStats from '../Components/Home/FinanceStats';
import KeyServicesGrid from '../Components/Home/KeyServicesGrid';
import ComparisonMatrix from '../Components/Home/ComparisonMatrix';
import IndustrySectors from '../Components/Home/IndustrySectors';
import HowItWorks from '../Components/Home/HowItWorks';
import CtaBanner from '../Components/CtaBanner';

const Home = ({ onOpenConsultation }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. Dynamic Hero with Live UAE Finance Estimator Terminal */}
      <FinanceHero onOpenConsultation={onOpenConsultation} />

      {/* 2. Key Metrics & UAE Banking Experience Ribbon */}
      <FinanceStats />

      {/* 3. Key Financing Services Grid (10 Core Solutions) */}
      <KeyServicesGrid onOpenConsultation={onOpenConsultation} />

      {/* 4. The FundFlow Advisory Advantage */}
      <ComparisonMatrix onOpenConsultation={onOpenConsultation} />

      {/* 5. Industry Sectors Served Across UAE */}
      <IndustrySectors onOpenConsultation={onOpenConsultation} />

      {/* 6. Step-by-Step Capital Workflow */}
      <HowItWorks />

      {/* 7. Conversion & Consultation Call to Action */}
      <CtaBanner onOpenConsultation={onOpenConsultation} />
    </div>
  );
};

export default Home;
