"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CheckCircle2 } from 'lucide-react';

export default function AiDietPlanner() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    
    // Mock API delay
    setTimeout(() => {
      setIsGenerating(false);
      setResult({
        calories: "3,200",
        protein: "200g",
        carbs: "400g",
        fat: "80g",
        meals: [
          { name: "Breakfast", food: "4 Whole Eggs, 100g Oats, 1 Banana", cals: "650" },
          { name: "Lunch", food: "200g Chicken Breast, 150g Rice, Olive Oil", cals: "800" },
          { name: "Pre-Workout", food: "Whey Protein, 2 Rice Cakes", cals: "350" },
          { name: "Dinner", food: "200g Lean Beef, 200g Sweet Potato", cals: "900" },
          { name: "Late Snack", food: "Greek Yogurt, Handful of Almonds", cals: "500" }
        ]
      });
    }, 2000);
  };

  return (
    <div className="w-full">
      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[color:var(--color-text-muted)] mb-2">Current Weight (kg)</label>
              <input required type="number" defaultValue="70" className="w-full bg-[#0d110a] border border-[#2a3422] rounded-xl px-4 py-3 focus:outline-none focus:border-[color:var(--color-brand)] text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[color:var(--color-text-muted)] mb-2">Target Weight (kg)</label>
              <input required type="number" defaultValue="80" className="w-full bg-[#0d110a] border border-[#2a3422] rounded-xl px-4 py-3 focus:outline-none focus:border-[color:var(--color-brand)] text-white" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[color:var(--color-text-muted)] mb-2">Dietary Preference</label>
            <select className="w-full bg-[#0d110a] border border-[#2a3422] rounded-xl px-4 py-3 focus:outline-none focus:border-[color:var(--color-brand)] text-white appearance-none">
              <option>No Restrictions</option>
              <option>Vegan</option>
              <option>Vegetarian</option>
              <option>Pescatarian</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={isGenerating}
            className="w-full bg-[color:var(--color-brand)] text-black font-bold py-4 rounded-xl hover:bg-[color:var(--color-brand-hover)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-5 h-5 border-2 border-black border-t-transparent rounded-full" />
            ) : <Brain className="w-5 h-5" />}
            {isGenerating ? 'Synthesizing Protocol...' : 'Generate Diet Plan'}
          </button>
        </form>
      ) : (
        <AnimatePresence>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 text-[color:var(--color-brand)] mb-6">
              <CheckCircle2 className="w-8 h-8" />
              <h2 className="text-2xl font-bold text-white">Your Protocol is Ready</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Daily Calories", value: result.calories },
                { label: "Protein", value: result.protein },
                { label: "Carbs", value: result.carbs },
                { label: "Fats", value: result.fat },
              ].map((m, i) => (
                <div key={i} className="bg-[#0d110a] border border-[#2a3422] p-4 rounded-2xl text-center">
                  <div className="text-[color:var(--color-text-muted)] text-xs font-bold uppercase mb-1">{m.label}</div>
                  <div className="text-xl font-black text-[color:var(--color-brand)]">{m.value}</div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-lg mb-4">Daily Meal Frequency</h3>
              {result.meals.map((meal: any, idx: number) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx} 
                  className="bg-[#0d110a] border border-[#2a3422] p-4 rounded-xl flex justify-between items-center"
                >
                  <div>
                    <div className="font-bold text-[color:var(--color-brand)] text-sm">{meal.name}</div>
                    <div className="text-gray-300">{meal.food}</div>
                  </div>
                  <div className="font-mono font-bold">{meal.cals} kcal</div>
                </motion.div>
              ))}
            </div>
            
            <button onClick={() => setResult(null)} className="text-[color:var(--color-text-muted)] text-sm underline hover:text-white mt-8 block">Start Over</button>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
