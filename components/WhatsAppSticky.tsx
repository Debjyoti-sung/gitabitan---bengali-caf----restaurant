
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const WhatsAppSticky: React.FC = () => {
  return (
    <motion.a
      href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 z-[60] bg-[#c9a44c] text-black px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 group"
    >
      <MessageCircle size={24} />
      <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase hidden md:block">
        Ask today's offer on WhatsApp
      </span>
      <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase md:hidden">
        WhatsApp Us
      </span>
      <div className="absolute inset-0 rounded-full border border-black/10 group-hover:border-black/30 transition-colors pointer-events-none" />
    </motion.a>
  );
};

export default WhatsAppSticky;
