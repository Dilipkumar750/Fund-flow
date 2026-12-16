import React from 'react';
import ContactContent from '../Components/Contact/Contact';

const ContactPage = ({ onOpenConsultation }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ContactContent />
    </div>
  );
};

export default ContactPage;
