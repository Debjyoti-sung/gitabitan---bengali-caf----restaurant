
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b0b0b] pt-32 pb-16 border-t border-white/5">
      <div className="container mx-auto px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
          <div className="max-w-xs">
            <span className="text-white font-serif text-2xl tracking-[0.3em] uppercase block mb-6">GITABITAN</span>
            <p className="text-gray-500 font-sans text-xs leading-relaxed tracking-wider uppercase">
              A commitment to authenticity through modern restraint.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
             <div className="space-y-4">
                <h4 className="text-[10px] text-gray-300 uppercase tracking-[0.3em] font-bold mb-6">Journal</h4>
                <Link to="/" className="block text-gray-500 hover:text-white text-xs uppercase tracking-widest transition-colors">Home</Link>
                <Link to="/menu" className="block text-gray-500 hover:text-white text-xs uppercase tracking-widest transition-colors">Menu</Link>
                <Link to="/about" className="block text-gray-500 hover:text-white text-xs uppercase tracking-widest transition-colors">About</Link>
             </div>
             <div className="space-y-4">
                <h4 className="text-[10px] text-gray-300 uppercase tracking-[0.3em] font-bold mb-6">Connect</h4>
                <a href="#" className="block text-gray-500 hover:text-white text-xs uppercase tracking-widest transition-colors">Instagram</a>
                <a href="#" className="block text-gray-500 hover:text-white text-xs uppercase tracking-widest transition-colors">Facebook</a>
             </div>
             <div className="col-span-2 md:col-span-1 space-y-4">
                <h4 className="text-[10px] text-gray-300 uppercase tracking-[0.3em] font-bold mb-6">Legal</h4>
                <Link to="/terms-privacy" className="block text-gray-500 hover:text-white text-xs uppercase tracking-widest transition-colors">Terms & Privacy</Link>
                <p className="text-gray-700 text-[9px] uppercase tracking-widest mt-4">&copy; 2025 Gitabitan. <br/> All Rights Reserved.</p>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
