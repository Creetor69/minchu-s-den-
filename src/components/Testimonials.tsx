import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  const reviews = [
    { name: "Ananya Rao", pet: "Bruno (Golden Retriever)", text: "Minchu's Den is truly a second home for Bruno. He didn't even want to leave! The updates were so reassuring.", rating: 5 },
    { name: "Vikram Singh", pet: "Shadow (Husky)", text: "The training program transformed Shadow. He's much more obedient and calm now. Highly recommended!", rating: 5 },
    { name: "Priya K.", pet: "Milo (Beagle)", text: "Safe, clean, and full of love. Milo had a blast during his 10-day stay. Thank you team!", rating: 5 },
    { name: "Rahul M.", pet: "Simba (Indie)", text: "Best boarding near Kanakapura Road. The personalized attention is what sets them apart.", rating: 5 }
  ];

  return (
    <div className="pt-20 bg-sand">
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-8xl font-serif text-teal mb-6">Testimonials</h1>
            <p className="text-xl text-charcoal/60">What our pet parents have to say.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {reviews.map((rev, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-12 rounded-[3rem] shadow-sm border border-forest/5 relative overflow-hidden"
              >
                <Quote className="absolute -top-4 -right-4 w-24 h-24 text-forest/5" />
                <div className="flex gap-1 mb-6">
                  {[...Array(rev.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-orange-accent text-orange-accent" />
                  ))}
                </div>
                <p className="text-xl font-serif text-teal mb-8 leading-relaxed italic">"{rev.text}"</p>
                <div>
                  <h4 className="font-bold text-charcoal">{rev.name}</h4>
                  <p className="text-xs uppercase tracking-widest text-charcoal/40 mt-1">{rev.pet}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
