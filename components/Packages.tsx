import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const packages = [
  {
    name: 'Economy',
    price: '245,000',
    imageUrl: 'https://picsum.photos/400/300?random=10',
    features: [
      '14 Days / 13 Nights',
      '3-star Hotel Accommodation',
      'Return Air Tickets',
      'Visa Processing',
      'Ground Transportation',
    ],
    popular: false,
  },
  {
    name: 'Standard',
    price: '350,000',
    imageUrl: 'https://picsum.photos/400/300?random=11',
    features: [
      '21 Days / 20 Nights',
      '4-star Hotel Near Haram',
      'Return Air Tickets',
      'Visa Processing',
      'Guided Ziyarat Tours',
      'Daily Breakfast & Dinner',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '550,000',
    imageUrl: 'https://picsum.photos/400/300?random=12',
    features: [
      '28 Days / 27 Nights',
      '5-star Hotel Haram View',
      'Business Class Tickets',
      'VIP Visa Processing',
      'Private Transport',
      'All Meals Included',
      'Personal Guide',
    ],
    popular: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const PackageCard: React.FC<typeof packages[0]> = ({ name, price, imageUrl, features, popular }) => {
  return (
    <motion.div 
      variants={cardVariants}
      className={`relative bg-white rounded-xl shadow-lg ${popular ? 'border-4 border-brand-gold' : ''}`}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {popular && (
        <div className="absolute -top-4 right-4 bg-brand-gold text-brand-dark text-xs font-bold py-1 px-3 rounded-full shadow-md">
          Most Popular
        </div>
      )}
      <img src={imageUrl} alt={`${name} Package`} className="w-full h-48 object-cover rounded-t-xl" />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-brand-blue-dark">{name}</h3>
        <p className="text-3xl font-bold text-brand-blue my-2">PKR {price}</p>
        <ul className="space-y-3 my-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-1" />
              <span className="text-slate-600">{feature}</span>
            </li>
          ))}
        </ul>
        <motion.a 
          href="#contact" 
          className={`w-full text-center block font-bold py-3 px-6 rounded-lg ${popular ? 'bg-brand-gold text-brand-dark' : 'bg-brand-blue-dark text-white'}`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Book Now
        </motion.a>
      </div>
    </motion.div>
  );
};

const Packages: React.FC = () => {
  return (
    <section id="packages" className="bg-brand-gray py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue-dark">Umrah Packages</h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Choose from our carefully curated packages designed to suit every budget and preference.
          </p>
        </motion.div>
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {packages.map((pkg) => (
            <PackageCard key={pkg.name} {...pkg} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Packages;