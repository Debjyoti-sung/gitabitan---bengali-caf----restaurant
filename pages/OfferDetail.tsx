
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Clock, Tag, ShoppingCart } from 'lucide-react';
import LazyImage from '../components/LazyImage';
import { OFFERS, SUBTLE_QUOTES } from '../constants';

const OfferDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const offer = OFFERS.find((o) => o.id === id);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 250]);

  if (!offer) {
    return (
      <div className="h-screen flex items-center justify-center text-white font-serif text-3xl bg-[#0b0b0b] tracking-widest">
        EXPERIENCE UNKNOWN.
      </div>
    );
  }

  const reveal = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
  };

  return (
    <div className="bg-[#0b0b0b] min-h-screen relative overflow-hidden">
      {/* Cinematic Background */}
      <motion.div style={{ y }} className="fixed inset-0 z-0 scale-110">
        <LazyImage 
          src={offer.image} 
          alt={offer.title} 
          className="opacity-15 grayscale"
          containerClassName="w-full h-full"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b] via-transparent to-[#0b0b0b]" />
      </motion.div>

      <div className="relative z-10 pt-64 pb-48 px-8">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...reveal} className="mb-24">
            <Link to="/" className="inline-flex items-center gap-6 text-[#c9a44c] font-sans text-[11px] tracking-[0.6em] uppercase hover:text-white transition-all group">
              <ArrowLeft size={16} className="group-hover:-translate-x-3 transition-transform duration-700" /> Return to Anthology
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-32 items-start">
            <motion.div 
              {...reveal} 
              transition={{ ...reveal.transition, delay: 0.2 }}
              className="lg:col-span-7"
            >
              <span className="text-[#c9a44c] font-sans tracking-[0.8em] uppercase text-[11px] font-bold block mb-12 opacity-80">The Encounter</span>
              <h1 className="text-7xl md:text-9xl font-serif text-white mb-20 leading-tight tracking-tighter">
                {offer.title}
              </h1>
              <div className="h-[1px] w-36 bg-[#c9a44c]/60 mb-20" />
              
              <div className="flex items-center gap-12 mb-20 group">
                <div className="text-gray-600 line-through text-4xl font-serif italic">₹1,200</div>
                <div className="text-[#c9a44c] text-7xl font-serif tracking-tighter group-hover:scale-110 transition-transform duration-700">₹840</div>
                <div className="bg-[#c9a44c]/5 text-[#c9a44c] px-6 py-2 text-[10px] font-bold uppercase tracking-[0.5em] border border-[#c9a44c]/40">30% DECREASE</div>
              </div>

              <div className="space-y-16">
                <p className="text-white text-3xl font-serif leading-relaxed italic opacity-90 font-light">
                  "{offer.description}"
                </p>
                <div className="text-gray-400 font-sans text-xl leading-relaxed opacity-70 font-light tracking-wide max-w-2xl">
                   Join us at Gitabitan for this limited-time signature engagement, 
                   where every item tells a curated story of royalty and modern refinement.
                </div>
              </div>
            </motion.div>

            <motion.div 
              {...reveal} 
              transition={{ ...reveal.transition, delay: 0.4 }}
              className="lg:col-span-5 bg-[#0d0d0d] border border-white/5 p-16 relative overflow-hidden shadow-2xl"
            >
              <h4 className="text-[11px] text-gray-600 uppercase tracking-[0.8em] font-bold mb-20 opacity-80 border-b border-white/5 pb-10">Engagement Protocol</h4>
              
              <div className="space-y-20 mb-24">
                <div className="flex items-start gap-10 group">
                  <Clock className="text-[#c9a44c] mt-2 opacity-40 group-hover:opacity-100 transition-opacity" size={28} strokeWidth={1} />
                  <div>
                    <h5 className="text-[#c9a44c] text-[10px] font-sans tracking-[0.5em] uppercase mb-4">Availability</h5>
                    <p className="text-white font-serif text-3xl tracking-wide">Ends {offer.validUntil}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-10 group">
                  <Tag className="text-[#c9a44c] mt-2 opacity-40 group-hover:opacity-100 transition-opacity" size={28} strokeWidth={1} />
                  <div>
                    <h5 className="text-[#c9a44c] text-[10px] font-sans tracking-[0.5em] uppercase mb-4">Access Code</h5>
                    <p className="text-white font-serif text-3xl tracking-[0.3em] font-bold uppercase">{offer.code}</p>
                  </div>
                </div>
              </div>

              <button className="w-full py-8 bg-[#c9a44c] text-black font-sans text-[12px] font-bold tracking-[0.6em] uppercase hover:bg-white transition-all duration-1000 shadow-3xl relative z-10 flex items-center justify-center gap-6 overflow-hidden group">
                 <ShoppingCart size={18} /> Reserve Invitation
              </button>
              
              <div className="mt-16 pt-10 border-t border-white/5 text-[10px] text-gray-700 font-sans uppercase tracking-[0.3em] text-center italic">
                 {SUBTLE_QUOTES.offer}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferDetail;
