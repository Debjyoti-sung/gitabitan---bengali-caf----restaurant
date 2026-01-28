
import React from 'react';
import { motion } from 'framer-motion';
import { OFFERS } from '../constants';

const Offers: React.FC = () => {
  return (
    <div className="pt-40 pb-32 bg-[#0b0b0b] min-h-screen">
      <div className="container mx-auto px-8">
        <div className="max-w-4xl mx-auto mb-24 text-center">
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-8">Special Encounters</h1>
          <p className="text-gray-500 font-sans tracking-[0.4em] uppercase text-xs">Exclusively Curated Experiences</p>
        </div>

        <div className="space-y-32 max-w-6xl mx-auto">
          {OFFERS.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-16 items-center`}
            >
              <div className="md:w-1/2 aspect-[3/2] bg-[#111] overflow-hidden">
                <img src={offer.image} alt={offer.title} className="w-full h-full object-cover grayscale opacity-60" />
              </div>
              <div className="md:w-1/2">
                <span className="text-[#c9a44c] font-sans tracking-[0.4em] uppercase text-[10px] font-bold block mb-6">Promotion</span>
                <h3 className="text-4xl font-serif text-white mb-6">{offer.title}</h3>
                <p className="text-gray-400 font-sans text-lg mb-10 leading-relaxed">
                  {offer.description}
                </p>
                <div className="flex items-center gap-8 mb-10">
                   <div>
                      <h4 className="text-[10px] text-gray-600 uppercase tracking-widest mb-1">Expires</h4>
                      <p className="text-white text-sm font-sans">{offer.validUntil}</p>
                   </div>
                   <div className="h-8 w-[1px] bg-white/10" />
                   <div>
                      <h4 className="text-[10px] text-gray-600 uppercase tracking-widest mb-1">Access Code</h4>
                      <p className="text-[#c9a44c] text-sm font-sans font-bold">{offer.code}</p>
                   </div>
                </div>
                <button className="px-12 py-4 border border-white/20 text-white font-sans text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-all">
                  Inquire Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Offers;
