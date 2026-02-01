
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#00100a] text-gray-500 py-10 px-[5%] text-center border-t border-white/5 text-sm">
      <div className="mb-4">
        <span className="font-poppins font-bold text-xl text-fahm-primary tracking-widest opacity-80">FAHM</span>
      </div>
      <p>&copy; {new Date().getFullYear()} Fahm Biotechnology. All rights reserved.</p>
      <p className="mt-2 text-xs">Sovereign Health Intelligence | Vision 2030</p>
    </footer>
  );
};

export default Footer;
