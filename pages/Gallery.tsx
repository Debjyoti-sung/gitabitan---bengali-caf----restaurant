
import React from 'react';
import { motion } from 'framer-motion';
import LazyImage from '../components/LazyImage';
import { GALLERY_IMAGES, SUBTLE_QUOTES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <div className="pt-64 pb-48 bg-[#0b0b0b] min-h-screen relative overflow-hidden">
      {/* Cinematic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <LazyImage 
          src="https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=2000&auto=format&fit=crop" 
          alt="Atmosphere" 
          className="opacity-15 grayscale"
          containerClassName="w-full h-full"
          priority
        />
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b] via-transparent to-[#0b0b0b]" />
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="text-center mb-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
          >
            <span className="text-[#c9a44c] font-sans tracking-[1em] uppercase text-[10px] font-bold block mb-10 opacity-70">Visual Journey</span>
            <h1 className="text-7xl md:text-[9rem] font-serif text-white mb-16 tracking-tight leading-none">Galleria.</h1>
            <div className="text-gray-500 font-serif italic text-2xl opacity-60">
              "{SUBTLE_QUOTES.gallery}"
            </div>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ delay: 1, duration: 1.5 }}
              className="h-[1px] bg-[#c9a44c]/40 mx-auto mt-16"
            />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
              className="group relative aspect-[3/4] overflow-hidden bg-[#0d0d0d] border border-white/5"
            >
              <LazyImage 
                src={img.url} 
                alt={img.title} 
                className="opacity-80 transition-all duration-1000 group-hover:scale-110 group-hover:opacity-100" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 p-12 flex flex-col justify-end z-20">
                <span className="text-[#c9a44c] text-xs uppercase tracking-[0.5em] font-bold mb-4">{img.title}</span>
                <div className="w-12 h-[1px] bg-[#c9a44c]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
