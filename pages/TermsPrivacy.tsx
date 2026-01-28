import React from 'react';
import { motion } from 'framer-motion';

const TermsPrivacy: React.FC = () => {
  // Fix: Explicitly cast ease array to tuple for framer-motion compatibility
  const reveal = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
  };

  return (
    <div className="pt-64 pb-48 bg-[#0b0b0b] min-h-screen relative overflow-hidden">
      <div className="container mx-auto px-8 relative z-10 max-w-4xl">
        {/* HEADING */}
        <motion.div {...reveal} className="mb-32 text-center md:text-left">
          <span className="text-[#c9a44c] font-sans tracking-[0.6em] uppercase text-[10px] font-bold block mb-10 opacity-70">Policies</span>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-16 tracking-tight leading-none">Terms & Privacy Policy</h1>
          <div className="h-[1px] w-24 bg-[#c9a44c]/30 hidden md:block" />
        </motion.div>

        {/* SECTION 1: Terms of Use */}
        <motion.section {...reveal} className="mb-32">
          <h2 className="text-[#c9a44c] font-serif text-3xl mb-12 tracking-wide">Terms of Use</h2>
          <div className="space-y-8 text-gray-400 font-sans text-lg leading-relaxed font-light">
            <p>Welcome to GITABITAN CAFE & RESTAURANT. By using this website, you agree to the following:</p>
            
            <div className="space-y-6">
              <div>
                <strong className="text-white block mb-2 font-medium tracking-wide">Acceptance</strong>
                <p>Using our website means you accept these terms.</p>
              </div>

              <div>
                <strong className="text-white block mb-2 font-medium tracking-wide">Content</strong>
                <p>All text, images, logos, and materials on this website belong to GITABITAN CAFE & RESTAURANT and cannot be used without permission.</p>
              </div>

              <div>
                <strong className="text-white block mb-2 font-medium tracking-wide">Menu & Pricing</strong>
                <p>Menu items, prices, and offers may change at any time without prior notice.</p>
              </div>

              <div>
                <strong className="text-white block mb-2 font-medium tracking-wide">Reservations & Orders</strong>
                <p>Online orders or bookings are subject to availability.</p>
              </div>

              <div>
                <strong className="text-white block mb-2 font-medium tracking-wide">User Conduct</strong>
                <p>You agree not to misuse this website or post harmful, misleading, or inappropriate content.</p>
              </div>

              <div>
                <strong className="text-white block mb-2 font-medium tracking-wide">Liability</strong>
                <p>We are not responsible for any direct or indirect damages resulting from the use of this website.</p>
              </div>

              <div>
                <strong className="text-white block mb-2 font-medium tracking-wide">Updates</strong>
                <p>These terms may be updated at any time. Continued use of the website means you accept the changes.</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* SECTION 2: Privacy Policy */}
        <motion.section {...reveal}>
          <h2 className="text-[#c9a44c] font-serif text-3xl mb-12 tracking-wide">Privacy Policy</h2>
          <div className="space-y-8 text-gray-400 font-sans text-lg leading-relaxed font-light">
            <p>At GITABITAN CAFE & RESTAURANT, we respect your privacy. We collect personal information such as your name, email address, or phone number only to:</p>
            
            <ul className="list-disc pl-6 space-y-4">
              <li>Provide our services</li>
              <li>Respond to inquiries</li>
              <li>Share updates or offers (only with your consent)</li>
            </ul>

            <p>We do not sell or share your personal data with third parties. All information is protected using reasonable security measures.</p>
            
            <p>Our website may use cookies to improve user experience. By using this website, you agree to this privacy policy.</p>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default TermsPrivacy;