"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot } from 'lucide-react';

export default function CoachChat() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'coach', text: "Protocol active. I'm your AI Coach. Experiencing any joint pain or digestion issues during this surplus, or do you need a form check?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: input }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        sender: 'coach', 
        text: "Based on your current macro cycle and the provided query, I recommend slightly adjusting your rest times between sets to 3 minutes to maximize CNS recovery. Stick to the 300kcal surplus." 
      }]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[600px] border border-[#2a3422] rounded-3xl bg-[#0d110a] overflow-hidden relative">
      <div className="p-4 border-b border-[#2a3422] bg-[#11160d] flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[color:var(--color-brand)]/20 flex items-center justify-center border border-[color:var(--color-brand)]">
          <Bot className="w-5 h-5 text-[color:var(--color-brand)]" />
        </div>
        <div>
          <div className="font-bold text-white">Neural Coach</div>
          <div className="text-xs text-[#4ade80] flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#4ade80] inline-block mb-[1px]"></span> Online</div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <AnimatePresence>
          {messages.map((m) => (
            <motion.div 
              key={m.id} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className={`text-xs text-[color:var(--color-text-muted)] mb-1 uppercase tracking-wider`}>
                {m.sender === 'user' ? 'GUEST' : 'COACH'}
              </div>
              <div className={`py-3 px-5 rounded-2xl max-w-[85%] md:max-w-[70%] ${
                m.sender === 'user' 
                  ? 'bg-[color:var(--color-brand)] text-black rounded-tr-sm font-medium' 
                  : 'bg-[#1f2918] text-white rounded-tl-sm border border-[#2a3422]'
              }`}>
                {m.text}
              </div>
            </motion.div>
          ))}
          {isTyping && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-start">
               <div className="py-4 px-5 rounded-2xl bg-[#1f2918] text-[color:var(--color-text-muted)] rounded-tl-sm border border-[#2a3422] flex gap-1 items-center">
                 <div className="w-1.5 h-1.5 bg-[color:var(--color-brand)] rounded-full animate-bounce"></div>
                 <div className="w-1.5 h-1.5 bg-[color:var(--color-brand)] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                 <div className="w-1.5 h-1.5 bg-[color:var(--color-brand)] rounded-full animate-bounce [animation-delay:0.4s]"></div>
               </div>
             </motion.div>
          )}
        </AnimatePresence>
        <div ref={endRef} />
      </div>

      <div className="p-4 bg-[#11160d] border-t border-[#2a3422]">
        <form onSubmit={handleSend} className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about form, nutrition, or adjustments..." 
            className="w-full bg-[#0d110a] border border-[#2a3422] rounded-full pl-6 pr-14 py-4 focus:outline-none focus:border-[color:var(--color-brand)] text-white placeholder-[color:var(--color-text-muted)]"
          />
          <button 
            type="submit" 
            disabled={!input.trim()}
            className="absolute right-2 top-2 bottom-2 w-10 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center text-black disabled:opacity-50 hover:bg-[color:var(--color-brand-hover)] transition-colors"
          >
            <Send className="w-4 h-4 ml-[-2px]" />
          </button>
        </form>
      </div>
    </div>
  );
}
