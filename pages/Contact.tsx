
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Instagram, Facebook, Mail, Phone, MessageSquare, ArrowRight, MapPin, Clock, ExternalLink } from 'lucide-react';
import { CONTACT_INFO, SUBTLE_QUOTES } from '../constants';

const Contact: React.FC = () => {
  const { scrollY } = useScroll();
  // Parallax effect for the background
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  // Explicitly cast ease array to tuple for framer-motion compatibility
  const reveal = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.address)}`;

  return (
    <div className="pt-64 pb-48 bg-[#0b0b0b] min-h-screen relative overflow-hidden">
      
      {/* HIGH-QUALITY CINEMATIC BACKGROUND */}
      <motion.div 
        style={{ 
          y,
          backgroundImage: "url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=3000&auto=format&fit=crop')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
        className="fixed inset-0 z-0 pointer-events-none scale-105"
      >
        {/* Subtle dark overlay for text readability and cinematic depth */}
        <div className="absolute inset-0 bg-black/80 transition-opacity duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b] via-transparent to-[#0b0b0b]" />
        {/* Vignette effect */}
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.9)]" />
      </motion.div>

      <div className="container mx-auto px-8 relative z-10 max-w-7xl">
        <motion.div {...reveal} className="mb-24 text-center md:text-left">
          <span className="text-[#c9a44c] font-sans tracking-[0.6em] uppercase text-[10px] font-bold block mb-10 opacity-70">Engagement</span>
          <h1 className="text-7xl md:text-[10rem] font-serif text-white mb-16 tracking-tighter leading-none">Contact.</h1>
          <p className="text-gray-500 font-serif italic text-2xl opacity-60">
             "{SUBTLE_QUOTES.contact}"
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-24 lg:gap-48 items-start">
          {/* Left Section: Info */}
          <motion.div 
            {...reveal} 
            transition={{ ...reveal.transition, delay: 0.1 }}
            className="space-y-16"
          >
            <div>
              <h2 className="text-white font-serif text-4xl mb-6 tracking-wide uppercase">Gitabitan</h2>
              
              {/* CLICKABLE GOOGLE MAPS ADDRESS */}
              <a 
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 text-gray-400 font-sans text-xl leading-relaxed max-w-md hover:text-[#c9a44c] transition-colors duration-500"
              >
                <MapPin size={24} className="text-[#c9a44c] mt-1 shrink-0 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                <div className="flex flex-col">
                  <p className="border-b border-transparent group-hover:border-[#c9a44c]/30 pb-1 inline-block">
                    {CONTACT_INFO.address}
                  </p>
                  <span className="text-[10px] uppercase tracking-[0.2em] mt-3 flex items-center gap-2 opacity-50 group-hover:opacity-100">
                    Open in Maps <ExternalLink size={10} />
                  </span>
                </div>
              </a>
            </div>

            <div>
              <div className="flex items-center gap-4 text-white font-serif text-2xl tracking-wide mb-4">
                <Clock size={20} className="text-[#c9a44c]" strokeWidth={1.5} />
                <span>Service Hours</span>
              </div>
              <p className="text-gray-400 font-sans text-xl tracking-wider pl-9">{CONTACT_INFO.openingTime}</p>
              <p className="text-[#c9a44c]/60 text-[10px] mt-2 pl-9 uppercase tracking-[0.5em] font-bold">Daily Reservations</p>
            </div>

            <div className="flex gap-10 pt-8 border-t border-white/5">
              <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#c9a44c] transition-all duration-300 transform hover:scale-110">
                <Instagram size={28} strokeWidth={1} />
              </a>
              <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#c9a44c] transition-all duration-300 transform hover:scale-110">
                <Facebook size={28} strokeWidth={1} />
              </a>
            </div>
          </motion.div>

          {/* Right Section: Actions */}
          <motion.div 
            {...reveal} 
            transition={{ ...reveal.transition, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-[11px] uppercase tracking-[0.6em] text-gray-500 font-bold mb-8">Direct Access</h2>
            
            <a 
              href={`tel:${CONTACT_INFO.call}`} 
              className="flex items-center justify-between p-10 bg-[#0d0d0d]/80 backdrop-blur-sm border border-white/5 hover:border-[#c9a44c]/40 transition-all duration-500 group shadow-xl"
            >
              <div className="flex items-center gap-8">
                <div className="w-12 h-12 rounded-full bg-[#c9a44c]/10 flex items-center justify-center text-[#c9a44c]">
                  <Phone size={20} strokeWidth={1.5} />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] uppercase tracking-[0.4em] text-gray-600 mb-1">Call Now</span>
                  <span className="text-2xl font-serif text-white tracking-widest">{CONTACT_INFO.call}</span>
                </div>
              </div>
              <ArrowRight size={20} className="text-[#c9a44c] opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
            </a>

            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-10 bg-[#0d0d0d]/80 backdrop-blur-sm border border-white/5 hover:border-[#c9a44c]/40 transition-all duration-500 group shadow-xl"
            >
              <div className="flex items-center gap-8">
                <div className="w-12 h-12 rounded-full bg-[#c9a44c]/10 flex items-center justify-center text-[#c9a44c]">
                  <MessageSquare size={20} strokeWidth={1.5} />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] uppercase tracking-[0.4em] text-gray-600 mb-1">WhatsApp</span>
                  <span className="text-2xl font-serif text-white tracking-widest">{CONTACT_INFO.whatsapp}</span>
                </div>
              </div>
              <ArrowRight size={20} className="text-[#c9a44c] opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
            </a>

            <a 
              href={`mailto:${CONTACT_INFO.email}`} 
              className="flex items-center justify-between p-10 bg-[#0d0d0d]/80 backdrop-blur-sm border border-white/5 hover:border-[#c9a44c]/40 transition-all duration-500 group shadow-xl"
            >
              <div className="flex items-center gap-8">
                <div className="w-12 h-12 rounded-full bg-[#c9a44c]/10 flex items-center justify-center text-[#c9a44c]">
                  <Mail size={20} strokeWidth={1.5} />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] uppercase tracking-[0.4em] text-gray-600 mb-1">Email Inquiry</span>
                  <span className="text-xl font-serif text-white tracking-wide">{CONTACT_INFO.email}</span>
                </div>
              </div>
              <ArrowRight size={20} className="text-[#c9a44c] opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
