import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone } from 'lucide-react';

export default function BottomCTA() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="bg-teal-900 rounded-[3rem] overflow-hidden flex flex-col md:flex-row items-center gap-12 relative shadow-2xl">
        
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-800/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-950 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        {/* Content */}
        <div className="flex-1 p-12 md:p-16 relative z-10 text-white">
          <h2 className="text-4xl md:text-5xl font-outfit font-bold leading-tight mb-4">
            Social Media,<br/>Without the<br/>Overwhelm.
          </h2>
          <p className="text-teal-100 max-w-sm mb-10 leading-relaxed">
            The platform dedicated to intentional interaction without the distraction of algorithms. Download MindSpace today.
          </p>
          
          <div className="flex flex-wrap gap-4">
             <button className="bg-slate-900 border border-slate-800 text-white px-6 py-3 rounded-full flex items-center gap-3 hover:bg-slate-800 transition-colors">
               <Smartphone className="w-6 h-6"/>
               <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] text-slate-300">Download on the</span>
                  <span className="text-sm font-semibold">App Store</span>
               </div>
             </button>
             <button className="bg-slate-900 border border-slate-800 text-white px-6 py-3 rounded-full flex items-center gap-3 hover:bg-slate-800 transition-colors">
               <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] text-slate-300">GET IT ON</span>
                  <span className="text-sm font-semibold">Google Play</span>
               </div>
             </button>
          </div>
        </div>

        {/* Image Mockups */}
        <div className="flex-1 w-full flex justify-end items-end relative h-[450px]">
           {/* Mobile mockups overlapping */}
           <motion.div 
             initial={{ y: 50, opacity: 0 }}
             whileInView={{ y: 0, opacity: 1 }}
             viewport={{ once: true }}
             className="w-48 h-[400px] bg-white rounded-t-[2.5rem] absolute right-32 border-8 border-b-0 border-slate-900 shadow-2xl skew-y-3 z-10 p-2 overflow-hidden"
           >
              <div className="w-full h-10 bg-rose-100 rounded-full mb-3"></div>
              <div className="w-full h-32 bg-indigo-50 rounded-2xl mb-3"></div>
              <div className="w-full h-32 bg-teal-50 rounded-2xl"></div>
           </motion.div>
           
           <motion.div 
             initial={{ y: 100, opacity: 0 }}
             whileInView={{ y: 20, opacity: 1 }}
             viewport={{ once: true }}
             className="w-56 h-[450px] bg-slate-900 rounded-t-[2.5rem] absolute right-0 border-8 border-b-0 border-slate-800 shadow-xl p-2 overflow-hidden z-20"
           >
              <div className="w-full h-full bg-white rounded-t-[1.5rem] pt-6 px-3">
                 <div className="w-full h-8 flex justify-between gap-2 mb-4">
                    <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                 </div>
                 <div className="w-full h-24 bg-amber-50 rounded-2xl mb-4"></div>
                 <div className="w-full h-24 bg-pink-50 rounded-2xl mb-4"></div>
              </div>
           </motion.div>
        </div>
      </div>
    </section>
  );
}
