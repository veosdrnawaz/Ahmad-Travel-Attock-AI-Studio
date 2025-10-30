import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';

const faqData = [
  {
    question: "What documents are required for Umrah?",
    answer: "You'll need a valid passport (minimum 6 months validity), recent passport-sized photographs, polio vaccination certificate, and meningitis vaccination certificate. We'll assist you with all documentation including the Umrah visa application."
  },
  {
    question: "How long does it take to get an Umrah visa?",
    answer: "Typically, the Umrah visa process takes 7-14 working days. We recommend applying at least one month before your intended travel date to ensure smooth processing. Express services are also available."
  },
  {
    question: "What is included in the package price?",
    answer: "All packages include visa processing, return flights, hotel accommodation, ground transportation in Saudi Arabia, and guided tours. Premium packages also include meals, special Ziyarat tours, and closer hotel proximity to Haram."
  },
  {
    question: "Can I customize my Umrah package?",
    answer: "Yes! We offer flexible customization options. You can extend your stay, upgrade your hotel, add additional Ziyarat tours, or request specific services. Contact us to discuss your preferences."
  },
   {
    question: "What is your cancellation policy?",
    answer: "Cancellations made 45+ days before departure receive 80% refund. 30-44 days: 50% refund. 15-29 days: 25% refund. Less than 15 days: no refund. Visa fees are non-refundable. We strongly recommend travel insurance."
  },
  {
    question: "Do you provide guidance during Umrah?",
    answer: "Absolutely! Our experienced guides accompany all groups, providing step-by-step guidance for performing Umrah rituals correctly. We also conduct pre-departure training sessions in Attock."
  },
  {
    question: "What vaccinations are required?",
    answer: "Meningitis (ACYW) vaccination is mandatory and must be taken at least 10 days before travel. Polio vaccination is required for Pakistani travelers. COVID-19 vaccination may also be required depending on current regulations."
  },
  {
    question: "How far are the hotels from Haram?",
    answer: "Economy packages: 800m-1.5km walking distance. Standard packages: 400-800m. Premium packages: 100-400m or direct Haram view. All packages include convenient shuttle services to Haram."
  },
];

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-slate-200">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-5 px-6 focus:outline-none"
      >
        <span className="text-lg font-medium text-brand-blue-dark">{question}</span>
        {isOpen ? <ChevronUp className="w-6 h-6 text-brand-blue" /> : <ChevronDown className="w-6 h-6 text-slate-500" />}
      </button>
      {isOpen && (
        <motion.div 
          className="px-6 pb-5 text-slate-600"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <p>{answer}</p>
        </motion.div>
      )}
    </div>
  );
};

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <motion.section 
      id="faq" 
      className="bg-white py-20"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue-dark">Frequently Asked Questions</h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Everything you need to know about booking your Umrah.
          </p>
        </div>
        <div className="max-w-3xl mx-auto bg-brand-gray rounded-xl shadow-sm overflow-hidden">
          {faqData.map((item, index) => (
            <AccordionItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default FAQ;