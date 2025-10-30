import React from 'react';
import { BadgeCheck, Users, Wallet } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { motion } from 'framer-motion';

const reasons = [
  {
    icon: (props: LucideProps) => <BadgeCheck {...props} />,
    title: 'Licensed & Verified',
    description: 'Fully licensed by Ministry of Religious Affairs.',
  },
  {
    icon: (props: LucideProps) => <Users {...props} />,
    title: 'Experienced Team',
    description: 'Expert guides who understand your spiritual needs.',
  },
  {
    icon: (props: LucideProps) => <Wallet {...props} />,
    title: 'Affordable Packages',
    description: 'Transparent pricing with no hidden charges.',
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const WhyChooseUs: React.FC = () => {
  return (
    <motion.section 
      id="about" 
      className="bg-brand-gray py-20"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue-dark mb-6">Why Choose Ahmad Travel?</h2>
            <p className="text-slate-600 mb-8">
              With over 15 years of experience in facilitating sacred journeys, Ahmad Travel Attock has become a trusted name in Umrah services across Pakistan.
            </p>
            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start space-x-4 p-2"
                  whileHover={{ scale: 1.03, x: 5 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <div className="flex-shrink-0 bg-brand-gold text-brand-dark rounded-full p-3">
                    <reason.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-blue-dark">{reason.title}</h3>
                    <p className="text-slate-500">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div>
            <motion.img 
              src="https://picsum.photos/600/500?random=20" 
              alt="Pilgrims at Kaaba"
              className="rounded-xl shadow-lg w-full h-auto object-cover"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default WhyChooseUs;