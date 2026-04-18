"use client";

import { motion } from "framer-motion";
import { kineticProtocol } from "@/data/cmsData";

export default function ProtocolSteps() {
  return (
    <section className="py-24 bg-[color:var(--color-dark-bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">The Kinetic Protocol</h2>
          <p className="text-[color:var(--color-text-muted)]">Three phase engineering your ultimate physique.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[25%] left-[15%] w-[70%] h-px bg-gradient-to-r from-transparent via-[color:var(--color-brand)] to-transparent opacity-20"></div>

          {kineticProtocol.map((protocol, index) => (
            <motion.div 
              key={index}
              className="relative p-8 rounded-3xl bg-[color:var(--color-dark-card)] border border-[color:var(--color-border)] hover:border-[color:var(--color-brand)]/50 transition-colors group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="text-6xl font-black text-[color:var(--color-brand)] opacity-20 mb-6 group-hover:opacity-40 transition-opacity">
                {protocol.step}
              </div>
              <h3 className="text-2xl font-bold mb-4">{protocol.title}</h3>
              <p className="text-[color:var(--color-text-muted)] leading-relaxed">{protocol.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
