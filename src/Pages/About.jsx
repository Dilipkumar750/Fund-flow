import React from 'react';
import AboutContent from '../Components/Aboutus/About';

const About = ({ onOpenConsultation }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <AboutContent onOpenConsultation={onOpenConsultation} />
    </div>
  );
};

export default About;