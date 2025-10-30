import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Muhammad Hassan',
    location: 'Islamabad',
    quote: '"Alhamdulillah, our Umrah journey was smooth and peaceful. Ahmad Travel took care of everything. Highly recommended!"',
  },
  {
    name: 'Fatima Zahra',
    location: 'Lahore',
    quote: '"Excellent service from start to finish. The hotel was close to Haram and the guide was very knowledgeable. JazakAllah."',
  },
  {
    name: 'Ahmed Malik',
    location: 'Karachi',
    quote: '"Best decision to choose Ahmad Travel. Professional, caring, and made our first Umrah unforgettable. Will definitely book again."',
  },
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex text-brand-gold mb-4">
    {[...Array(rating)].map((_, i) => (
      <Star key={i} className="w-5 h-5 fill-current" />
    ))}
  </div>
);

const sliderVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0
  })
};

const Testimonials: React.FC = () => {
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const currentIndex = ((page % testimonials.length) + testimonials.length) % testimonials.length;

  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1);
    }, 5000); // Auto-rotate every 5 seconds
    return () => clearInterval(interval);
  }, [page]);

  return (
    <section className="bg-white py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue-dark">What Our Pilgrims Say</h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Real experiences from blessed journeys.
          </p>
        </div>
        
        <div className="relative max-w-2xl mx-auto h-72">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={sliderVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="absolute w-full h-full p-8 bg-brand-gray rounded-xl shadow-sm"
            >
              <StarRating rating={5} />
              <p className="text-slate-600 italic mb-6">{testimonials[currentIndex].quote}</p>
              <div>
                <p className="font-bold text-brand-blue-dark">{testimonials[currentIndex].name}</p>
                <p className="text-sm text-slate-500">{testimonials[currentIndex].location}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setPage([index, index > currentIndex ? 1 : -1])}
                className={`w-3 h-3 rounded-full ${currentIndex === index ? 'bg-brand-blue' : 'bg-slate-300'}`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
      </div>
    </section>
  );
};

export default Testimonials;