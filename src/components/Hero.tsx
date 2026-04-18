"use client";

import { motion } from "framer-motion";
import { heroData } from "@/data/cmsData";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[color:var(--color-brand)] via-transparent to-transparent blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        
        <motion.div 
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            className="inline-block border border-[color:var(--color-brand)] text-[color:var(--color-brand)] text-xs font-bold px-3 py-1 rounded-full mb-6 uppercase tracking-wider"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            AI-POWERED ENGINEERING
          </motion.div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sans font-bold leading-tight tracking-tight mb-6 text-balance">
            {heroData.headline.split(" AI-Powered ").map((part, i) => (
              <span key={i}>
                {part}
                {i === 0 && <span className="text-[color:var(--color-brand)]"> AI-Powered </span>}
              </span>
            ))}
          </h1>
          <p className="text-lg sm:text-xl text-[color:var(--color-text-muted)] mb-10 max-w-2xl mx-auto lg:mx-0 text-balance leading-relaxed">
            {heroData.subheadline}
          </p>
          <motion.button 
            className="bg-[color:var(--color-brand)] text-[color:var(--color-dark-bg)] font-bold py-4 px-8 rounded-full text-lg hover:bg-[color:var(--color-brand-hover)] transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(212,255,0,0.3)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {heroData.ctaText} →
          </motion.button>
        </motion.div>

        <motion.div 
          className="flex-1 w-full max-w-md lg:max-w-full relative"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {/* We use a highly stylized div frame to represent the hero graphic instead of a raw img, since we don't have the image file. */}
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-[color:var(--color-border)] bg-[color:var(--color-dark-card)] flex items-center justify-center p-8 bg-gradient-to-br from-[#1a2214] to-[#0d110a] shadow-2xl">
            <img 
              src="/hero.jpg" 
              alt="Athlete Physique" 
              className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" 
            />
            {/* Subtle gradient overlay to ensure the card fits perfectly within the dark theme */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d110a] via-transparent to-transparent opacity-80 pointer-events-none"></div>
            <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md rounded-2xl p-4 border border-[color:var(--color-border)]">
              <div className="flex justify-between items-center text-sm font-semibold mb-2">
                <span className="text-white">Current Mass</span>
                <span className="text-[color:var(--color-brand)]">+2.4kg</span>
              </div>
              <div className="w-full bg-[color:var(--color-dark-bg)] rounded-full h-2">
                <div className="bg-[color:var(--color-brand)] h-2 rounded-full w-[65%] shadow-[0_0_10px_rgba(212,255,0,0.5)]"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
