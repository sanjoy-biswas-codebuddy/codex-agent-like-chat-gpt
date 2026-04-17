import React from 'react';
import { motion } from 'framer-motion';
import { CircleCheck } from 'lucide-react';

export default function Community() {
  const sections = [
    {
      title: "Connection, focus, and self-expression",
      items: ["Ad-free uninterrupted", "No intrusive algorithms", "Real connections with people that bring you value", "Share moments over likes"],
      bg: "bg-rose-100",
      pill: "AD-FREE & CHRONOLOGICAL"
    },
    {
      title: "Support, education, and shared experiences",
      items: ["Resources targeted for neurodivergent individuals", "Connect with health professionals", "Sign up to masterclasses", "A supportive community built around learning and positivity"],
      bg: "bg-green-100",
      pill: "EXPERTS & COMMUNITY",
      reverse: true
    },
    {
      title: "Community building, knowledge sharing, and events",
      items: ["Host specific groups", "Content that builds real friendships on interests", "Local and global get togethers", "Mentorship opportunities"],
      bg: "bg-indigo-100",
      pill: "GROUPS & GET-TOGETHERS"
    },
    {
      title: "Promote inclusion and manage engagement",
      items: ["Curated filltered spaces", "In-depth controls and moderation tools", "Manage your notifications", "Tools for balanced screen time"],
      bg: "bg-teal-100",
      pill: "DIGITAL WELLBEING",
      reverse: true
    }
  ];

  return (
    <section id="community" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 leading-tight">
          Find <span className="text-rose-500">Your Place</span> in Our Community
        </h2>
        <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
          Tailor your space with exactly what you want and need from social connection.
        </p>
      </div>

      <div className="flex flex-col gap-12">
        {sections.map((section, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col md:flex-row shadow-sm border border-slate-100 bg-white rounded-[2rem] overflow-hidden ${section.reverse ? 'md:flex-row-reverse' : ''}`}
          >
            {/* Visual Side */}
            <div className={`w-full md:w-1/2 min-h-[400px] ${section.bg} relative flex items-center justify-center p-8 overflow-hidden`}>
              <div className="absolute inset-0 bg-white/20 blur-2xl rounded-full scale-150 mix-blend-overlay"></div>
              
              {/* Phone Mockup Representation */}
              <div className="relative w-64 h-[450px] bg-slate-900 rounded-[2.5rem] border-4 border-slate-800 p-2 shadow-2xl translate-y-12 shrink-0">
                <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden sticky pointer-events-none p-4 pt-8">
                  <div className="flex gap-2 mb-4">
                    <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                    <div className="w-1/2 h-4 rounded mt-2 bg-slate-200"></div>
                  </div>
                  <div className="w-full h-32 rounded-xl bg-slate-100 mb-4"></div>
                  <div className="w-full h-8 rounded bg-slate-100 mb-2"></div>
                  <div className="w-3/4 h-8 rounded bg-slate-100 mb-2"></div>
                  
                  {/* Floating Notification */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 bg-teal-800 text-white p-3 rounded-2xl shadow-xl flex items-center gap-2 transform -rotate-3 hover:rotate-0 transition-transform">
                    <div className="w-2 h-2 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.8)]"></div>
                    <span className="text-xs font-medium">New match in your area!</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="w-full md:w-1/2 p-12 md:p-16 flex flex-col justify-center bg-white">
              <span className="text-xs font-bold text-rose-500 tracking-wider mb-4 uppercase inline-block">
                {section.pill}
              </span>
              <h3 className="text-3xl md:text-4xl font-outfit font-bold text-slate-900 mb-6 leading-tight">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-4 text-slate-600">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CircleCheck className="w-5 h-5 text-teal-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
