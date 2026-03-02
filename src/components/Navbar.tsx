import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-700 px-4 md:px-8 py-4 md:py-6",
        scrolled ? "bg-teal/95 backdrop-blur-2xl shadow-2xl py-3 md:py-4" : "bg-transparent"
      )}
    >
      <div className="max-w-[1800px] mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 md:gap-4 group">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5, shadow: "0 0 30px rgba(212,175,55,0.4)" }}
            className="w-10 h-10 md:w-14 md:h-14 bg-orange-accent rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-500 shadow-2xl"
          >
            <span className="text-teal font-serif font-black text-xl md:text-2xl">M</span>
          </motion.div>
          <div className="flex flex-col">
            <span className={cn("font-serif font-black text-lg md:text-2xl leading-none tracking-tighter transition-colors duration-700", scrolled ? "text-white" : "text-white")}>MINCHU'S</span>
            <span className="text-orange-accent font-serif text-[10px] md:text-sm font-black leading-none tracking-[0.3em]">DEN</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-xs font-black tracking-[0.2em] uppercase transition-all relative group py-2",
                scrolled ? "text-white/70 hover:text-orange-accent" : "text-white/80 hover:text-white"
              )}
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-accent transition-all duration-500 group-hover:w-full" />
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-orange-accent text-teal px-10 py-4 rounded-full text-xs font-black tracking-[0.2em] uppercase hover:bg-white hover:text-teal transition-all shadow-2xl hover:-translate-y-1"
          >
            RESERVE
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden z-[60] p-2 relative" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
              transition={{ duration: 0.3, ease: "backOut" }}
            >
              {isOpen ? (
                <X className="text-teal w-8 h-8 md:w-10 md:h-10" />
              ) : (
                <Menu className={cn("w-8 h-8 md:w-10 md:h-10 transition-colors", scrolled ? "text-white" : "text-white")} />
              )}
            </motion.div>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 150 }}
            className="fixed inset-0 bg-sand z-50 flex flex-col p-6 md:p-12 pt-28 md:pt-32 gap-4 md:gap-6 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-2 md:gap-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-4xl md:text-6xl font-serif font-black transition-all duration-500 block py-2",
                      location.pathname === link.path ? "text-orange-accent" : "text-teal hover:text-orange-accent"
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-auto pb-8"
            >
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-teal text-white text-center py-6 md:py-8 rounded-3xl font-black tracking-[0.2em] text-sm md:text-lg uppercase shadow-2xl block hover:bg-orange-accent hover:text-teal transition-all duration-500"
              >
                RESERVE NOW
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
