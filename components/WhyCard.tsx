
import React from 'react';
import { WhyFahmItem } from '../types';

interface WhyCardProps {
  item: WhyFahmItem;
}

const WhyCard: React.FC<WhyCardProps> = ({ item }) => {
  return (
    <div className="bg-fahm-dark-card p-6 rounded-lg shadow-card-glow transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-card-hover-glow text-left">
      <h3 className="text-xl font-bold text-fahm-accent mb-2 font-poppins">{item.title}</h3>
      <p className="text-base text-fahm-text-main">{item.description}</p>
    </div>
  );
};

export default WhyCard;
