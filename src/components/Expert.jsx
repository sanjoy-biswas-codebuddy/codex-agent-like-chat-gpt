import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Video, BookOpen, Share2 } from 'lucide-react';

export default function Expert() {
  const expertCards = [
    { icon: <UserCheck className="w-6 h-6 text-rose-500" />, title: "Verified Profile", desc: "Build authority and trust within our community in a safe setting." },
    { icon: <Video className="w-6 h-6 text-rose-500" />, title: "Host Live Sessions", desc: "Engage with your audience in real-time." },
    { icon: <BookOpen className="w-6 h-6 text-rose-500" />, title: "Masterclass", desc: "Teach and monetize your expertise through courses." },
    { icon: <Share2 className="w-6 h-6 text-rose-500" />, title: "Grow Your Network", desc: "Connect with like-minded professionals globally." },
  ];

  return (
    <section id="expert" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        {/* Left Side */}
        <div className="flex-1 w-full lg:max-w-md">
          <span className="text-rose-500 text-sm font-semibold tracking-wider uppercase mb-3 block">FOR PROFESSIONALS</span>
          <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 leading-tight mb-6">
            Join as an <span className="text-rose-500">Expert</span>
          </h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Are you a coach, therapist, educator, or simply someone passionate about mindfulness? Build your professional practice in a safe and structured environment focused on mutual growth.
          </p>
          <ul className="space-y-3 mb-10 text-sm text-slate-600 font-medium">
             <li className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center text-rose-500">✓</div>
                Connect seamlessly with users
             </li>
             <li className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center text-rose-500">✓</div>
                Manage your schedule via Masterclass
             </li>
             <li className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center text-rose-500">✓</div>
                Grow revenue from live sessions
             </li>
          </ul>
          <button className="bg-gradient-to-r from-rose-400 to-rose-600 text-white px-8 py-3.5 rounded-full font-medium shadow-lg shadow-rose-200 hover:scale-105 transition-all w-max inline-block">
            Apply Now
          </button>
        </div>

        {/* Right Side Cards */}
        <div className="flex-1 w-full grid sm:grid-cols-2 gap-6">
          {expertCards.map((card, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-[2rem] bg-rose-50 border border-white shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h4 className="text-xl font-bold font-outfit text-slate-900 mb-2">{card.title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
