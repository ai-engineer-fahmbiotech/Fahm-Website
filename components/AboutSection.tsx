
import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="powerhouse" className="py-24 px-[5%] text-center bg-[#021510] relative overflow-hidden">
       {/* Decorative element */}
       <div className="absolute -left-20 top-20 w-64 h-64 bg-fahm-secondary/5 rounded-full blur-3xl pointer-events-none"></div>

      <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-12 relative z-10">
        The Sovereign <span className="text-fahm-primary">Powerhouse</span>
      </h2>
      
      <div className="max-w-4xl mx-auto space-y-8 text-lg leading-relaxed text-gray-300 relative z-10">
        <p className="border-l-4 border-fahm-primary pl-6 text-left">
          Fahm is not just a company; we are a <strong className="text-white">National Strategic Asset</strong>. Born from the ambition of Vision 2030, we stand at the intersection of biological sovereignty and artificial intelligence.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="bg-fahm-bg p-8 rounded-lg border border-white/5 text-left hover:border-fahm-secondary/30 transition-colors">
            <h3 className="text-fahm-secondary font-bold text-xl mb-3">Our Mission</h3>
            <p className="text-sm text-left leading-relaxed max-w-prose">To architect Saudi Arabia's biological defense infrastructure through the integration of proprietary AI, advanced biotechnology, and data governance-delivering sovereign capabilities from threat detection to strategic decision support.</p>
          </div>
          <div className="bg-fahm-bg p-8 rounded-lg border border-white/5 text-left hover:border-fahm-secondary/30 transition-colors">
            <h3 className="text-fahm-primary font-bold text-xl mb-3">Our Vision</h3>
            <p className="text-sm text-left leading-relaxed max-w-prose">A future where Saudi Arabia stands as the world's foremost authority in biotechnological intelligence-a self-reliant nation that not only protects its people but pioneers the global standard for health security and biological innovation.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
