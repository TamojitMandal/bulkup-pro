"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function WeeklyCheckIns() {
  const [data, setData] = useState([65, 65.5, 66.2, 66.8, 67.5, 68.4]);
  const [newWeight, setNewWeight] = useState('');
  
  const handleLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWeight && !isNaN(Number(newWeight))) {
      setData([...data, Number(newWeight)]);
      setNewWeight('');
    }
  };

  const maxWeight = Math.max(...data) + 2;
  const minWeight = Math.min(...data) - 2;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8">
        
        <div className="md:col-span-2 bg-[#0d110a] border border-[#2a3422] rounded-3xl p-6 relative h-[400px] flex flex-col justify-end">
          <h3 className="absolute top-6 left-6 font-bold text-lg">Mass Gain Trajectory</h3>
          <div className="absolute top-6 right-6 text-[color:var(--color-brand)] font-black text-2xl">{data[data.length-1]} kg</div>
          
          <div className="flex items-end justify-between h-[250px] mt-16 w-full gap-2 relative">
            {/* simple chart background lines */}
            <div className="absolute top-0 w-full h-[1px] bg-white/5"></div>
            <div className="absolute top-1/2 w-full h-[1px] bg-white/5"></div>
            
            {data.map((weight, i) => {
              const heightPercent = ((weight - minWeight) / (maxWeight - minWeight)) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group z-10 w-full">
                  <motion.div 
                    initial={{ height: 0 }} 
                    animate={{ height: `${heightPercent}%` }} 
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="w-full max-w-[40px] bg-gradient-to-t from-[color:var(--color-brand)]/20 to-[color:var(--color-brand)] rounded-t-sm relative group-hover:from-[color:var(--color-brand)]/40 transition-colors"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-[#1f2918] px-2 py-1 rounded text-xs font-bold border border-[#2a3422] transition-opacity truncate">
                      {weight}kg
                    </div>
                  </motion.div>
                  <div className="text-[10px] text-[color:var(--color-text-muted)]">W{i+1}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-[#11160d] border border-[#2a3422] rounded-3xl p-6">
          <h3 className="font-bold text-lg mb-6">Log Weekly Metric</h3>
          
          <form onSubmit={handleLog} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[color:var(--color-text-muted)] mb-2">Morning Weight (kg)</label>
              <input 
                type="number" 
                step="0.1"
                value={newWeight}
                onChange={e => setNewWeight(e.target.value)}
                required
                placeholder="0.0"
                className="w-full bg-[#0d110a] border border-[#2a3422] rounded-xl px-4 py-3 focus:outline-none focus:border-[color:var(--color-brand)] text-white text-xl font-bold bg-transparent placeholder-white/20" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[color:var(--color-text-muted)] mb-2">Energy Levels</label>
              <div className="flex gap-2">
                {['Low', 'Mid', 'High'].map((lvl) => (
                  <button type="button" key={lvl} className="flex-1 py-2 bg-[#0d110a] border border-[#2a3422] rounded-lg text-sm hover:border-[color:var(--color-brand)] focus:border-[color:var(--color-brand)] focus:bg-[#1f2918] focus:text-[color:var(--color-brand)] transition-colors">
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[color:var(--color-brand)] text-black font-bold py-4 rounded-xl hover:bg-[color:var(--color-brand-hover)] transition-all"
            >
              Update Protocol
            </button>
          </form>
          
          <div className="mt-6 p-4 rounded-xl bg-[color:var(--color-brand)]/5 border border-[color:var(--color-brand)]/20 text-xs text-[color:var(--color-brand)]">
            <strong>System optimal:</strong> Current trajectory aligns with 0.4kg/week lean gain metric. Keep executing.
          </div>
        </div>
        
      </div>
    </div>
  );
}
