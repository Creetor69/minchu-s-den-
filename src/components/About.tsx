import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, History, Target, Rocket } from 'lucide-react';

export const About = () => {
  const timeline = [
    { year: "2015", title: "The Beginning", desc: "Started as a small home-based boarding service driven by love for dogs." },
    { year: "2018", title: "Professional Training", desc: "Introduced certified training programs for adult dogs and puppies." },
    { year: "2021", title: "Expansion", desc: "Opened our second location near Kanakapura Road with enhanced facilities." },
    { year: "2024", title: "Premium Sanctuary", desc: "Redefined as a luxury pet sanctuary with 24/7 personalized care." }
  ];

  return (
    <div className="pt-20 bg-sand">
      {/* Hero */}
      <section className="py-16 md:py-24 px-6 bg-teal text-sand">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-serif mb-6 md:mb-8 tracking-tighter"
          >
            Our Story
          </motion.h1>
          <p className="text-lg md:text-2xl font-light max-w-3xl mx-auto opacity-80 leading-relaxed">
            Parents don't leave pets with businesses. They leave them with people.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-6xl font-serif text-teal mb-6 md:mb-8 tracking-tight">Our Philosophy</h2>
            <p className="text-charcoal/70 text-base md:text-lg leading-relaxed mb-6">
              At Minchu's Den, we believe in creating a "home away from home." We don't use cages or cold kennels. Instead, we offer a warm, supervised environment where every dog is treated like family.
            </p>
            <p className="text-charcoal/70 text-base md:text-lg leading-relaxed">
              Our approach to training is rooted in positive reinforcement and understanding canine psychology, ensuring long-lasting results and a happy pet.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {[
              { icon: <History className="w-6 h-6 md:w-8 md:h-8" />, title: "Legacy", val: "10+ Years" },
              { icon: <Target className="w-6 h-6 md:w-8 md:h-8" />, title: "Success", val: "1k+ Trained" },
              { icon: <Rocket className="w-6 h-6 md:w-8 md:h-8" />, title: "Growth", val: "2 Locations" },
              { icon: <Heart className="w-6 h-6 md:w-8 md:h-8" />, title: "Love", val: "Infinite" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-sm border border-teal/5 flex flex-col items-center text-center group hover:border-orange-accent transition-colors duration-500">
                <div className="text-orange-accent mb-4 group-hover:scale-110 transition-transform duration-500">{item.icon}</div>
                <div className="text-xl md:text-2xl font-serif text-teal">{item.val}</div>
                <div className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-6xl font-serif text-teal text-center mb-12 md:mb-20 tracking-tight">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-teal/10 -translate-x-1/2 hidden md:block" />
            <div className="space-y-12 md:space-y-24">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 text-center ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <span className="text-3xl md:text-4xl font-serif text-orange-accent">{item.year}</span>
                    <h3 className="text-xl md:text-2xl font-serif text-teal mt-2">{item.title}</h3>
                    <p className="text-charcoal/60 mt-4 text-sm md:text-base leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-teal rounded-full flex items-center justify-center text-white relative z-10 shadow-xl shrink-0">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

import { Heart } from 'lucide-react';
