
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LazyImage from '../components/LazyImage';
import { SUBTLE_QUOTES } from '../constants';

const About: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  const reveal = {
    initial: { opacity: 0, scale: 0.95, y: 50 },
    whileInView: { opacity: 1, scale: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
  };

  return (
    <div className="bg-[#0b0b0b] min-h-screen relative overflow-hidden">
      {/* Parallax Background */}
      <motion.div 
        style={{ y }}
        className="fixed inset-0 z-0 opacity-[0.12] pointer-events-none scale-110"
      >
        <LazyImage 
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2000&auto=format&fit=crop" 
          alt="Texture" 
          containerClassName="w-full h-full"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b] via-transparent to-[#0b0b0b]" />
      </motion.div>

      <div className="relative z-10 pt-72 pb-48 px-8">
        <div className="container mx-auto">
          {/* Header */}
          <motion.div {...reveal} className="max-w-6xl mx-auto mb-72 text-center">
            <span className="text-[#c9a44c] font-sans tracking-[1.5em] uppercase text-[11px] font-bold block mb-12 opacity-80 ml-[1.5em]">The Philosophy</span>
            <h1 className="text-7xl md:text-[11rem] font-serif text-white leading-none tracking-tighter mb-20">
              Culture on <br/> a Plate.
            </h1>
            <div className="text-gray-500 font-serif italic text-3xl opacity-70 max-w-2xl mx-auto leading-relaxed">
              "{SUBTLE_QUOTES.about}"
            </div>
          </motion.div>

          {/* Story Block 1 */}
          <section className="grid lg:grid-cols-2 gap-48 items-center mb-80 max-w-6xl mx-auto">
            <motion.div {...reveal}>
              <h2 className="text-5xl font-serif text-white mb-16 tracking-tight">The Heritage Story.</h2>
              <div className="h-[1px] w-28 bg-[#c9a44c]/60 mb-16" />
              <p className="text-gray-400 font-sans text-2xl leading-relaxed mb-12 opacity-90 font-light">
                Gitabitan was born from a desire to redefine the Bengali dining landscape. 
                We moved away from the conventional to create a sanctuary where the nuances 
                of our culture are celebrated with quiet sophistication.
              </p>
              <p className="text-gray-400 font-sans text-2xl leading-relaxed opacity-70 font-light">
                Every detail, from the minimalist architectural accents to the curated textures of 
                our interiors, is designed to let the food breathe.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, rotateY: 15 }}
              whileInView={{ opacity: 0.5, rotateY: 0 }}
              transition={{ duration: 2 }}
              className="aspect-[4/5] bg-[#111] overflow-hidden grayscale border border-white/5 relative group"
            >
               <LazyImage 
                 src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200" 
                 alt="Detail"
                 className="transition-transform duration-[5s] group-hover:scale-110" 
               />
               <div className="absolute inset-0 group-hover:bg-black/20 transition-all duration-1000 z-20" />
            </motion.div>
          </section>

          {/* Quote Block */}
          <section className="py-72 border-y border-white/5 mb-80 relative overflow-hidden bg-white/5 backdrop-blur-3xl">
             <motion.div {...reveal} className="max-w-5xl mx-auto text-center px-4">
                <h3 className="text-5xl md:text-7xl font-serif text-[#c9a44c] italic leading-tight tracking-tight opacity-90">
                  "Sophistication lies in the <br/> silence between tradition."
                </h3>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: 120 }}
                  transition={{ duration: 2, delay: 0.8 }}
                  className="h-[1px] bg-[#c9a44c]/60 mx-auto mt-24"
                />
             </motion.div>
          </section>

          {/* Final Vision */}
          <div className="max-w-5xl mx-auto text-center">
             <motion.div {...reveal}>
                <h2 className="text-xs font-sans tracking-[1em] uppercase text-[#c9a44c] mb-16 font-bold opacity-70 ml-[1em]">The Commitment</h2>
                <p className="text-white text-4xl md:text-5xl font-serif leading-relaxed tracking-tight max-w-4xl mx-auto italic font-light">
                  Gitabitan is not just a restaurant; <br/> it is a modern cultural sanctuary.
                </p>
             </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
