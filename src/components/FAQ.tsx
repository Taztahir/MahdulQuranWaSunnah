import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "What are the available study times?",
    answer: "We offer flexible scheduling options, including morning, afternoon, and evening sessions to accommodate students from different time zones."
  },
  {
    question: "Do you offer classes for children?",
    answer: "Yes, we have specialized programs for children starting from age 5, focusing on basic Arabic reading and memorization."
  },
  {
    question: "Are the instructors qualified?",
    answer: "Our instructors are highly qualified, with many holding Ijazahs in different recitations of the Holy Quran."
  },
  {
    question: "Can I learn if I don't speak Arabic?",
    answer: "Absolutely! Our beginner courses are designed specifically for those with no prior knowledge of Arabic."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex justify-center mb-4"
          >
            <HelpCircle className="text-secondary w-10 h-10" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6 rounded-full" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border-2 border-primary/5 rounded-3xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className={`w-full flex items-center justify-between p-6 md:p-8 text-left transition-colors font-bold text-lg md:text-xl
                  ${activeIndex === index ? 'bg-primary text-white' : 'bg-white text-primary hover:bg-primary/5'}`}
              >
                <span className="flex-1 pr-4">{faq.question}</span>
                <ChevronDown className={`w-6 h-6 transition-transform transform ${activeIndex === index ? 'rotate-180 text-white' : 'text-secondary'}`} />
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 md:p-8 text-primary/70 font-medium leading-relaxed bg-surface/50 border-t border-primary/5">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
