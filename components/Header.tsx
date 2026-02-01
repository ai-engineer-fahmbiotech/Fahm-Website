
import React from 'react';
import { NavLink } from '../types';
import { Dna, ArrowRight } from 'lucide-react';

const navLinks: NavLink[] = [
  { href: "#home", label: "Home" },
  { href: "#impact", label: "Strategic Impact" },
  { href: "#solutions", label: "Solutions" },
  { href: "#workflow", label: "Workflow" },
  { href: "#powerhouse", label: "Powerhouse" },
];

const Header: React.FC = () => {
  const handleScroll = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    const id = targetId.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 w-full bg-fahm-dark-header flex items-center justify-between px-[5%] h-nav shadow-header-glow z-[100] border-b border-white/5 backdrop-blur-md">
      
      {/* Left Side: Logo and Navigation Links */}
      <div className="flex items-center gap-6 md:gap-8 lg:gap-12 xl:gap-16">
        <div className="logo flex items-center shrink-0">
          {/* Logo link - preventing default anchor behavior for smooth scroll */}
          <a 
            href="#home" 
            onClick={(e) => handleScroll(e, '#home')}
            className="flex items-center gap-2 group cursor-pointer"
          >
             <Dna 
               className="w-8 h-8 text-fahm-primary transition-transform duration-700 group-hover:rotate-180" 
               aria-label="Fahm DNA Logo"
               role="img"
             />
             {/* Fallback to text if image fails, styled to glow */}
            <span className="font-poppins font-bold text-2xl text-fahm-primary tracking-widest drop-shadow-[0_0_8px_rgba(0,210,160,0.6)]">
              FAHM
            </span>
          </a>
        </div>

        {/* Desktop Navigation - Showing on MD screens and up */}
        <nav className="hidden md:flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
          {navLinks.map((link) => (
            <button 
              key={link.href} 
              onClick={(e) => handleScroll(e, link.href)}
              className="text-fahm-text-main font-medium transition-all duration-300 hover:text-fahm-primary hover:drop-shadow-[0_0_5px_rgba(0,210,160,0.5)] text-xs xl:text-sm tracking-wide uppercase bg-transparent border-none cursor-pointer whitespace-nowrap"
              aria-label={`Navigate to ${link.label} section`}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
      
      {/* Right Side: Contact Button (Desktop & Mobile versions) */}
      <div className="flex items-center">
         {/* Desktop Contact Button - Visible on MD screens and up */}
         <div className="hidden md:block">
            <button 
              onClick={(e) => handleScroll(e, '#contact')}
              className="relative overflow-hidden group border border-fahm-primary bg-transparent text-fahm-primary px-6 py-2.5 rounded-sm font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,210,160,0.4)] cursor-pointer"
              aria-label="Contact Us"
            >
              {/* Animated Background */}
              <span className="absolute inset-0 w-full h-full bg-fahm-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out"></span>
              
              {/* Content */}
              <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-fahm-bg">
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </button>
         </div>

        {/* Mobile Contact Button - Visible only on small screens (below MD) */}
        <button 
          onClick={(e) => handleScroll(e, '#contact')}
          className="md:hidden flex items-center gap-2 text-fahm-primary font-bold uppercase tracking-wider text-xs border border-fahm-primary/50 px-4 py-2 rounded-sm bg-fahm-primary/10 hover:bg-fahm-primary hover:text-fahm-bg transition-all cursor-pointer" 
          aria-label="Contact Us"
        >
          <span>Contact</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </header>
  );
};

export default Header;
