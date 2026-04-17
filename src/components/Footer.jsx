import React from 'react';
import { Mail, ArrowRight, Globe, MessageCircle, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-teal-950 text-slate-300 py-20 px-6 font-outfit">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-8 mb-16 border-b border-teal-800/50 pb-16">
        
        {/* Left Side: Newsletter */}
        <div className="max-w-md">
           <span className="text-teal-400 font-bold tracking-wider text-xs uppercase mb-3 block">SUBSCRIBE TO OUR NEWSLETTER</span>
           <h3 className="text-3xl font-bold text-white mb-6">
             Calm design, delivered to your inbox.
           </h3>
           <div className="flex bg-teal-900 border border-teal-800 rounded-full p-1 max-w-sm hover:border-teal-700 transition-colors focus-within:border-teal-400 focus-within:ring-2 ring-teal-900/50">
             <div className="pl-4 pr-2 flex items-center justify-center text-teal-500">
               <Mail className="w-5 h-5" />
             </div>
             <input 
               type="email" 
               placeholder="Enter your email" 
               className="bg-transparent flex-1 text-white placeholder:text-teal-600 outline-none px-2 text-sm font-inter"
             />
             <button className="bg-rose-500 hover:bg-rose-600 text-white p-3 rounded-full transition-colors flex items-center justify-center">
               <ArrowRight className="w-5 h-5" />
             </button>
           </div>
        </div>

        {/* Right Side: Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
           <div>
             <h4 className="text-white font-bold mb-4 font-outfit uppercase text-sm tracking-wider">Company</h4>
             <ul className="space-y-3 text-sm font-inter text-teal-500 font-medium">
               <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
             </ul>
           </div>
           <div>
             <h4 className="text-white font-bold mb-4 font-outfit uppercase text-sm tracking-wider">Support</h4>
             <ul className="space-y-3 text-sm font-inter text-teal-500 font-medium">
               <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Safety Center</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Community Guidelines</a></li>
             </ul>
           </div>
           <div>
             <h4 className="text-white font-bold mb-4 font-outfit uppercase text-sm tracking-wider">Legal</h4>
             <ul className="space-y-3 text-sm font-inter text-teal-500 font-medium">
               <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
             </ul>
           </div>
        </div>
      </div>

      {/* Bottom Footer block */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-rose-500 to-indigo-500" />
          <span className="font-outfit font-bold text-xl text-white">
            mind<span className="text-rose-500">space</span>
          </span>
        </div>
        
        <div className="text-sm font-inter text-teal-600">
          © {new Date().getFullYear()} MindSpace Inc. All rights reserved.
        </div>

        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-teal-900 border border-teal-800 flex items-center justify-center hover:bg-teal-800 transition-colors text-white">
            <Globe className="w-4 h-4" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-teal-900 border border-teal-800 flex items-center justify-center hover:bg-teal-800 transition-colors text-white">
            <MessageCircle className="w-4 h-4" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-teal-900 border border-teal-800 flex items-center justify-center hover:bg-teal-800 transition-colors text-white">
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
