
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  // Fix: Explicitly cast ease array to tuple for framer-motion compatibility
  const textVariants = {
    hidden: { opacity: 0, rotateX: 45, scale: 0.9, y: 50 },
    visible: { 
      opacity: 1, 
      rotateX: 0, 
      scale: 1, 
      y: 0,
      transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.5 }
    }
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0b0b0b]">
      {/* Background Image with Cinematic Overlay */}
      <motion.div 
        style={{ 
          y, 
          backgroundImage: "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000&auto=format&fit=crop')" 
        }}
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-cover bg-center z-0"
      >
        <div className="absolute inset-0 bg-black/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b] via-transparent to-[#0b0b0b]" />
      </motion.div>

      {/* Centered Brand Content */}
      <motion.div 
        style={{ opacity }}
        initial="hidden"
        animate="visible"
        variants={textVariants}
        className="relative z-10 text-center px-6"
      >
        <motion.h1 
          className="text-7xl md:text-[11rem] font-serif text-white tracking-[0.18em] uppercase leading-none mb-8 drop-shadow-2xl"
        >
          GITABITAN
        </motion.h1>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: 100 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="h-[1px] bg-[#c9a44c] mx-auto mb-8"
        />
        <motion.p 
          initial={{ opacity: 0, letterSpacing: '0.2em' }}
          animate={{ opacity: 0.8, letterSpacing: '0.9em' }}
          transition={{ delay: 1.8, duration: 2 }}
          className="text-[#c9a44c] font-sans uppercase text-xs md:text-sm ml-[0.9em] font-medium"
        >
          Bengali Café & Restaurant
        </motion.p>
      </motion.div>

      {/* Elegant Scroll Indicator */}
      <motion.div 
        animate={{ opacity: [0, 0.4, 0], y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="w-[1px] h-24 bg-gradient-to-b from-white/40 via-white/10 to-transparent" />
      </motion.div>
    </div>
  );
};

export default Hero;
