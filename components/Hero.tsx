import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => setOffsetY(window.pageYOffset);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      className="relative text-white py-40 px-4 sm:px-6 lg:px-8 overflow-hidden" 
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('https://picsum.photos/1600/900?grayscale&blur=2&random=1')`,
          y: offsetY * 0.5 
        }}
      />
      <div className="absolute inset-0 bg-brand-blue-dark opacity-60"></div>
      <div className="relative container mx-auto text-center z-10">
        <motion.h1 
          className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold leading-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Your Journey to the <br /> Holy Land Begins Here
        </motion.h1>
        <motion.p 
          className="max-w-2xl mx-auto text-lg md:text-xl text-slate-200 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Experience a blessed and hassle-free Umrah with Ahmad Travel Attock. We handle every detail so you can focus on your spiritual journey.
        </motion.p>
        <motion.div 
          className="flex flex-col sm:flex-row justify-center items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.a 
            href="#packages" 
            className="bg-brand-gold text-brand-dark font-bold py-3 px-8 rounded-lg shadow-lg block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            View Packages
          </motion.a>
          <motion.a 
            href="#contact" 
            className="border-2 border-white font-bold py-3 px-8 rounded-lg shadow-lg block transition-colors hover:bg-white hover:text-brand-blue-dark"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            Contact Us
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;