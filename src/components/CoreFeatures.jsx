import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Users, Video, Pencil, ShieldAlert, Award } from 'lucide-react';

export default function CoreFeatures() {
  const leftFeatures = [
    { icon: <Users className="text-indigo-500"/>, title: "Small Groups", desc: "A cozy environment to manage specific subjects without noisy chatter.", bg: "bg-indigo-50" },
    { icon: <Settings className="text-slate-500"/>, title: "Zen Mode", desc: "Reduce the interface visual noise for maximum focus and ease.", bg: "bg-slate-100" },
    { icon: <ShieldAlert className="text-rose-500"/>, title: "Moderation", desc: "Set boundaries on words and content that brings you down.", bg: "bg-rose-50" },
  ];
  
  const rightFeatures = [
    { icon: <Award className="text-amber-500"/>, title: "Activity Focus", desc: "Focus entirely on discussions over status metrics or views.", bg: "bg-amber-50" },
    { icon: <Pencil className="text-teal-500"/>, title: "In-App Support", desc: "Contact licensed experts immediately for professional support.", bg: "bg-teal-50" },
    { icon: <Video className="text-pink-500"/>, title: "Content Filters", desc: "Select and eliminate content automatically.", bg: "bg-pink-50" },
  ];

  return (
    <section id="core-features" className="py-24 px-6 max-w-7xl mx-auto bg-slate-50/50 rounded-[3rem]">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 leading-tight">
          Core Features
        </h2>
        <p className="text-slate-600 mt-4 max-w-xl mx-auto">
          For a more mindful and connected digital experience.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left List */}
        <div className="flex-1 flex flex-col gap-8 w-full">
          {leftFeatures.map((feat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-4"
            >
              <div className={`w-14 h-14 shrink-0 rounded-2xl ${feat.bg} flex items-center justify-center shadow-sm`}>
                {feat.icon}
              </div>
              <div>
                <h4 className="font-bold font-outfit text-xl text-slate-900 mb-1">{feat.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center Mockup */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full max-w-[320px] shrink-0"
        >
          <div className="w-full h-[650px] bg-slate-900 rounded-[3rem] border-4 border-slate-800 p-2 shadow-2xl relative">
             <div className="w-full h-full bg-[#f8fafc] rounded-[2.25rem] overflow-hidden p-6 relative">
                {/* Fake App Content */}
                <div className="h-10 w-full mb-6 flex justify-between items-center">
                   <div className="w-10 h-10 rounded-full bg-slate-200"></div>
                   <div className="text-lg font-bold font-outfit">Community</div>
                   <div className="w-10 h-10 rounded-full bg-slate-200"></div>
                </div>
                
                <div className="flex flex-col gap-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-full bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4">
                       <div className="w-12 h-12 rounded-xl bg-slate-100 shrink-0"></div>
                       <div className="flex-1">
                          <div className="h-3 w-3/4 bg-slate-200 mb-2 rounded"></div>
                          <div className="h-2 w-1/2 bg-slate-100 rounded"></div>
                       </div>
                    </div>
                  ))}
                </div>
                
                {/* Fixed Bottom Bar */}
                <div className="absolute bottom-6 left-6 right-6 h-16 bg-slate-900 text-white rounded-full flex items-center justify-around px-2 shadow-xl">
                   <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                     <div className="w-5 h-5 bg-teal-500 rounded-full"></div>
                   </div>
                   <div className="w-10 h-10 rounded-full bg-slate-800"></div>
                   <div className="w-10 h-10 rounded-full bg-slate-800"></div>
                </div>
             </div>
          </div>
        </motion.div>

        {/* Right List */}
        <div className="flex-1 flex flex-col gap-8 w-full">
          {rightFeatures.map((feat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-4"
            >
              <div className={`w-14 h-14 shrink-0 rounded-2xl ${feat.bg} flex items-center justify-center shadow-sm`}>
                {feat.icon}
              </div>
              <div>
                <h4 className="font-bold font-outfit text-xl text-slate-900 mb-1">{feat.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
