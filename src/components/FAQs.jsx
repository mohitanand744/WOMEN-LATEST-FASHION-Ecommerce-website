import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS_DATA = [
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for all unworn items in their original condition with tags attached. Custom or personalized items are final sale."
  },
  {
    question: "How do I track my order?",
    answer: "Once your order ships, you will receive a tracking number via email. You can use this number on our website or the carrier's site to track your package."
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship to over 100 countries worldwide. Shipping costs and delivery times vary depending on the destination."
  },
  {
    question: "Are your products true to size?",
    answer: "Most of our products are true to size. We provide a detailed size guide on each product page to help you choose the best fit."
  }
];

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
      >
        <span className="text-lg font-serif text-white hover:text-gold-400 transition-colors">{question}</span>
        <ChevronDown 
          className={`text-gold-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          size={20} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-400 font-body leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQs = () => {
  return (
    <div className="w-full py-20 relative overflow-hidden border-t border-white/5">
      {/* Background Effect */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <img src="/bgEffect.avif" className="w-full h-full object-cover" alt="" />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-[1px] w-12 bg-gold-500"></div>
            <span className="text-gold-400 text-sm font-bold uppercase tracking-[0.4em] font-body">Support</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Frequently Asked Questions</h2>
          <div className="w-24 h-1 bg-gold-500 rounded-full"></div>
          <p className="mt-6 text-gray-400 text-lg text-center max-w-2xl font-body">
            Find answers to common questions about our services, shipping, and policies.
          </p>
        </div>

        <div className="glass-dark rounded-3xl border border-white/10 p-8 md:p-12">
          {FAQS_DATA.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQs;
