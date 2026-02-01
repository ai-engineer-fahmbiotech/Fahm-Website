
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ValuePropositionSection from './components/ValuePropositionSection';
import ServicesSection from './components/ServicesSection';
import WorkflowSection from './components/WorkflowSection';
import AboutSection from './components/AboutSection';
import JoinUsSection from './components/JoinUsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-fahm-bg text-fahm-text-main">
      <Header />
      <main className="flex-grow pt-nav">
        <HeroSection />
        <ValuePropositionSection /> {/* Strategic National Impact */}
        <ServicesSection /> {/* Sovereign Solutions */}
        <WorkflowSection /> {/* The 'How' */}
        <AboutSection /> {/* The Sovereign Powerhouse */}
        <JoinUsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
