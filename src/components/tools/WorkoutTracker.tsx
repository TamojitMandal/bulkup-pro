"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Trophy } from 'lucide-react';

export default function WorkoutTracker() {
  const [exercises, setExercises] = useState([
    { id: 1, name: "Barbell Bench Press", sets: 4, reps: "8-10", completedSets: 0 },
    { id: 2, name: "Incline Dumbbell Press", sets: 3, reps: "10-12", completedSets: 0 },
    { id: 3, name: "Cable Flyes", sets: 3, reps: "12-15", completedSets: 0 },
    { id: 4, name: "Overhead Tricep Extension", sets: 3, reps: "12-15", completedSets: 0 },
  ]);

  const toggleSet = (exerciseId: number, maxSets: number) => {
    setExercises(prev => prev.map(ex => {
      if (ex.id === exerciseId) {
        return { ...ex, completedSets: ex.completedSets >= maxSets ? 0 : ex.completedSets + 1 };
      }
      return ex;
    }));
  };

  const isAllComplete = exercises.every(ex => ex.completedSets === ex.sets);

  return (
    <div className="max-w-2xl">
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="text-[color:var(--color-text-muted)] font-bold text-sm uppercase tracking-wider mb-1">Today's Protocol</div>
          <h2 className="text-3xl font-black text-white">Heavy Push Day</h2>
        </div>
        <div className="text-right">
          <div className="text-xs text-[color:var(--color-text-muted)] mb-1">Completion</div>
          <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[color:var(--color-brand)] to-white">
            {Math.round((exercises.reduce((acc, curr) => acc + curr.completedSets, 0) / exercises.reduce((acc, curr) => acc + curr.sets, 0)) * 100)}%
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {exercises.map((ex, i) => (
          <motion.div 
            key={ex.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`border rounded-2xl p-5 transition-all ${ex.completedSets === ex.sets ? 'border-[color:var(--color-brand)]/50 bg-[#1f2918]/30' : 'border-[#2a3422] bg-[#0d110a]'}`}
          >
            <div className="flex justify-between items-center mb-4">
              <div className="font-bold text-lg">{ex.name}</div>
              <div className="text-sm text-[color:var(--color-text-muted)]">{ex.sets} Sets x {ex.reps} Reps</div>
            </div>
            
            <div className="flex gap-2 relative z-10">
              {Array.from({ length: ex.sets }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => toggleSet(ex.id, ex.sets)}
                  className={`flex-1 h-12 flex items-center justify-center rounded-xl font-bold text-sm transition-all ${
                    idx < ex.completedSets 
                      ? 'bg-[color:var(--color-brand)] text-black shadow-[0_0_15px_rgba(212,255,0,0.3)]' 
                      : 'bg-[#11160d] border border-[#2a3422] text-[color:var(--color-text-muted)] hover:border-[color:var(--color-brand)]/50'
                  }`}
                >
                  {idx < ex.completedSets ? <Check className="w-5 h-5" /> : `Set ${idx + 1}`}
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {isAllComplete && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-8 bg-gradient-to-r from-[color:var(--color-brand)] to-[#a3c200] text-black rounded-2xl p-6 flex items-center justify-center gap-4 shadow-[0_0_30px_rgba(212,255,0,0.4)]"
        >
          <Trophy className="w-8 h-8" />
          <div>
            <div className="font-black text-xl">Protocol Executed</div>
            <div className="text-sm font-semibold opacity-80">Excellent work today. Adaptations triggered.</div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
