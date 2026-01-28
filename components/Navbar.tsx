
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, CookingPot } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-[#0b0b0b]/95 border-b border-white/5 py-4 backdrop-blur-md' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-8 flex justify-between items-center">
        {/* LOGO SECTION */}
        <Link to="/" className="group flex items-center gap-5 logo-glow">
          <motion.div 
            initial={{ rotate: -10, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="hidden sm:flex w-12 h-12 items-center justify-center border border-[#c9a44c]/30 rounded-full relative group-hover:border-[#c9a44c]/60 transition-colors"
          >
            <CookingPot size={22} className="text-[#c9a44c] opacity-80" strokeWidth={1.5} />
            <div className="absolute inset-0 rounded-full border border-[#c9a44c]/10 animate-pulse" />
          </motion.div>
          
          <div className="flex flex-col items-start">
            <span 
              className="font-calligraphy text-4xl md:text-5xl lg:text-6xl gold-emboss leading-[0.8] pb-1 transition-transform group-hover:scale-[1.02] duration-500"
              data-text="গীতবিতান"
            >
              গীতবিতান
            </span>
            <div className="flex items-center gap-3 w-full mt-1">
              <div className="h-[1px] flex-grow bg-gradient-to-r from-[#c9a44c]/40 to-transparent" />
              <span className="text-white/40 font-serif text-[7px] md:text-[8px] tracking-[0.5em] uppercase whitespace-nowrap group-hover:text-[#c9a44c] transition-colors duration-500">
                GITABITAN
              </span>
              <div className="h-[1px] flex-grow bg-gradient-to-l from-[#c9a44c]/40 to-transparent" />
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10 lg:gap-14">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-sans text-[10px] tracking-[0.4em] uppercase transition-all duration-500 hover:text-[#c9a44c] hover:tracking-[0.5em] relative py-2 ${location.pathname === link.path ? 'text-[#c9a44c]' : 'text-gray-400'}`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div 
                  layoutId="navUnderline"
                  className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a44c] to-transparent"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2 hover:bg-white/5 rounded-full transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-[#0b0b0b] border-b border-white/5 overflow-hidden md:hidden"
          >
            <div className="py-16 px-8 flex flex-col gap-10 text-center">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`font-serif text-3xl tracking-widest uppercase block ${location.pathname === link.path ? 'text-[#c9a44c]' : 'text-white/60 hover:text-white'}`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-10 border-t border-white/5 flex justify-center gap-8">
                <div className="w-1 h-1 rounded-full bg-[#c9a44c]/40" />
                <div className="w-1 h-1 rounded-full bg-[#c9a44c]/40" />
                <div className="w-1 h-1 rounded-full bg-[#c9a44c]/40" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
