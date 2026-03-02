import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Shield, Heart, Home, Star, ArrowRight, CheckCircle2, MessageCircle, Calendar, UserCheck, Bell } from 'lucide-react';
import { Counter } from './Counter';
import { Link } from 'react-router-dom';

export const HomeContent = () => {
  const experienceRef = useRef(null);
  const { scrollYProgress: experienceScroll } = useScroll({
    target: experienceRef,
    offset: ["start end", "end start"]
  });
  
  const experienceImageY = useTransform(experienceScroll, [0, 1], ["-15%", "15%"]);

  const features = [
    {
      icon: <Home className="w-8 h-8 text-orange-accent" />,
      title: "Elite Boarding",
      desc: "Zero cages. Zero cold kennels. A bespoke homestay experience with 24/7 elite supervision."
    },
    {
      icon: <Star className="w-8 h-8 text-orange-accent" />,
      title: "Bespoke Training",
      desc: "Advanced behavioral programs tailored to the unique psychological profile of your pet."
    },
    {
      icon: <Shield className="w-8 h-8 text-orange-accent" />,
      title: "Fortress Safety",
      desc: "State-of-the-art CCTV, medical-grade hygiene, and immediate emergency veterinary access."
    }
  ];

  const steps = [
    { icon: <MessageCircle />, title: "Consultation", desc: "Begin your journey with a private WhatsApp consultation." },
    { icon: <UserCheck />, title: "Assessment", desc: "A professional evaluation of your pet's temperament and needs." },
    { icon: <Calendar />, title: "The Retreat", desc: "Your pet begins their curated luxury experience." },
    { icon: <Bell />, title: "Live Updates", desc: "Stay connected with high-definition daily media updates." }
  ];

  return (
    <div className="bg-sand">
      {/* Trust Bar */}
      <section className="bg-teal py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_var(--tw-gradient-stops))] from-orange-accent/10 via-transparent to-transparent opacity-30" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-center">
            {[
              { val: 500, label: "Elite Stays", suffix: "+" },
              { val: 4, label: "Excellence Rating", suffix: ".9★" },
              { val: 24, label: "Vigilant Care", suffix: "/7" },
              { val: 10, label: "Years of Mastery", suffix: "+" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 1 }}
                className="group"
              >
                <span className="text-4xl md:text-6xl font-serif text-orange-accent font-bold block mb-2 drop-shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                  <Counter value={stat.val} suffix={stat.suffix} />
                </span>
                <span className="text-sand/40 text-[10px] uppercase tracking-[0.4em] font-black group-hover:text-orange-accent transition-colors duration-500">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 md:py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-serif text-teal mb-6 leading-none tracking-tighter"
            >
              THE <span className="text-orange-accent italic">STANDARDS</span> <br />OF EXCELLENCE
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              className="h-1 bg-orange-accent mx-auto rounded-full" 
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] border border-teal/5 group transition-all duration-700 hover:shadow-[0_60px_100px_-20px_rgba(0,0,0,0.15)]"
              >
                <div className="mb-8 w-16 h-16 bg-sand rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-teal group-hover:text-white transition-all duration-700 shadow-inner">{f.icon}</div>
                <h3 className="text-2xl font-serif text-teal mb-4 leading-none">{f.title}</h3>
                <p className="text-charcoal/60 leading-relaxed text-lg font-light">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Block */}
      <section ref={experienceRef} className="py-24 md:py-32 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 md:gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)]">
                <motion.img
                  style={{ y: experienceImageY }}
                  src="https://images.unsplash.com/photo-1541591415612-6bb3024573bb?q=80&w=1974&auto=format&fit=crop"
                  alt="Happy dog"
                  className="w-full h-[130%] object-cover brightness-90"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
                whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1 }}
                className="absolute -bottom-10 -right-10 bg-orange-accent p-8 md:p-16 rounded-[2rem] md:rounded-[3.5rem] text-teal shadow-2xl hidden lg:block border-4 md:border-8 border-white"
              >
                <p className="text-4xl md:text-7xl font-serif font-black mb-2 leading-none">
                  <Counter value={10} suffix="+" />
                </p>
                <p className="text-[10px] uppercase tracking-[0.5em] font-black opacity-60">YEARS OF <br />MASTERY</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
            >
              <h2 className="text-4xl md:text-7xl font-serif text-teal mb-8 md:mb-12 leading-[0.9] tracking-tighter">
                A RETREAT <br /><span className="text-orange-accent italic">REDEFINED.</span>
              </h2>
              <p className="text-charcoal/60 text-lg md:text-2xl mb-8 md:mb-16 leading-relaxed font-light">
                We believe that every pet deserves a vacation as much as their parents. Our sanctuary is designed to mimic a home environment, ensuring your pet feels safe, loved, and engaged.
              </p>
              <div className="space-y-6 md:space-y-8">
                {[
                  "Medical-grade hygiene protocols",
                  "Daily curated socialization sessions",
                  "Elite behavioral assessments",
                  "HD media updates for peace of mind"
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                    className="flex items-center gap-4 md:gap-6 group"
                  >
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-orange-accent/10 flex items-center justify-center group-hover:bg-orange-accent transition-colors duration-500">
                      <CheckCircle2 className="text-orange-accent w-5 h-5 md:w-6 md:h-6 group-hover:text-white transition-colors duration-500" />
                    </div>
                    <span className="text-charcoal/80 font-bold text-lg md:text-xl tracking-tight">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 md:py-32 bg-teal text-sand relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_var(--tw-gradient-stops))] from-orange-accent/5 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 md:mb-24 gap-8 md:gap-12">
            <div className="max-w-3xl">
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-7xl font-serif mb-8 md:mb-12 leading-none tracking-tighter"
              >
                THE <span className="text-orange-accent italic">DEN</span> <br />COLLECTION
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-sand/50 text-lg md:text-2xl leading-relaxed font-light"
              >
                From playful daycare to structured elite training, we provide everything your dog needs to thrive in a stress-free environment.
              </motion.p>
            </div>
            <Link 
              to="/services"
              className="text-orange-accent font-black flex items-center gap-4 text-lg md:text-xl group tracking-widest uppercase"
            >
              EXPLORE ALL <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-3 transition-transform duration-500" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {[
              { title: "Boarding", img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=2071&auto=format&fit=crop" },
              { title: "Puppy Care", img: "https://images.unsplash.com/photo-1591160690555-5debfba289f0?q=80&w=2070&auto=format&fit=crop" },
              { title: "Adult Training", img: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=1988&auto=format&fit=crop" },
              { title: "Personalized", img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=2070&auto=format&fit=crop" }
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 1 }}
                whileHover={{ y: -15, scale: 1.02 }}
                className="relative h-[450px] md:h-[550px] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden group cursor-none shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
              >
                <motion.img 
                  src={s.img} 
                  alt={s.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75 group-hover:brightness-100" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal via-teal/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute bottom-10 left-8 right-8 md:bottom-16 md:left-12 md:right-12">
                  <h3 className="text-2xl md:text-3xl font-serif text-white mb-4 leading-none tracking-tight">{s.title}</h3>
                  <div className="relative h-1 w-full bg-white/10 overflow-hidden rounded-full">
                    <div className="absolute top-0 left-0 h-full w-0 bg-orange-accent group-hover:w-full transition-all duration-1000 ease-out" />
                  </div>
                  <p className="text-white/0 group-hover:text-white/60 mt-6 transition-all duration-700 text-[10px] tracking-[0.4em] uppercase font-black transform translate-y-6 group-hover:translate-y-0">
                    VIEW PROGRAM
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 md:py-32 px-6 overflow-hidden bg-sand">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-serif text-teal mb-6 leading-none tracking-tighter"
            >
              THE <span className="text-orange-accent italic">PROCESS</span>
            </motion.h2>
            <p className="text-charcoal/40 text-lg md:text-2xl font-light tracking-wide">A seamless, transparent journey for your peace of mind.</p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute top-1/2 left-0 w-full h-1 bg-teal/5 hidden md:block -translate-y-1/2 origin-left rounded-full" 
            />
            
            <div className="grid md:grid-cols-4 gap-12 md:gap-20 relative">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 1 }}
                  className="flex flex-col items-center text-center group"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 10, backgroundColor: "#D4AF37", color: "#0A192F" }}
                    className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl md:rounded-[2rem] flex items-center justify-center text-teal shadow-[0_20px_50px_-10px_rgba(0,0,0,0.1)] mb-8 md:mb-10 relative z-10 transition-all duration-700 border border-teal/5"
                  >
                    {React.cloneElement(step.icon as React.ReactElement, { className: "w-8 h-8 md:w-10 md:h-10" })}
                  </motion.div>
                  <h3 className="text-xl md:text-2xl font-serif text-teal mb-4 leading-none">{step.title}</h3>
                  <p className="text-charcoal/50 leading-relaxed text-base md:text-lg font-light">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 md:py-48 relative overflow-hidden bg-teal">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.3 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 3 }}
            src="https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=2070&auto=format&fit=crop"
            alt="Happy dog and owner"
            className="w-full h-full object-cover opacity-10 grayscale"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-8xl font-serif text-sand mb-12 leading-[0.85] tracking-tighter"
          >
            READY FOR <br /> <span className="text-orange-accent italic">THE DEN?</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-sand/40 mb-12 md:mb-16 font-light tracking-wide max-w-2xl mx-auto"
          >
            Limited elite boarding slots available. Secure your pet's sanctuary today.
          </motion.p>
          <motion.a
            whileHover={{ scale: 1.05, shadow: "0 30px 60px -10px rgba(212,175,55,0.4)" }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/91XXXXXXXXXX"
            className="inline-flex items-center gap-4 md:gap-6 bg-orange-accent text-teal px-10 md:px-16 py-5 md:py-8 rounded-full font-black text-lg md:text-2xl shadow-2xl transition-all uppercase tracking-[0.2em]"
          >
            <MessageCircle className="w-6 h-6 md:w-8 md:h-8" />
            RESERVE NOW
          </motion.a>
        </div>
      </section>
    </div>
  );
};
