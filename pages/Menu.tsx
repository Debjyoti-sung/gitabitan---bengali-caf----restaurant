
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import LazyImage from '../components/LazyImage';
import { MENU_ITEMS, SUBTLE_QUOTES } from '../constants';

type Category = 'All' | 'Starter' | 'Main Course' | 'Dessert' | 'Beverage';

const Menu: React.FC = () => {
  const [filter, setFilter] = useState<Category>('All');
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 200]);

  const categories: Category[] = ['All', 'Starter', 'Main Course', 'Dessert', 'Beverage'];
  
  const filteredItems = useMemo(() => {
    return filter === 'All' ? MENU_ITEMS : MENU_ITEMS.filter(item => item.category === filter);
  }, [filter]);

  const getCount = (cat: Category) => {
    if (cat === 'All') return MENU_ITEMS.length;
    return MENU_ITEMS.filter(item => item.category === cat).length;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.08,
        delayChildren: 0.1,
      }
    },
    exit: {
      opacity: 0,
      transition: { 
        staggerChildren: 0.05,
        staggerDirection: -1,
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.9, 
      y: 30,
      filter: 'blur(10px)'
    },
    show: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { 
        duration: 1, 
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      } 
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: -20,
      filter: 'blur(5px)',
      transition: {
        duration: 0.4,
        ease: [0.42, 0, 1, 1] as [number, number, number, number]
      }
    }
  };

  return (
    <div className="pt-64 pb-48 bg-[#0b0b0b] min-h-screen relative overflow-hidden">
      {/* Cinematic Dark Background */}
      <motion.div 
        style={{ y }} 
        className="fixed inset-0 z-0 pointer-events-none scale-110"
      >
        <LazyImage 
          src="https://images.unsplash.com/photo-1516641396056-0ce60a85d49f?q=80&w=2500&auto=format&fit=crop" 
          alt="Atmosphere" 
          className="grayscale opacity-[0.07]"
          containerClassName="w-full h-full"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,_rgba(201,164,76,0.04)_0%,_transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b] via-transparent to-[#0b0b0b]" />
      </motion.div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="text-center mb-48">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
          >
            <span className="text-[#c9a44c] font-sans tracking-[1.2em] uppercase text-[10px] font-bold block mb-12 opacity-80 ml-[1.2em]">The Anthology</span>
            <h1 className="text-7xl md:text-[10rem] font-serif text-white mb-16 tracking-tighter leading-none">Our Menu.</h1>
            <div className="text-center mb-20 text-[11px] text-[#c9a44c] font-sans uppercase tracking-[0.4em] opacity-60">
              "{SUBTLE_QUOTES.menu}"
            </div>
          </motion.div>
        </div>

        {/* Cinematic Filter Bar */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-48 border-b border-white/5 pb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => {
                setFilter(cat);
                setFocusedId(null);
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-3 font-sans tracking-[0.5em] uppercase text-[10px] md:text-[11px] font-bold transition-all duration-700 relative group py-2 ${
                filter === cat 
                  ? 'text-[#c9a44c]' 
                  : 'text-gray-600 hover:text-white'
              }`}
            >
              <span className="relative z-10">{cat}</span>
              <span className={`text-[8px] opacity-40 font-mono tracking-normal mb-1 transition-colors duration-500 ${filter === cat ? 'text-[#c9a44c] opacity-80' : ''}`}>
                ({getCount(cat)})
              </span>
              
              {filter === cat && (
                <motion.div 
                  layoutId="activeFilterUnderline"
                  className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-[#c9a44c] z-0"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Animated Grid Container */}
        <div className="max-w-7xl mx-auto min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div 
              key={filter}
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-20 gap-y-48"
            >
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  variants={itemVariants}
                  onClick={() => setFocusedId(focusedId === item.id ? null : item.id)}
                  className="group cursor-pointer perspective-1000"
                >
                  <div className="aspect-square bg-[#0d0d0d] overflow-hidden mb-12 relative border border-white/5 transition-all duration-1000 group-hover:border-[#c9a44c]/40 shadow-2xl">
                    <motion.div 
                      animate={{ width: focusedId === item.id ? '100%' : '0%' }}
                      className="absolute top-0 left-0 h-[1px] bg-[#c9a44c] z-20"
                      transition={{ duration: 0.5, ease: "circOut" }}
                    />
                    
                    <LazyImage 
                      src={item.image} 
                      alt={item.name} 
                      animate={{ 
                        scale: focusedId === item.id ? 1.08 : 1,
                        filter: focusedId === item.id ? 'brightness(1.1) contrast(1.1)' : 'brightness(0.9) contrast(1)'
                      }}
                      className="transition-all duration-700"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40" />
                    
                    <div className="absolute top-10 left-10 text-[9px] tracking-[0.6em] uppercase text-[#c9a44c] font-bold opacity-80 border-l border-[#c9a44c]/40 pl-4">
                      {item.category}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-baseline mb-8">
                    <div className="overflow-hidden">
                      <motion.h3 
                        className={`text-3xl font-serif tracking-wide transition-colors duration-700 ${focusedId === item.id ? 'text-[#c9a44c]' : 'text-white'}`}
                      >
                        {item.name}
                      </motion.h3>
                      <span className="block text-[10px] text-[#c9a44c]/60 font-sans tracking-widest mt-1">
                        {item.bengaliName}
                      </span>
                    </div>
                    <div className={`h-[1px] flex-grow mx-8 transition-colors duration-700 ${focusedId === item.id ? 'bg-[#c9a44c]/40' : 'bg-white/10'}`} />
                    <span className="text-[#c9a44c] font-sans text-lg font-bold tracking-widest">₹{item.price}</span>
                  </div>
                  
                  <p className={`font-sans text-lg leading-relaxed font-light tracking-wide italic transition-colors duration-700 ${focusedId === item.id ? 'text-gray-200' : 'text-gray-500'}`}>
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center py-48"
          >
            <p className="text-gray-500 font-serif italic text-2xl tracking-wide">
              Selection currently under curation.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Menu;
