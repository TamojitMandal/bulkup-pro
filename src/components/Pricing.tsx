"use client";

import { motion } from "framer-motion";
import { pricing } from "@/data/cmsData";
import { Check } from "lucide-react";

export default function Pricing() {
  return (
    <section className="py-24 bg-[color:var(--color-dark-bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-[color:var(--color-text-muted)]">Precision engineering, accessible for everyone.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pricing.map((tier, index) => (
            <motion.div 
              key={index}
              className={`relative p-8 rounded-3xl border flex flex-col ${
                tier.highlight 
                  ? "bg-gradient-to-b from-[#1a2214] to-[color:var(--color-dark-card)] border-[color:var(--color-brand)] shadow-[0_0_30px_rgba(212,255,0,0.1)]" 
                  : "bg-[color:var(--color-dark-card)] border-[color:var(--color-border)]"
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              {tier.highlight && tier.badge && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-[color:var(--color-brand)] text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                  {tier.badge}
                </div>
              )}
              
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#a1a1aa] mb-2">{tier.name}</h3>
              <p className="text-sm text-[color:var(--color-text-muted)] mb-6">{tier.description}</p>
              
              <div className="mb-8 flex items-baseline">
                <span className="text-5xl font-bold">{tier.price}</span>
                <span className="text-[color:var(--color-text-muted)] ml-1">{tier.period}</span>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {tier.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#1f2918] flex items-center justify-center">
                      <Check className="w-3 h-3 text-[color:var(--color-brand)]" />
                    </div>
                    <span className="text-sm text-gray-200">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-4 rounded-full font-bold transition-all ${
                  tier.highlight 
                    ? "bg-[color:var(--color-brand)] text-black hover:bg-[color:var(--color-brand-hover)] shadow-lg hover:shadow-xl" 
                    : "bg-transparent border border-[color:var(--color-border)] text-white hover:bg-[#1f2918]"
                }`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
