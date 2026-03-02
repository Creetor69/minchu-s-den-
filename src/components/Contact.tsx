import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData);
    const text = `Hi Minchu's Den, I want to book a service.
Name: ${data.name}
Phone: ${data.phone}
Pet Name: ${data.petName}
Service: ${data.service}
Dates: ${data.dates}`;
    
    window.open(`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="pt-20 bg-sand">
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-4xl md:text-7xl font-serif text-teal mb-6 md:mb-8 tracking-tighter">Get in Touch</h1>
              <p className="text-base md:text-lg text-charcoal/60 mb-10 md:mb-12 leading-relaxed font-light">
                Ready to give your pet the vacation they deserve? Or have questions about our training programs? We're here to help.
              </p>

              <div className="space-y-6 md:space-y-8">
                {[
                  { icon: <MapPin className="w-5 h-5 md:w-6 md:h-6" />, title: "Our Den", val: "Near Kanakapura Road, Bangalore" },
                  { icon: <Phone className="w-5 h-5 md:w-6 md:h-6" />, title: "Call Us", val: "+91 XXXXXXXXXX" },
                  { icon: <Mail className="w-5 h-5 md:w-6 md:h-6" />, title: "Email Us", val: "hello@minchusden.com" },
                  { icon: <Clock className="w-5 h-5 md:w-6 md:h-6" />, title: "Open Hours", val: "24/7 Open Badge" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 md:gap-6 items-start group">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl md:rounded-2xl flex items-center justify-center text-orange-accent shadow-sm group-hover:bg-teal group-hover:text-white transition-all duration-500">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-serif text-teal text-lg md:text-xl tracking-tight">{item.title}</h4>
                      <p className="text-charcoal/60 text-sm md:text-base font-light">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 md:p-16 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl border border-teal/5"
            >
              <h2 className="text-2xl md:text-3xl font-serif text-teal mb-8 tracking-tight">Book a Service</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/40">Your Name</label>
                    <input name="name" required className="w-full bg-sand/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-orange-accent transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/40">Phone Number</label>
                    <input name="phone" required className="w-full bg-sand/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-orange-accent transition-all text-sm" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/40">Pet Name</label>
                    <input name="petName" required className="w-full bg-sand/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-orange-accent transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/40">Service Required</label>
                    <select name="service" className="w-full bg-sand/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-orange-accent transition-all appearance-none text-sm">
                      <option>Boarding</option>
                      <option>Puppy Boarding</option>
                      <option>Training</option>
                      <option>Day Care</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/40">Preferred Dates</label>
                  <input name="dates" placeholder="e.g. 12th - 15th March" className="w-full bg-sand/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-orange-accent transition-all text-sm" />
                </div>
                <button
                  type="submit"
                  className="w-full bg-teal text-white py-5 rounded-2xl font-black text-sm md:text-base tracking-widest uppercase hover:bg-orange-accent hover:text-teal transition-all flex items-center justify-center gap-4 shadow-xl"
                >
                  <MessageCircle className="w-6 h-6" />
                  BOOK VIA WHATSAPP
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] md:h-[500px] bg-teal/5 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-teal/10 font-serif text-2xl md:text-4xl tracking-tighter">Google Maps Embed Placeholder</p>
        </div>
      </section>
    </div>
  );
};
