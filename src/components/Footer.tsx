import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Instagram, Facebook, Mail, MapPin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-teal text-sand pt-32 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_var(--tw-gradient-stops))] from-orange-accent/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-20 mb-32">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-4 mb-10 group">
              <div className="w-16 h-16 bg-orange-accent rounded-2xl flex items-center justify-center shadow-2xl group-hover:rotate-6 transition-transform duration-500">
                <span className="text-teal font-serif font-black text-3xl">M</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-serif font-black text-3xl leading-none tracking-tighter">MINCHU'S</span>
                <span className="text-orange-accent font-serif text-sm font-black leading-none tracking-[0.4em]">DEN</span>
              </div>
            </Link>
            <p className="text-sand/40 text-2xl font-light leading-relaxed max-w-md mb-12">
              The ultimate sanctuary for elite pet boarding and professional training in Bangalore.
            </p>
            <div className="flex gap-6">
              {[Instagram, Facebook, Twitter, Mail].map((Icon, i) => (
                <motion.a
                  key={i}
                  whileHover={{ y: -5, color: "#D4AF37" }}
                  href="#"
                  className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-sand/60 transition-all border border-white/5"
                >
                  <Icon className="w-6 h-6" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-orange-accent font-black text-xs uppercase tracking-[0.4em] mb-10">The Den</h4>
            <ul className="space-y-6">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Facilities', path: '/facilities' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Pricing', path: '/pricing' }
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sand/60 hover:text-orange-accent transition-colors text-lg font-light">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-orange-accent font-black text-xs uppercase tracking-[0.4em] mb-10">Connect</h4>
            <ul className="space-y-8">
              <li className="flex gap-4">
                <MapPin className="w-6 h-6 text-orange-accent shrink-0" />
                <span className="text-sand/60 leading-relaxed font-light">Kanakapura Road, <br />Bangalore, KA 560062</span>
              </li>
              <li className="flex gap-4">
                <Phone className="w-6 h-6 text-orange-accent shrink-0" />
                <span className="text-sand/60 font-light">+91 XXXXX XXXXX</span>
              </li>
              <li className="flex gap-4">
                <Mail className="w-6 h-6 text-orange-accent shrink-0" />
                <span className="text-sand/60 font-light">hello@minchusden.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-sand/20 text-sm font-black tracking-widest uppercase">© 2024 MINCHU'S DEN • ELITE PET SANCTUARY</p>
          <div className="flex gap-12">
            <a href="#" className="text-sand/20 hover:text-orange-accent transition-colors text-xs font-black tracking-widest uppercase">Privacy Policy</a>
            <a href="#" className="text-sand/20 hover:text-orange-accent transition-colors text-xs font-black tracking-widest uppercase">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <motion.a
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/91XXXXXXXXXX"
        className="fixed bottom-10 right-10 z-50 bg-[#25D366] text-white w-20 h-20 rounded-full flex items-center justify-center shadow-[0_20px_50px_rgba(37,211,102,0.3)]"
      >
        <MessageCircle className="w-10 h-10" />
      </motion.a>
    </footer>
  );
};
