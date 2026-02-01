
import React from 'react';
import { WorkflowStep } from '../types';
import { Rocket, ScanEye, Cpu } from 'lucide-react';

interface WorkflowStepItem extends WorkflowStep {
  icon: React.ElementType;
  iconLabel: string;
}

const steps: WorkflowStepItem[] = [
  {
    icon: Rocket,
    iconLabel: "Rocket Launch",
    step: "01",
    title: "Deployment",
    description: "Rapid deployment of FAHIS™ Pods at high-traffic entry points."
  },
  {
    icon: ScanEye,
    iconLabel: "Eye Scanning",
    step: "02",
    title: "Detection",
    description: "Multi-sensor fusion captures thermal and biometric data instantly."
  },
  {
    icon: Cpu,
    iconLabel: "CPU Processor",
    step: "03",
    title: "Intelligence",
    description: "AI Core analyzes patterns to flag risks and alert command centers."
  }
];

const WorkflowSection: React.FC = () => {
  const handleScroll = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    const id = targetId.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="workflow" className="py-20 px-[5%] bg-fahm-bg border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/3 text-left">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-4">
              The Security <br/> <span className="text-fahm-secondary">Workflow</span>
            </h2>
            <p className="text-gray-400 mb-8">
              Seamless integration of hardware and software to create a protective bio-shield.
            </p>
            <a 
              href="#contact" 
              onClick={(e) => handleScroll(e, '#contact')}
              className="text-fahm-primary font-bold hover:text-white transition-colors flex items-center gap-2 relative z-50 cursor-pointer" 
              aria-label="Request a Demo"
            >
              Request Demo <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {steps.map((item, index) => (
              <div key={index} className="relative p-6 border-l-2 border-fahm-primary/30 bg-gradient-to-r from-fahm-primary/5 to-transparent group hover:from-fahm-primary/10 transition-all duration-300">
                <span className="text-5xl font-amiri font-bold text-white/5 absolute top-2 right-2 select-none group-hover:text-white/10 transition-colors">
                  {item.step}
                </span>
                <div className="mb-4 text-fahm-primary/80 group-hover:text-fahm-primary transition-colors">
                   <item.icon 
                     className="w-8 h-8" 
                     aria-label={item.iconLabel} 
                     role="img" 
                   />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 relative z-10">{item.title}</h3>
                <p className="text-sm text-gray-400 relative z-10">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
