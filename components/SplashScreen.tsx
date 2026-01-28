
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BG = "#0b0b0b";
const GOLD = "#c9a44c";
const GOLD_GLOW = "rgba(201, 164, 76, 0.45)";

const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [stage, setStage] = useState<'brand' | 'welcome' | 'exit'>('brand');

  useEffect(() => {
    // Stage Transitions
    const timer1 = setTimeout(() => setStage('welcome'), 3200); // After brand displays
    const timer2 = setTimeout(() => setStage('exit'), 5000);    // After welcome displays
    const timer3 = setTimeout(() => onComplete(), 5800);       // Final completion
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  // Glow style helper
  const glowStyle = {
    textShadow: `0 0 25px ${GOLD_GLOW}`,
    color: GOLD
  };

  const softGlowStyle = {
    textShadow: `0 0 15px rgba(255, 255, 255, 0.1)`,
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: BG }}
      initial={{ opacity: 1 }}
      animate={{ opacity: stage === 'exit' ? 0 : 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    >
      {/* Subtle Grain Overlay (Already defined in global CSS as well, but kept for texture) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />

      <AnimatePresence mode="wait">
        {stage === 'brand' && (
          <motion.div 
            key="brand-container"
            className="flex flex-col items-center"
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            {/* BENGALI LOGO */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-calligraphy text-7xl md:text-9xl mb-4 select-none"
              style={glowStyle}
            >
              গীতবিতান
            </motion.h1>

            {/* ENGLISH LOGO */}
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.8, duration: 1.5, ease: "easeInOut" }}
              className="font-serif text-lg md:text-xl tracking-[1em] uppercase text-white/70 ml-[1em] select-none"
              style={softGlowStyle}
            >
              GITABITAN
            </motion.h2>
          </motion.div>
        )}

        {stage === 'welcome' && (
          <motion.div
            key="welcome-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="text-center"
          >
            <span 
              className="font-sans text-[10px] md:text-xs tracking-[0.8em] uppercase text-white/50 font-light select-none"
              style={softGlowStyle}
            >
              Welcome to the Heritage
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SplashScreen;
