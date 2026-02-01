
import React from 'react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="bg-fahm-dark-card p-6 rounded-lg shadow-card-glow transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-card-hover-glow text-left">
      <h3 className="text-xl font-bold text-fahm-accent mb-2 font-poppins">{service.title}</h3>
      <p className="text-base text-fahm-text-main mb-3">{service.summary}</p>
      <p className="text-sm text-gray-400">{service.detail}</p>
    </div>
  );
};

export default ServiceCard;