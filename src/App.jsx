import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Pages/Header';
import Footer from './Pages/Footer';
import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import BusinessFinance from './Pages/BusinessFinance';
import TradeFinance from './Pages/TradeFinance';
import MortgageConsultancy from './Pages/MortgageConsultancy';
import PersonalFinance from './Pages/PersonalFinance';
import HowItWorksPage from './Pages/HowItWorksPage';
import WhyChoosePage from './Pages/WhyChoosePage';
import FaqPage from './Pages/FaqPage';
import ContactPage from './Pages/ContactPage';
import ScrollToTop from './Pages/ScrollToTop';
import FloatingWhatsApp from './Components/FloatingWhatsApp';
import ConsultationModal from './Components/ConsultationModal';

function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleOpenConsultation = (serviceName = '') => {
    setSelectedService(serviceName);
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
    setSelectedService('');
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans text-navy-900 selection:bg-brand-blue selection:text-white relative">
        
        {/* Fixed 10% Soft Ambient Blue & Green Light Glows in Background */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Top Left Electric Blue Glow (~10%) */}
          <div className="absolute -top-32 -left-32 w-[550px] h-[550px] bg-blue-500/[0.09] rounded-full blur-[130px]" />
          {/* Top Right Turquoise / Cyan Glow (~8%) */}
          <div className="absolute top-40 -right-24 w-[480px] h-[480px] bg-cyan-400/[0.08] rounded-full blur-[120px]" />
          {/* Middle Left Soft Blue Glow (~7%) */}
          <div className="absolute top-1/2 -left-40 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/[0.07] rounded-full blur-[140px]" />
          {/* Bottom Right Growth Green Glow (~10%) */}
          <div className="absolute -bottom-32 -right-32 w-[550px] h-[550px] bg-emerald-500/[0.09] rounded-full blur-[130px]" />
          {/* Bottom Left Subtle Green / Cyan Glow (~6%) */}
          <div className="absolute bottom-20 left-1/4 w-[400px] h-[400px] bg-teal-400/[0.06] rounded-full blur-[110px]" />
        </div>

        {/* Sticky Navigation Header */}
        <Header onOpenConsultation={handleOpenConsultation} />

        {/* Dynamic Route Pages */}
        <main className="flex-grow relative z-10">
          <Routes>
            <Route path="/" element={<Home onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/about" element={<About onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/services" element={<Services onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/business-finance" element={<BusinessFinance onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/trade-finance" element={<TradeFinance onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/mortgage-consultancy" element={<MortgageConsultancy onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/personal-finance" element={<PersonalFinance onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/how-it-works" element={<HowItWorksPage onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/why-choose-us" element={<WhyChoosePage onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/faq" element={<FaqPage onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/contact" element={<ContactPage onOpenConsultation={handleOpenConsultation} />} />
            <Route path="*" element={<Home onOpenConsultation={handleOpenConsultation} />} />
          </Routes>
        </main>

        {/* Footer */}
        <div className="relative z-10">
          <Footer onOpenConsultation={handleOpenConsultation} />
        </div>

        {/* Global Utilities */}
        <ScrollToTop />
        <FloatingWhatsApp />
        
        {/* Global Consultation Modal */}
        <ConsultationModal
          isOpen={isConsultationOpen}
          onClose={handleCloseConsultation}
          initialService={selectedService}
        />

      </div>
    </Router>
  );
}

export default App;
