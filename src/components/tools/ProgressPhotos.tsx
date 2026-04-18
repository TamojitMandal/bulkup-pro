"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, RefreshCw } from 'lucide-react';

export default function ProgressPhotos() {
  const [uploaded, setUploaded] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {!uploaded ? (
        <div className="border-2 border-dashed border-[#2a3422] rounded-3xl p-12 text-center flex flex-col items-center justify-center bg-[#11160d] hover:border-[color:var(--color-brand)]/50 transition-colors cursor-pointer group" onClick={() => setUploaded(true)}>
          <div className="w-20 h-20 bg-[#1f2918] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Camera className="w-8 h-8 text-[color:var(--color-brand)]" />
          </div>
          <h3 className="text-xl font-bold mb-2">Upload Latest Physique Photo</h3>
          <p className="text-[color:var(--color-text-muted)] text-sm max-w-sm">Use standard frontal lighting. Our AI will align and compare it with your baseline.</p>
          <button className="mt-8 bg-white/5 hover:bg-white/10 text-white font-semibold py-3 px-6 rounded-xl border border-[#2a3422] transition-colors">Select from Device</button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-xl">Visual Adaptation Analysis</h3>
            <button onClick={() => setUploaded(false)} className="text-sm text-[color:var(--color-text-muted)] flex items-center gap-2 hover:text-white"><RefreshCw className="w-4 h-4"/> Reset</button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#0d110a] rounded-2xl overflow-hidden border border-[#2a3422] relative group">
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/10 z-10">DAY 01 (Baseline)</div>
              {/* Mock silhouette representing before */}
              <div className="aspect-[3/4] bg-gradient-to-br from-[#1a2214] to-black flex items-center justify-center relative">
                <svg viewBox="0 0 200 200" className="w-3/4 h-3/4 opacity-30" xmlns="http://www.w3.org/2000/svg">
                  <path fill="currentColor" d="M54.5,-63.9C69.3,-53.4,79.1,-35.1,81.4,-16.1C83.7,2.8,78.5,22.4,66.8,37.3C55.1,52.2,36.9,62.4,17.4,67.1C-2.1,71.8,-22.8,71,-39.8,61.9C-56.9,52.8,-70.3,35.4,-75.4,15.6C-80.5,-4.2,-77.3,-26.4,-65,-42.6C-52.7,-58.8,-31.3,-69.1,-11.7,-72.6C8,-76.1,27.5,-72.7,40.1,-63.9Z" transform="translate(100 100) scale(0.6)" />
                </svg>
              </div>
            </div>
            
            <div className="bg-[#0d110a] rounded-2xl overflow-hidden border border-[color:var(--color-brand)] relative group shadow-[0_0_20px_rgba(212,255,0,0.1)]">
              <div className="absolute top-4 left-4 bg-[color:var(--color-brand)] text-black px-3 py-1 rounded-full text-xs font-bold z-10">DAY 120 (Current)</div>
              {/* Mock silhouette representing after */}
              <div className="aspect-[3/4] bg-gradient-to-br from-[#2a3422] to-[#11160d] flex items-center justify-center relative">
                <svg viewBox="0 0 200 200" className="w-3/4 h-3/4 text-[color:var(--color-brand)] opacity-60" xmlns="http://www.w3.org/2000/svg">
                  <path fill="currentColor" d="M54.5,-63.9C69.3,-53.4,79.1,-35.1,81.4,-16.1C83.7,2.8,78.5,22.4,66.8,37.3C55.1,52.2,36.9,62.4,17.4,67.1C-2.1,71.8,-22.8,71,-39.8,61.9C-56.9,52.8,-70.3,35.4,-75.4,15.6C-80.5,-4.2,-77.3,-26.4,-65,-42.6C-52.7,-58.8,-31.3,-69.1,-11.7,-72.6C8,-76.1,27.5,-72.7,40.1,-63.9Z" transform="translate(100 100) scale(0.9)" />
                </svg>
              </div>
            </div>
          </div>
          
          <div className="bg-[#1f2918] p-6 rounded-2xl border border-[#2d3b23] flex flex-col sm:flex-row items-center gap-6 justify-between">
            <div>
              <div className="font-bold text-lg text-white mb-1">AI Body Composition Est.</div>
              <p className="text-[color:var(--color-text-muted)] text-sm">Visual analysis detects significant deltoid and latissimus hypertrophy.</p>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-2xl font-black text-white">+8.4kg</div>
                <div className="text-xs text-[color:var(--color-text-muted)] font-semibold">TOTAL MASS</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-[color:var(--color-brand)]">-1.2%</div>
                <div className="text-xs text-[color:var(--color-text-muted)] font-semibold">BODY FAT</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
