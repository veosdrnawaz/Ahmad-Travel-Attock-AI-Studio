import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const contactInfo = [
  { icon: Phone, title: 'Phone', lines: ['+92 300 1234567', '+92 57 1234567'] },
  { icon: Mail, title: 'Email', lines: ['info@ahmadtravel.com', 'booking@ahmadtravel.com'] },
  { icon: MapPin, title: 'Office', lines: ['Main Bazaar, Near City Center', 'Attock, Punjab, Pakistan'] },
  { icon: Clock, title: 'Office Hours', lines: ['Monday - Saturday: 9 AM - 8 PM', 'Sunday: 10 AM - 6 PM'] },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Contact: React.FC = () => {
  return (
    <motion.section 
      id="contact" 
      className="bg-brand-gray py-20"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue-dark mb-4">Get In Touch</h2>
            <p className="text-slate-600 mb-8">
              Ready to begin your spiritual journey? Contact us today for bookings and inquiries.
            </p>
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 bg-brand-gold text-brand-dark rounded-full p-3">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-blue-dark">{item.title}</h3>
                    {item.lines.map((line, i) => (
                      <p key={i} className="text-slate-500">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-brand-blue-dark mb-6">Send us a message</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">Full Name</label>
                <input type="text" id="fullName" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
                <input type="email" id="email" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700">Phone</label>
                <input type="tel" id="phone" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
                <textarea id="message" rows={4} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full bg-brand-gold hover:bg-brand-gold-light text-brand-dark font-bold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;