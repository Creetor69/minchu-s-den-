import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[10000] bg-teal flex flex-col items-center justify-center"
        >
          <div className="relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="w-32 h-32 bg-orange-accent rounded-[2.5rem] flex items-center justify-center shadow-[0_0_50px_rgba(212,175,55,0.3)]"
            >
              <span className="text-teal font-serif font-black text-5xl">M</span>
            </motion.div>
            
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute -bottom-8 left-0 h-1 bg-orange-accent rounded-full"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-16 text-center"
          >
            <h2 className="text-sand font-serif text-2xl tracking-[0.5em] uppercase font-black">Minchu's Den</h2>
            <p className="text-orange-accent font-serif italic mt-2 opacity-60">The Elite Sanctuary</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
