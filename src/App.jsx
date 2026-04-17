import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Community from './components/Community';
import DigitalCalm from './components/DigitalCalm';
import CoreFeatures from './components/CoreFeatures';
import Expert from './components/Expert';
import BottomCTA from './components/BottomCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fffafb] text-slate-800 font-inter font-light">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Community />
        <DigitalCalm />
        <CoreFeatures />
        <Expert />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}
