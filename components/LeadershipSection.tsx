
import React from 'react';
import { TeamMember } from '../types';

const team: TeamMember[] = [
  {
    name: "Dr. Nuha Al-Saud",
    role: "Co-Founder & Chief Scientific Officer",
    bio: "A pioneer in computational biology and genomic sequencing. Dr. Nuha leads the scientific vision, ensuring Fahm's AI models are grounded in rigorous medical accuracy."
  },
  {
    name: "Farid Al-Zahrani",
    role: "Co-Founder & CEO",
    bio: "Deep-tech strategist with a decade of experience in scaling AI infrastructure. Farid focuses on sovereign data architecture and strategic government partnerships."
  }
];

const LeadershipSection: React.FC = () => {
  return (
    <section id="leadership" className="py-24 px-[5%] bg-fahm-bg">
      <h2 className="text-3xl md:text-5xl font-bold font-poppins text-center text-white mb-16">
        Visionary <span className="text-fahm-secondary">Leadership</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {team.map((member, index) => (
          <div key={index} className="flex flex-col md:flex-row gap-6 items-center md:items-start bg-fahm-dark-card p-8 rounded-xl border border-fahm-secondary/20 shadow-gold-glow">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-fahm-secondary to-fahm-bg flex items-center justify-center shrink-0 border-2 border-fahm-secondary">
               {/* Initials as placeholder for image */}
               <span className="text-2xl font-bold text-white font-amiri">{member.name.split(' ').map(n => n[0]).join('')}</span>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-1 font-poppins">{member.name}</h3>
              <p className="text-fahm-secondary text-sm font-bold uppercase tracking-wider mb-4">{member.role}</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                {member.bio}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LeadershipSection;
