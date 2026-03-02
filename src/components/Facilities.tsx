import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Droplets, LayoutGrid, PhoneCall, Camera, Thermometer } from 'lucide-react';

export const Facilities = () => {
  const items = [
    { icon: <Camera />, title: "CCTV Monitored", desc: "24/7 live monitoring of all play and rest areas for complete peace of mind." },
    { icon: <Droplets />, title: "Clean Drinking Water", desc: "Fresh, filtered water available at all times in hygienic dispensers." },
    { icon: <LayoutGrid />, title: "Separate Zones", desc: "Dedicated spaces for large dogs, small dogs, and puppies to ensure safety." },
    { icon: <PhoneCall />, title: "Emergency Vet", desc: "On-call veterinary support and immediate transport if needed." },
    { icon: <Thermometer />, title: "Climate Control", desc: "Well-ventilated and temperature-regulated spaces for maximum comfort." },
    { icon: <ShieldCheck />, title: "Hygienic Spaces", desc: "Daily deep cleaning and sanitization of all areas using pet-safe products." }
  ];

  return (
    <div className="pt-20 bg-sand">
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h1 className="text-4xl md:text-7xl font-serif text-teal mb-6 tracking-tighter">Facilities & Safety</h1>
            <p className="text-lg md:text-2xl text-charcoal/60 max-w-2xl mx-auto font-light">Your pet's safety and comfort are our highest priorities. Explore our world-class facilities.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] shadow-sm border border-teal/5 flex flex-col items-center text-center group hover:border-orange-accent transition-all duration-500"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 bg-sand rounded-xl md:rounded-2xl flex items-center justify-center text-orange-accent mb-6 group-hover:bg-teal group-hover:text-white transition-all duration-500 shadow-inner">
                  {React.cloneElement(item.icon as React.ReactElement, { className: "w-6 h-6 md:w-8 md:h-8" })}
                </div>
                <h3 className="text-xl md:text-2xl font-serif text-teal mb-4 tracking-tight">{item.title}</h3>
                <p className="text-charcoal/60 leading-relaxed text-sm md:text-base font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
