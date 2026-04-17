import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, ShieldCheck, Check } from 'lucide-react';

export default function DigitalCalm() {
  const [quietMode, setQuietMode] = useState(true);
  const [contentFilter, setContentFilter] = useState(true);

  return (
    <section id="digital-calm" className="py-24 px-6 max-w-7xl mx-auto text-center">
      <div className="mb-12">
        <span className="text-rose-500 text-sm font-semibold tracking-wider uppercase mb-3 block">DIGITAL CALM ENVIRONMENT</span>
        <h2 className="text-4xl md:text-5xl font-outfit font-bold text-slate-900 leading-tight mb-4">
          Experience Digital Calm
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Tailor your space to reduce anxiety, overstimulation and burnout. You control the interactions and content you see.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
        {/* Toggle 1 */}
        <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-full shadow-sm border border-slate-100 cursor-pointer" onClick={() => setQuietMode(!quietMode)}>
          <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
             <Moon className={`w-5 h-5 ${quietMode ? 'text-indigo-600' : 'text-slate-400'}`} />
          </div>
          <span className="font-semibold text-slate-700">Quiet mode</span>
          <div className={`w-12 h-6 rounded-full flex items-center p-1 transition-colors ${quietMode ? 'bg-indigo-500' : 'bg-slate-200'}`}>
             <div className={`w-4 h-4 rounded-full bg-white transition-transform ${quietMode ? 'translate-x-6' : 'translate-x-0'}`} />
          </div>
        </div>

        {/* Toggle 2 */}
        <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-full shadow-sm border border-slate-100 cursor-pointer" onClick={() => setContentFilter(!contentFilter)}>
          <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center">
             <ShieldCheck className={`w-5 h-5 ${contentFilter ? 'text-teal-600' : 'text-slate-400'}`} />
          </div>
          <span className="font-semibold text-slate-700">Content filtering</span>
          <div className={`w-12 h-6 rounded-full flex items-center p-1 transition-colors ${contentFilter ? 'bg-teal-500' : 'bg-slate-200'}`}>
             <div className={`w-4 h-4 rounded-full bg-white transition-transform ${contentFilter ? 'translate-x-6' : 'translate-x-0'}`} />
          </div>
        </div>
      </div>

      {/* Visual State Block */}
      <div className="relative w-full max-w-xl mx-auto h-[350px] bg-gradient-to-b from-slate-50 to-white rounded-[3rem] border border-slate-100 shadow-xl overflow-hidden flex flex-col items-center justify-center">
         <div className="absolute inset-x-0 top-0 h-40 bg-indigo-100/50 blur-[50px] rounded-full"></div>
         {(quietMode || contentFilter) ? (
           <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="z-10 bg-white/80 backdrop-blur border border-white p-8 rounded-3xl shadow-sm text-center"
           >
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                 <Check className="w-8 h-8 text-green-500" strokeWidth={3} />
              </div>
              <h4 className="text-xl font-bold font-outfit text-slate-900 mb-2">
                {quietMode ? "Quiet mode is active" : "Filtering is active"}
              </h4>
              <p className="text-sm text-slate-500 max-w-xs">
                {quietMode ? "Notifications are paused. You will not receive pop-ups or alerts." : "Trigger words and sensitive topics are hidden from your feed."}
              </p>
           </motion.div>
         ) : (
           <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="z-10 p-8 text-center"
           >
              <h4 className="text-xl font-bold font-outfit text-slate-400 mb-2">Standard mode</h4>
              <p className="text-sm text-slate-400 max-w-xs">Turn on digital calm features above to filter your experience.</p>
           </motion.div>
         )}
      </div>

    </section>
  );
}
