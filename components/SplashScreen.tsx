import React from 'react';
import { motion } from 'framer-motion';

const SplashScreen: React.FC = () => {
  return (
    <motion.div
      className="fixed inset-0 bg-white flex flex-col items-center justify-center z-[100]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        <svg width="100" height="100" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="26" cy="26" r="26" fill="#0F172A"/>
            <path d="M19.5 37L26 15L32.5 37" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="22" y1="29" x2="30" y2="29" stroke="#CA8A04" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </motion.div>
      <div className="mt-4">
        <span className="font-bold text-2xl text-brand-blue-dark block leading-tight text-center">Ahmad Travel</span>
        <span className="text-sm text-slate-500 block leading-tight text-center">Attock</span>
      </div>
    </motion.div>
  );
};

export default SplashScreen;
