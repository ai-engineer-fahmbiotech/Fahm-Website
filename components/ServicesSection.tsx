
import React from 'react';
import { Service } from '../types';
import { ScanFace, BrainCircuit, Database } from 'lucide-react';

interface ServiceItem extends Service {
  icon: React.ElementType;
  iconLabel: string;
}

const solutions: ServiceItem[] = [
  {
    icon: ScanFace,
    iconLabel: "Facial Scanning Technology",
    title: "FAHIS™",
    badge: "Flagship",
    summary: "AI-Driven Thermal Triage System",
    detail: "The first line of defense against infectious outbreaks. FAHIS™ utilizes computer vision and thermal sensors to screen crowds instantly, identifying health risks without disrupting flow."
  },
  {
    icon: BrainCircuit,
    iconLabel: "Brain Circuit AI",
    title: "Neuro-Sovereign",
    summary: "Pediatric Cognitive Assessment",
    detail: "AI-powered diagnostics for early detection of developmental disorders in children. A non-invasive, gamified approach to securing the cognitive health of the next generation."
  },
  {
    icon: Database,
    iconLabel: "Secure Database Storage",
    title: "Bio-Governance",
    summary: "Sovereign Data Hosting",
    detail: "An impenetrable data ecosystem. We ensure all genomic and biometric data resides physically within Saudi Arabia, managed under strict PDPL governance protocols."
  }
];

const ServicesSection: React.FC = () => {
  return (
    <section id="solutions" className="py-24 px-[5%] bg-gradient-to-b from-fahm-bg to-[#00100a]">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-6">
          Sovereign <span className="text-fahm-primary">Solutions</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Proprietary technologies built to secure the nation's biological data and public health.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {solutions.map((sol, index) => (
          <div key={index} className="bg-fahm-dark-card border border-white/5 p-8 rounded-2xl hover:bg-white/5 transition-all duration-300 group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-lg bg-fahm-primary/10 flex items-center justify-center text-fahm-primary group-hover:bg-fahm-primary group-hover:text-fahm-bg transition-colors shadow-[0_0_15px_rgba(0,210,160,0.1)]">
                <sol.icon 
                  className="w-6 h-6" 
                  aria-label={sol.iconLabel} 
                  role="img"
                />
              </div>
              {sol.badge && (
                <span className="bg-fahm-secondary/20 text-fahm-secondary text-xs font-bold px-3 py-1 rounded-full border border-fahm-secondary/50">
                  {sol.badge}
                </span>
              )}
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 font-poppins group-hover:text-fahm-primary transition-colors">
              {sol.title}
            </h3>
            <p className="text-fahm-primary/80 font-medium mb-4 text-sm uppercase tracking-wide">
              {sol.summary}
            </p>
            <p className="text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">
              {sol.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
