
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Facebook, Calendar, Camera } from 'lucide-react';
import Hero from '../components/Hero';
import LazyImage from '../components/LazyImage';
import { OFFERS, SUBTLE_QUOTES, TODAY_SPECIAL, MOMENTS_TODAY, FACEBOOK_PREVIEW, LOCAL_REVIEWS, CONTACT_INFO } from '../constants';

const Home: React.FC = () => {
  const reveal = {
    initial: { opacity: 0, y: 60, scale: 0.95 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
  };

  const todayOffer = OFFERS[0];

  return (
    <div className="bg-[#0b0b0b] overflow-x-hidden">
      <Hero />

      {/* TODAY AT GITABITAN - FEATURE 1 */}
      <section className="py-32 px-8 bg-[#0b0b0b] relative">
        <div className="container mx-auto max-w-5xl">
          <motion.div {...reveal} className="mb-16">
            <div className="flex items-center gap-4 mb-4">
              <Calendar className="text-[#c9a44c]" size={20} strokeWidth={1.5} />
              <span className="text-[#c9a44c] font-sans tracking-[0.5em] uppercase text-[10px] font-bold opacity-80">
                {TODAY_SPECIAL.dateLabel}
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif text-white tracking-tight mb-8">Today at Gitabitan.</h2>
          </motion.div>

          <motion.div 
            {...reveal}
            className="grid md:grid-cols-2 gap-12 items-center bg-[#0d0d0d] border border-white/5 p-8 group transition-all duration-1000 hover:border-[#c9a44c]/30"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <LazyImage 
                src={TODAY_SPECIAL.image} 
                alt={TODAY_SPECIAL.title} 
                className="opacity-70 group-hover:opacity-100 transition-all duration-1000" 
              />
            </div>
            <div>
              <span className="text-[#c9a44c] font-sans tracking-[0.3em] uppercase text-[9px] font-bold block mb-4">Chef's Selection</span>
              <h3 className="text-3xl font-serif text-white mb-6 tracking-wide">{TODAY_SPECIAL.title}</h3>
              <p className="text-gray-400 font-sans text-lg mb-8 leading-relaxed italic">
                "{TODAY_SPECIAL.description}"
              </p>
              <Link to="/menu" className="inline-flex items-center gap-4 text-white text-xs font-sans tracking-[0.3em] uppercase hover:text-[#c9a44c] transition-colors pb-2 border-b border-white/10">
                Explore Menu <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mandatory Bengali Quote */}
      <section className="py-20 px-8 text-center bg-[#0b0b0b] relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <span className="text-[20vw] font-serif text-[#c9a44c] whitespace-nowrap opacity-10 leading-none select-none">ঐতিহ্য</span>
        </motion.div>
        
        <div className="container mx-auto relative z-10">
          <motion.div {...reveal} className="max-w-4xl mx-auto">
             <h2 className="text-3xl md:text-5xl font-serif text-white/80 italic mb-8 tracking-tight leading-relaxed">
               "{SUBTLE_QUOTES.home}"
             </h2>
             <div className="h-[1px] w-20 bg-[#c9a44c]/30 mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* TODAY'S OFFER */}
      <section className="py-56 px-8 bg-[#080808] border-y border-white/5 relative">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...reveal} className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="overflow-hidden">
              <motion.span 
                initial={{ x: -100 }}
                whileInView={{ x: 0 }}
                transition={{ duration: 1 }}
                className="text-[#c9a44c] font-sans tracking-[0.6em] uppercase text-[10px] font-bold block mb-6 opacity-80"
              >
                Exclusive Encounter
              </motion.span>
              <h2 className="text-6xl md:text-8xl font-serif text-white tracking-tighter leading-none">Offering.</h2>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="text-[#c9a44c] text-6xl md:text-9xl font-serif italic tracking-tighter"
            >
              30% OFF
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, rotateY: 20, y: 100 }}
            whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative group cursor-pointer perspective-1000"
          >
            <Link to={`/offer/${todayOffer.id}`} className="block relative overflow-hidden bg-[#111] aspect-[21/9] border border-[#c9a44c]/20 p-2">
              <LazyImage 
                src={todayOffer.image} 
                alt={todayOffer.title} 
                className="opacity-50 transition-transform duration-[4s] group-hover:scale-110" 
              />
              <div className="absolute inset-0 p-12 md:p-20 flex flex-col justify-end bg-gradient-to-t from-black via-black/40 to-transparent">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: 100 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-[1px] bg-[#c9a44c] mb-12" 
                />
                <h3 className="text-4xl md:text-6xl font-serif text-white mb-10 tracking-wide group-hover:text-[#c9a44c] transition-colors duration-700">{todayOffer.title}</h3>
                <div className="flex items-center gap-8 text-[#c9a44c] font-sans text-[13px] tracking-[0.5em] uppercase group-hover:text-white transition-all duration-700">
                  Enter Anthology <ArrowRight size={18} />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        <div className="text-center mt-32 text-[10px] text-gray-700 font-sans uppercase tracking-[0.4em] opacity-40">
           {SUBTLE_QUOTES.offer}
        </div>
      </section>

      {/* MOMENTS FROM TODAY */}
      <section className="py-32 px-8 bg-[#0b0b0b]">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...reveal} className="mb-16 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <Camera className="text-[#c9a44c]" size={20} strokeWidth={1.5} />
                <span className="text-[#c9a44c] font-sans tracking-[0.5em] uppercase text-[10px] font-bold opacity-80">The Archive</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-serif text-white tracking-tight">Moments from Today.</h2>
            </div>
            <Link to="/gallery" className="hidden md:block text-[#c9a44c] text-[10px] tracking-[0.3em] uppercase border-b border-[#c9a44c]/30 pb-1">Full Gallery</Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {MOMENTS_TODAY.map((moment, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="group cursor-default"
              >
                <div className="aspect-square bg-[#111] overflow-hidden mb-6 grayscale group-hover:grayscale-0 transition-all duration-1000">
                  <LazyImage 
                    src={moment.url} 
                    alt="Today" 
                    className="opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" 
                  />
                </div>
                <p className="text-gray-500 font-sans text-[11px] tracking-widest uppercase opacity-70 italic">{moment.caption}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FACEBOOK UPDATE */}
      <section className="py-32 px-8 bg-[#080808] border-y border-white/5">
        <div className="container mx-auto max-w-4xl">
          <motion.div {...reveal} className="bg-[#0b0b0b] border border-white/5 p-12 md:p-16 relative group">
            <Facebook className="absolute top-12 right-12 text-[#c9a44c]/20 group-hover:text-[#c9a44c]/40 transition-colors" size={64} strokeWidth={1} />
            <span className="text-[#c9a44c] font-sans tracking-[0.5em] uppercase text-[10px] font-bold block mb-8 opacity-80">Social Pulse</span>
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-10 tracking-tight leading-tight">Today on our Facebook.</h2>
            <div className="max-w-2xl">
              <p className="text-gray-400 font-sans text-xl mb-12 leading-relaxed italic opacity-90">
                "{FACEBOOK_PREVIEW.text}"
              </p>
              <div className="flex flex-col md:flex-row md:items-center gap-10">
                <a 
                  href={CONTACT_INFO.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-[#c9a44c] text-black font-sans text-[11px] font-bold tracking-[0.4em] uppercase py-5 px-10 hover:bg-white transition-all duration-700 text-center"
                >
                  Visit Facebook Page
                </a>
                <span className="text-gray-600 font-sans text-[10px] tracking-[0.2em] uppercase font-bold">{FACEBOOK_PREVIEW.date}</span>
              </div>
            </div>
            <p className="mt-12 text-gray-500 text-[10px] tracking-[0.2em] uppercase">Follow us for daily updates and live specials</p>
          </motion.div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-56 px-8 bg-[#0b0b0b]">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...reveal} className="text-center mb-32">
             <span className="text-[#c9a44c] font-sans tracking-[0.6em] uppercase text-[10px] font-bold block mb-8 opacity-80">Our People</span>
             <h2 className="text-5xl md:text-6xl font-serif text-white tracking-tight">What Our People Say.</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {LOCAL_REVIEWS.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: i * 0.2 }}
                className="p-12 bg-[#0d0d0d] border border-white/5 hover:border-[#c9a44c]/30 transition-all duration-1000 group"
              >
                <div className="flex gap-2 mb-8 opacity-30 group-hover:opacity-100 transition-opacity">
                  {[...Array(review.rating)].map((_, j) => <Star key={j} size={10} fill="#c9a44c" className="text-[#c9a44c]" />)}
                </div>
                <p className="text-gray-400 font-serif italic text-xl leading-relaxed mb-12 opacity-80 group-hover:text-white transition-colors duration-1000">"{review.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-[1px] bg-[#c9a44c]/40" />
                  <div className="text-[10px] tracking-[0.4em] uppercase text-white font-bold opacity-60 group-hover:opacity-100 transition-opacity">
                    {review.name}, {review.area}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Footer Wink */}
      <div className="pb-32 text-center relative z-10">
        <div className="inline-block relative">
          <div className="h-px w-32 bg-white/5 mx-auto mb-12" />
          <span className="text-[10px] text-gray-700 font-sans uppercase tracking-[0.3em] opacity-40 italic">
            {SUBTLE_QUOTES.home}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Home;
