"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function MacroCalculator() {
  const [stats, setStats] = useState({ weight: 75, bodyfat: 15, activity: 1.55 });
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    // Simple mock logic for TDEE and macros
    const lbm = stats.weight * (1 - stats.bodyfat / 100);
    const bmr = 370 + (21.6 * lbm);
    const tdee = bmr * stats.activity;
    
    // Bulking surplus
    const targetCalories = tdee + 400;
    
    const protein = stats.weight * 2.2;
    const fat = (targetCalories * 0.25) / 9;
    const carbs = (targetCalories - (protein * 4) - (fat * 9)) / 4;

    setResult({
      calories: Math.round(targetCalories),
      protein: Math.round(protein),
      fat: Math.round(fat),
      carbs: Math.round(carbs)
    });
  };

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-[color:var(--color-text-muted)] mb-2">Current Weight (kg): {stats.weight}</label>
          <input 
            type="range" min="40" max="150" value={stats.weight} 
            onChange={(e) => setStats({...stats, weight: Number(e.target.value)})}
            className="w-full accent-[color:var(--color-brand)]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[color:var(--color-text-muted)] mb-2">Est. Body Fat (%): {stats.bodyfat}</label>
          <input 
            type="range" min="5" max="40" value={stats.bodyfat} 
            onChange={(e) => setStats({...stats, bodyfat: Number(e.target.value)})}
            className="w-full accent-[color:var(--color-brand)]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[color:var(--color-text-muted)] mb-2">Activity Level</label>
          <select 
            value={stats.activity}
            onChange={(e) => setStats({...stats, activity: Number(e.target.value)})}
            className="w-full bg-[#0d110a] border border-[#2a3422] rounded-xl px-4 py-3 focus:outline-none focus:border-[color:var(--color-brand)] text-white"
          >
            <option value="1.2">Sedentary (Little/No Exercise)</option>
            <option value="1.375">Lightly Active (1-3 days/week)</option>
            <option value="1.55">Moderately Active (3-5 days/week)</option>
            <option value="1.725">Very Active (6-7 days/week)</option>
          </select>
        </div>
        
        <button 
          onClick={calculate}
          className="w-full bg-[color:var(--color-brand)] text-black font-bold py-4 rounded-xl hover:bg-[color:var(--color-brand-hover)] transition-all"
        >
          Compute Macros
        </button>
      </div>

      {result && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#11160d] border border-[#2a3422] rounded-3xl p-8 flex flex-col items-center justify-center relative overflow-hidden"
        >
          <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-[color:var(--color-brand)] to-transparent opacity-50"></div>
          
          <div className="text-center mb-8">
            <div className="text-sm font-bold text-[color:var(--color-text-muted)] tracking-wider">TARGET INTAKE</div>
            <div className="text-5xl font-black text-white my-2">{result.calories} <span className="text-xl text-[color:var(--color-text-muted)] font-medium">kcal</span></div>
            <div className="text-xs text-[color:var(--color-brand)] bg-[color:var(--color-brand)]/10 px-3 py-1 rounded-full inline-block font-bold">+400 kcal Surplus</div>
          </div>

          <div className="w-full space-y-4">
            <div className="flex justify-between items-center bg-[#0d110a] p-3 rounded-xl border border-[#2a3422]">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div> <span className="font-semibold text-sm">Protein</span></div>
              <div className="font-bold">{result.protein}g</div>
            </div>
            <div className="flex justify-between items-center bg-[#0d110a] p-3 rounded-xl border border-[#2a3422]">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-yellow-500"></div> <span className="font-semibold text-sm">Carbs</span></div>
              <div className="font-bold">{result.carbs}g</div>
            </div>
            <div className="flex justify-between items-center bg-[#0d110a] p-3 rounded-xl border border-[#2a3422]">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div> <span className="font-semibold text-sm">Fats</span></div>
              <div className="font-bold">{result.fat}g</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
