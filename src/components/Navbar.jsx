import React from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed w-full z-50 bg-[#fffafb]/80 backdrop-blur-md border-b border-pink-100/50"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="relative w-8 h-8 flex items-center justify-center">
             <div className="absolute w-8 h-8 bg-gradient-to-tr from-rose-400 to-indigo-500 rounded-full opacity-80 blur-[2px]" />
             <div className="absolute w-6 h-6 bg-white rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-gradient-to-r from-rose-400 to-indigo-400 rounded-full" />
             </div>
          </div>
          <span className="font-outfit font-bold text-xl tracking-tight text-slate-900">
            mind<span className="text-rose-500">space</span>
          </span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {["Home", "Features", "Community"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-600 hover:text-rose-500 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-md shadow-slate-200">
          Join as Expert
        </button>
      </div>
    </motion.nav>
  );
}
