import React from 'react';
import { Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

const images = [
  'https://picsum.photos/400/400?random=31',
  'https://picsum.photos/400/400?random=32',
  'https://picsum.photos/400/400?random=33',
  'https://picsum.photos/400/400?random=34',
  'https://picsum.photos/400/400?random=35',
  'https://picsum.photos/400/400?random=36',
  'https://picsum.photos/400/400?random=37',
  'https://picsum.photos/400/400?random=38',
];

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Gallery: React.FC = () => {
  return (
    <motion.section 
      id="gallery" 
      className="bg-brand-gray py-20"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue-dark">Our Umrah Journey</h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Moments from previous groups experiencing the blessed pilgrimage.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-xl shadow-md group relative cursor-pointer">
              <img 
                src={src} 
                alt={`Umrah Journey ${index + 1}`}
                className="w-full h-full object-cover aspect-square transition-transform duration-300 transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 hover:from-purple-600 hover:via-pink-600 hover:to-yellow-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105 inline-flex items-center"
          >
            <Instagram className="w-5 h-5 mr-2" />
            Follow on Instagram
          </a>
        </div>
      </div>
    </motion.section>
  );
};

export default Gallery;