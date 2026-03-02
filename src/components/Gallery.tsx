import React from 'react';
import { motion } from 'framer-motion';

export const Gallery = () => {
  const images = [
    { url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2069&auto=format&fit=crop", title: "Playtime" },
    { url: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=2071&auto=format&fit=crop", title: "Resting" },
    { url: "https://images.unsplash.com/photo-1591160690555-5debfba289f0?q=80&w=2070&auto=format&fit=crop", title: "Puppy Care" },
    { url: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=1988&auto=format&fit=crop", title: "Training" },
    { url: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=2070&auto=format&fit=crop", title: "Personalized" },
    { url: "https://images.unsplash.com/photo-1541591415612-6bb3024573bb?q=80&w=1974&auto=format&fit=crop", title: "Outdoor" },
    { url: "https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=2070&auto=format&fit=crop", title: "Bonding" },
    { url: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=2070&auto=format&fit=crop", title: "Happy Pet" }
  ];

  return (
    <div className="pt-20 bg-sand">
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h1 className="text-4xl md:text-7xl font-serif text-teal mb-6 tracking-tighter">Gallery</h1>
            <p className="text-lg md:text-2xl text-charcoal/60 font-light">A glimpse into the life at Minchu's Den.</p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="relative group cursor-none overflow-hidden rounded-[2rem] md:rounded-[2.5rem] shadow-lg"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-teal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-white font-serif text-xl md:text-2xl tracking-tight">{img.title}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
