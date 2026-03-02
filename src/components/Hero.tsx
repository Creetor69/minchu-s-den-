import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';

import { Link } from 'react-router-dom';

export const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const blur = useTransform(scrollYProgress, [0, 0.5], ["blur(0px)", "blur(20px)"]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Logo drawing animation progress
  const logoDrawProgress = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const huskyOpacity = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);

  return (
    <section ref={containerRef} className="relative h-[120vh] w-full overflow-hidden flex flex-col items-center">
      {/* Background Video/Image */}
      <motion.div 
        style={{ 
          y, 
          scale, 
          filter: blur, 
          opacity: bgOpacity,
          rotateX: useSpring(useTransform(scrollYProgress, [0, 0.5], [0, 15]), { damping: 20, stiffness: 100 }),
          rotateY: useSpring(useTransform(scrollYProgress, [0, 0.5], [0, 5]), { damping: 20, stiffness: 100 }),
          transformPerspective: "1200px"
        }} 
        className="fixed inset-0 z-0 h-screen origin-top"
      >
        <img
          src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2069&auto=format&fit=crop"
          alt="Dogs playing"
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-teal/90 via-teal/30 to-sand" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-48 md:pt-64">
        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: -20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: "1000px" }}
        >
          <h1 className="text-4xl md:text-8xl font-serif text-white mb-8 md:mb-12 leading-[0.85] tracking-tighter">
            NOT A <span className="italic text-orange-accent drop-shadow-[0_0_30px_rgba(212,175,55,0.3)]">KENNEL.</span> <br />
            <motion.span
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 1.2 }}
              className="text-sand/90"
            >
              A SANCTUARY.
            </motion.span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="text-lg md:text-2xl text-white/80 font-light tracking-wide mb-12 md:mb-16 max-w-3xl mx-auto leading-relaxed"
          >
            Luxury Pet Boarding & Elite Training <br />
            <span className="text-[10px] uppercase tracking-[1em] font-bold opacity-40 mt-6 block">Kanakapura Road • Bangalore</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10"
          >
            <motion.a
              whileHover={{ scale: 1.05, shadow: "0 20px 60px -10px rgba(212,175,55,0.4)" }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/91XXXXXXXXXX?text=Hi%20Minchu’s%20Den,%20I%20want%20to%20book%20boarding"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-orange-accent text-teal px-8 md:px-14 py-4 md:py-6 rounded-full flex items-center gap-4 font-black text-lg md:text-xl transition-all uppercase tracking-widest"
            >
              <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
              SECURE A SPOT
            </motion.a>
            <Link 
              to="/services"
              className="group text-white border border-white/20 px-8 md:px-14 py-4 md:py-6 rounded-full flex items-center gap-4 font-black text-lg md:text-xl transition-all backdrop-blur-xl hover:bg-white/5 uppercase tracking-widest"
            >
              THE EXPERIENCE
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Drawing Logo Animation on Scroll */}
      <div className="absolute bottom-0 left-0 w-full h-[50vh] flex items-center justify-center pointer-events-none">
        <div className="relative w-48 h-48 md:w-64 md:h-64">
          <svg viewBox="0 0 100 100" className="w-full h-full text-teal/20 fill-none">
            {/* Background Path */}
            <path
              d="M10,90 L10,40 L50,10 L90,40 L90,90 Z"
              stroke="currentColor"
              strokeWidth="1"
              className="opacity-20"
            />
            {/* Drawing Path */}
            <motion.path
              d="M10,90 L10,40 L50,10 L90,40 L90,90 Z"
              stroke="#D4AF37"
              strokeWidth="2"
              style={{ pathLength: logoDrawProgress }}
              className="drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]"
            />
            <motion.path
              d="M30,40 C35,40 40,35 40,30 C40,25 35,20 30,20 C25,20 20,25 20,30 C20,35 25,40 30,40 Z M70,40 C75,40 80,35 80,30 C80,25 75,20 70,20 C65,20 60,25 60,30 C60,35 65,40 70,40 Z M50,30 C55,30 60,25 60,20 C60,15 55,10 50,10 C45,10 40,15 40,20 C40,25 45,30 50,30 Z M50,90 C65,90 80,75 80,55 C80,45 70,35 50,35 C30,35 20,45 20,55 C20,75 35,90 50,90 Z"
              fill="#D4AF37"
              style={{ opacity: huskyOpacity }}
              className="drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]"
            />
          </svg>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-white/40 text-[10px] tracking-[0.6em] uppercase font-bold">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-16 bg-gradient-to-b from-orange-accent to-transparent" 
        />
      </motion.div>
    </section>
  );
};
