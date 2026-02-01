
import React from 'react';

const HeroSection: React.FC = () => {
  const handleScroll = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    const id = targetId.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative flex flex-col items-center justify-center text-center min-h-screen px-[5%] bg-fahm-bg overflow-hidden"
    >
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-[size:40px_40px] bg-grid-pattern opacity-10 pointer-events-none"></div>
      
      {/* Glow Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fahm-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="inline-block mb-4 px-3 py-1 border border-fahm-secondary/50 rounded-full bg-fahm-secondary/10 text-fahm-secondary text-xs font-bold tracking-widest uppercase animate-pulse">
          National Strategic Asset
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-8 font-poppins leading-tight">
          Building the Kingdom's<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-fahm-primary to-fahm-secondary drop-shadow-[0_0_15px_rgba(0,210,160,0.3)]">
            Biological Future
          </span>
        </h1>
        
        <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
          Sovereign Health Intelligence for Vision 2030. Uniting advanced AI and biotechnology to secure Saudi Arabia's future resilience.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a 
            href="#contact"
            onClick={(e) => handleScroll(e, '#contact')}
            className="relative z-50 bg-fahm-primary text-fahm-bg py-4 px-10 rounded-sm cursor-pointer font-bold transition-all duration-300 hover:bg-white hover:shadow-[0_0_20px_rgba(0,210,160,0.5)] text-base tracking-wide uppercase"
          >
            Partner for Resilience
          </a>
          <a 
            href="#solutions"
            onClick={(e) => handleScroll(e, '#solutions')}
            className="relative z-50 bg-transparent border border-fahm-secondary text-fahm-secondary py-4 px-10 rounded-sm cursor-pointer font-bold transition-all duration-300 hover:bg-fahm-secondary hover:text-fahm-bg text-base tracking-wide uppercase"
          >
            Explore Solutions
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
