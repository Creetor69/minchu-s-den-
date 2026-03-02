import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export const FAQ = () => {
  const faqs = [
    { q: "What should I bring for my pet's stay?", a: "We recommend bringing your pet's regular food to avoid digestive issues, their favorite bed or blanket for comfort, and any necessary medications." },
    { q: "Are vaccinations mandatory?", a: "Yes, for the safety of all pets, we require up-to-date vaccinations including DHPP, Rabies, and Kennel Cough." },
    { q: "Do you offer pickup and drop services?", a: "Yes, we offer pickup and drop services within a certain radius of our locations. Please contact us for details." },
    { q: "Can I visit the facility before booking?", a: "Absolutely! We encourage parents to visit our den. Please schedule a visit via WhatsApp." },
    { q: "What is your emergency protocol?", a: "We have 24/7 supervision and an on-call vet for any emergencies. We will also contact you immediately." }
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="pt-20 bg-sand">
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h1 className="text-4xl md:text-7xl font-serif text-teal mb-6 tracking-tighter">FAQs</h1>
            <p className="text-lg md:text-2xl text-charcoal/60 font-light">Everything you need to know about our den.</p>
          </div>

          <div className="space-y-4 md:space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl md:rounded-[2rem] overflow-hidden shadow-sm border border-teal/5">
                <button
                  onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                  className="w-full px-6 md:px-10 py-6 md:py-8 flex items-center justify-between text-left hover:bg-teal/5 transition-all duration-500 group"
                >
                  <span className="font-serif text-lg md:text-2xl text-teal group-hover:text-orange-accent transition-colors duration-500 tracking-tight">{faq.q}</span>
                  <div className="shrink-0 ml-4">
                    {activeIndex === i ? <Minus className="text-orange-accent w-5 h-5 md:w-6 md:h-6" /> : <Plus className="text-orange-accent w-5 h-5 md:w-6 md:h-6" />}
                  </div>
                </button>
                <AnimatePresence>
                  {activeIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="px-6 md:px-10 pb-6 md:pb-10"
                    >
                      <p className="text-charcoal/70 leading-relaxed text-sm md:text-lg font-light">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
