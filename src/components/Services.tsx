import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react';

export const Services = () => {
  const services = [
    {
      id: "boarding",
      title: "Boarding Services",
      subtitle: "A Home Away From Home",
      desc: "Our boarding service is designed to provide a stress-free environment for your pet while you're away. We operate in 2 peaceful locations with 24/7 supervision.",
      features: ["Home-style environment", "24/7 supervision", "Hygienic spaces", "Feeding schedule management", "Regular updates to parents"],
      img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=2071&auto=format&fit=crop"
    },
    {
      id: "puppy-boarding",
      title: "Puppy Boarding",
      subtitle: "Special Care for Little Ones",
      desc: "We understand that puppies need extra attention. Our structured 20-day observation program ensures your puppy socializes safely and learns routines.",
      features: ["Socialization time", "Potty routine monitoring", "Gentle handling", "20-day structured program"],
      img: "https://images.unsplash.com/photo-1591160690555-5debfba289f0?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "training",
      title: "Adult Dog Training",
      subtitle: "Obedience & Behavior",
      desc: "Our professional trainers work with your dog to correct behaviors and build a strong foundation of obedience.",
      features: ["Basic obedience", "Behavior correction", "Leash training", "Recall training"],
      img: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=1988&auto=format&fit=crop"
    },
    {
      id: "puppy-training",
      title: "Puppy Training",
      subtitle: "Foundation Discipline",
      desc: "Start early with our specialized puppy training. We focus on housebreaking, crate training, and social conditioning.",
      features: ["Housebreaking", "Crate training", "Social conditioning", "Basic commands"],
      img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=2071&auto=format&fit=crop"
    },
    {
      id: "day-care",
      title: "Day Care",
      subtitle: "Play & Socialize",
      desc: "Ideal for working professionals. Your dog gets to play, socialize, and rest in a safe environment during the day.",
      features: ["Flexible hours", "Play sessions", "Social time", "Daily routine"],
      img: "https://images.unsplash.com/photo-1541591415612-6bb3024573bb?q=80&w=1974&auto=format&fit=crop"
    }
  ];

  return (
    <div className="pt-20 bg-sand">
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h1 className="text-4xl md:text-7xl font-serif text-teal mb-6 tracking-tighter">Our Services</h1>
            <p className="text-lg md:text-2xl text-charcoal/60 max-w-2xl mx-auto font-light">Tailored care and training programs for every stage of your pet's life.</p>
          </div>

          <div className="space-y-20 md:space-y-32">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row gap-10 md:gap-16 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 w-full">
                  <div className="aspect-video rounded-[2rem] overflow-hidden shadow-2xl group">
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                      referrerPolicy="no-referrer" 
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <span className="text-orange-accent font-black tracking-[0.3em] uppercase text-[10px] md:text-xs">{service.subtitle}</span>
                  <h2 className="text-3xl md:text-6xl font-serif text-teal mt-4 mb-6 tracking-tight">{service.title}</h2>
                  <p className="text-charcoal/70 text-base md:text-lg leading-relaxed mb-8 font-light">{service.desc}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {service.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-3 group">
                        <CheckCircle2 className="text-orange-accent w-5 h-5 group-hover:scale-110 transition-transform" />
                        <span className="text-charcoal/80 text-sm font-medium">{f}</span>
                      </div>
                    ))}
                  </div>
                  <a
                    href={`https://wa.me/91XXXXXXXXXX?text=Hi%20Minchu’s%20Den,%20I%20want%20to%20know%20more%20about%20${service.title}`}
                    className="inline-flex items-center gap-4 bg-teal text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-black text-xs md:text-sm tracking-widest uppercase hover:bg-orange-accent hover:text-teal transition-all shadow-xl"
                  >
                    <MessageCircle className="w-5 h-5" />
                    ENQUIRE NOW
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
