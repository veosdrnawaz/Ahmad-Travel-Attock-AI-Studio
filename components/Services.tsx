import React from 'react';
import { Ticket, Hotel, Plane, BookUser, Map, Headset } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: (props: LucideProps) => <Ticket {...props} />,
    title: 'Visa Processing',
    description: 'Complete visa assistance and documentation support for hassle-free approval.',
  },
  {
    icon: (props: LucideProps) => <Hotel {...props} />,
    title: 'Hotel Booking',
    description: 'Comfortable accommodations near Haram for easy access to holy sites.',
  },
  {
    icon: (props: LucideProps) => <Plane {...props} />,
    title: 'Flight Tickets',
    description: 'Best rates on return air tickets with trusted airlines.',
  },
  {
    icon: (props: LucideProps) => <BookUser {...props} />,
    title: 'Guidance & Training',
    description: 'Pre-departure training and on-ground guidance for rituals.',
  },
  {
    icon: (props: LucideProps) => <Map {...props} />,
    title: 'Ziyarat Tours',
    description: 'Guided tours to historical and religious sites in Makkah and Madinah.',
  },
  {
    icon: (props: LucideProps) => <Headset {...props} />,
    title: '24/7 Support',
    description: 'Round-the-clock assistance during your entire journey.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const Services: React.FC = () => {
  return (
    <section id="services" className="bg-white py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue-dark">Our Services</h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Comprehensive support for your sacred journey.
          </p>
        </motion.div>
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="bg-brand-gray p-8 rounded-xl text-center"
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.03, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="inline-flex items-center justify-center bg-brand-gold text-brand-dark w-16 h-16 rounded-xl mb-6">
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-brand-blue-dark mb-2">{service.title}</h3>
              <p className="text-slate-600">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;