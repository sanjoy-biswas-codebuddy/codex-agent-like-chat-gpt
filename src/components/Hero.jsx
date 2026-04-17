import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-semibold w-max mb-2">
            New
          </div>
          <h1 className="text-5xl md:text-7xl font-outfit font-bold leading-tight text-slate-900">
            A space built for <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-rose-600">
              every
            </span> mind.
          </h1>
          <p className="text-lg text-slate-600 max-w-md leading-relaxed mt-2 mb-4">
            Towards a digital environment designed for highly sensitive people and introverts to build connection without the overwhelming noise of traditional social media.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <button className="bg-slate-900 text-white px-8 py-3.5 rounded-full font-medium hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-slate-200">
              Download App
            </button>
            <button className="bg-white border text-slate-800 border-slate-200 px-8 py-3.5 rounded-full font-medium flex items-center gap-2 hover:bg-slate-50 transition-all hover:scale-105 active:scale-95 shadow-sm">
              <Play className="w-4 h-4 text-rose-500" fill="currentColor" />
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 flex items-center gap-10">
            {[
              { label: 'Users active', value: '400k+' },
              { label: 'Professionals', value: '340+' },
              { label: 'Features', value: '30+' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="flex flex-col"
              >
                <span className="text-2xl font-bold font-outfit text-slate-900">{stat.value}</span>
                <span className="text-sm text-slate-500">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Content - Phone Mockup */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Abstract background blob */}
          <div className="absolute inset-0 bg-teal-800 rounded-[50px] rotate-3 scale-95 origin-center opacity-90 shadow-2xl"></div>
          <div className="absolute -inset-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-500/20 via-transparent to-transparent blur-3xl rounded-full"></div>
          
          {/* Phone container */}
          <div className="relative w-[320px] h-[650px] mx-auto bg-slate-900 rounded-[3rem] p-3 shadow-2xl z-10 border-4 border-slate-800/50">
            <div className="w-full h-full bg-white rounded-[2.25rem] overflow-hidden relative border border-slate-200">
              {/* Top Notch */}
              <div className="absolute top-0 inset-x-0 h-6 bg-slate-900 rounded-b-xl w-32 mx-auto z-20"></div>
              
              {/* Simulated UI */}
              <div className="h-full w-full bg-[#f8fafc] p-4 pt-10 flex flex-col gap-4">
                <div className="h-48 w-full bg-rose-100 rounded-2xl animate-pulse"></div>
                <div className="flex gap-3">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex-shrink-0 animate-pulse"></div>
                  <div className="flex-1 flex flex-col gap-2 justify-center">
                    <div className="h-3 w-2/3 bg-slate-200 rounded-full"></div>
                    <div className="h-2 w-1/2 bg-slate-200 rounded-full"></div>
                  </div>
                </div>
                <div className="h-24 w-full bg-blue-50 rounded-2xl mt-4 animate-pulse"></div>
                <div className="h-24 w-full bg-amber-50 rounded-2xl animate-pulse"></div>
              </div>

            </div>
          </div>
          
          {/* Floating UI Elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -left-12 bottom-32 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 z-20 border border-slate-100"
          >
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-200 to-indigo-200 border-2 border-white"></div>
              ))}
            </div>
            <div>
              <div className="text-sm font-bold text-slate-800">1.2k+</div>
              <div className="text-xs text-slate-500">Joined today</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Logos Strip */}
      <div className="flex justify-center items-center gap-8 md:gap-16 mt-24 opacity-40 grayscale">
        {["Forbes", "TechCrunch", "Wired", "FastCompany", "Bloomberg"].map(brand => (
          <span key={brand} className="text-xl font-bold font-outfit uppercase tracking-wider">{brand}</span>
        ))}
      </div>
    </section>
  );
}
