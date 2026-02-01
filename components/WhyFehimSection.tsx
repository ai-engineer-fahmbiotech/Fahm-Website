
import React from 'react';
import WhyCard from './WhyCard';
import { WhyFahmItem } from '../types';

const whyItems: WhyFahmItem[] = [
  {
    title: "Biotech-First Technology",
    description: "Genomic AI, biotechnology imaging, and computational biology to solve drug discovery and precision medicine challenges."
  },
  {
    title: "Research-Collaborative",
    description: "Platforms built with—and for—biotechnology researchers and clinicians, fostering global collaboration."
  },
  {
    title: "Impact-Driven Innovation",
    description: "Translating data into insights to advance Saudi’s biotech infrastructure and nurture homegrown breakthroughs."
  }
];

const WhyFehimSection: React.FC = () => {
  return (
    <section id="why" className="py-16 px-[5%] text-center bg-fahm-primary">
      <h2 className="text-3xl md:text-4xl font-bold font-poppins text-fahm-accent mb-12">
        Why Choose Fahm?
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {whyItems.map((item, index) => (
          <WhyCard key={index} item={item} />
        ))}
      </div>
    </section>
  );
};

export default WhyFehimSection;
