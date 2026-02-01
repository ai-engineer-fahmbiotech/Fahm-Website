
import React from 'react';
import { WhyFahmItem } from '../types';
import { TrendingDown, Target, ShieldCheck } from 'lucide-react';

interface MetricItem extends WhyFahmItem {
  icon: React.ElementType;
  iconLabel: string;
}

const metrics: MetricItem[] = [
  {
    icon: TrendingDown,
    iconLabel: "Trending Down Chart",
    title: "Cost Reduction",
    value: "50-70%",
    description: "Drastic reduction in screening operational costs via AI automation."
  },
  {
    icon: Target,
    iconLabel: "Precision Target",
    title: "Triage Accuracy",
    value: "98.5%",
    description: "Clinical-grade precision in mass population thermal analysis."
  },
  {
    icon: ShieldCheck,
    iconLabel: "Security Shield",
    title: "Data Sovereignty",
    value: "100%",
    description: "All data hosted in-Kingdom, fully compliant with PDPL standards."
  }
];

const ValuePropositionSection: React.FC = () => {
  return (
    <section id="impact" className="py-24 px-[5%] text-center bg-fahm-bg relative border-t border-fahm-primary/10">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-fahm-secondary/30 to-transparent"></div>
      
      <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-4">
        Strategic <span className="text-fahm-secondary">National Impact</span>
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto mb-16">
        Delivering measurable outcomes for the Kingdom's healthcare infrastructure.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {metrics.map((item, index) => (
          <div key={index} className="group bg-fahm-dark-card border border-fahm-primary/20 p-8 rounded-xl relative overflow-hidden transition-all duration-500 hover:border-fahm-primary hover:shadow-card-hover-glow hover:-translate-y-2">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500 pointer-events-none">
              <item.icon 
                className="w-20 h-20 text-fahm-primary" 
                strokeWidth={1} 
                aria-label={item.iconLabel}
                role="img"
              />
            </div>
            <h3 className="text-5xl md:text-6xl font-bold text-fahm-primary mb-4 font-amiri drop-shadow-[0_0_10px_rgba(0,210,160,0.3)] relative z-10">
              {item.value}
            </h3>
            <h4 className="text-xl font-bold text-white mb-3 uppercase tracking-wider relative z-10 flex items-center justify-center gap-2">
              {item.title}
            </h4>
            <p className="text-gray-400 leading-relaxed text-sm relative z-10">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ValuePropositionSection;
