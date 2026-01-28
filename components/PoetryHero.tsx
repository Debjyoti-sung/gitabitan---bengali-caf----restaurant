
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { POETRY_QUOTES } from '../constants';

const PoetryHero: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % POETRY_QUOTES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[110vh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-[#0b0b0b]">
        <motion.div 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=2000&auto=format&fit=crop")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-black/40 to-[#0b0b0b]" />
        
        {/* Candlelight Flicker Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,_rgba(201,164,76,0.15)_0%,_transparent_50%)] candle-flicker" />
      </div>

      {/* Poetry Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40, filter: 'blur(15px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -40, filter: 'blur(15px)' }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl mx-auto"
          >
            <motion.h2 
              className="text-5xl md:text-7xl font-bengali text-[#c9a44c] mb-10 leading-relaxed font-bold tracking-tight"
              style={{ filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.8))' }}
            >
              {POETRY_QUOTES[index].bengali}
            </motion.h2>
            <p className="text-2xl md:text-3xl font-playfair italic text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
              "{POETRY_QUOTES[index].english}"
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-[1px] bg-[#c9a44c]/40" />
              <span className="text-xs tracking-[0.6em] uppercase text-[#c9a44c] font-playfair font-bold">
                {POETRY_QUOTES[index].author}
              </span>
              <div className="w-12 h-[1px] bg-[#c9a44c]/40" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Vignette */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#0b0b0b] to-transparent pointer-events-none" />
    </div>
  );
};

export default PoetryHero;
