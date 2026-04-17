import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Crosshair, Users, Shield } from 'lucide-react';

export default function Features() {
  const cards = [
    { icon: <Heart className="w-5 h-5 text-rose-500" />, title: "Calm", subtitle: "No infinite scroll, no addictive loops.", bg: "bg-rose-50" },
    { icon: <Crosshair className="w-5 h-5 text-teal-600" />, title: "Focused", subtitle: "Content that matters.", bg: "bg-teal-50" },
    { icon: <Users className="w-5 h-5 text-indigo-500" />, title: "Inclusive", subtitle: "Designed for all neurotypes.", bg: "bg-indigo-50" },
    { icon: <Shield className="w-5 h-5 text-amber-500" />, title: "Secure", subtitle: "Your data is yours.", bg: "bg-amber-50" },
  ];

  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto text-center">
      <div className="mb-12">
        <span className="text-rose-500 text-sm font-semibold tracking-wider uppercase mb-3 block">FEATURES</span>
        <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 leading-tight mb-4">
          Social Connection.<br/>Without the Overwhelm.
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          We've eliminated the toxic elements of traditional social media. No algorithms 
          designed to make you addicted. Just authentic connection in a safe space.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
          >
            <div className={`w-12 h-12 rounded-full ${card.bg} flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform`}>
              {card.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2 font-outfit">{card.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{card.subtitle}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
