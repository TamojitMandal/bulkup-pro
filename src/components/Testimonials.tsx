"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/cmsData";

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#11160d] border-y border-[color:var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold italic mb-4">Proven Transformations</h2>
          <p className="text-[color:var(--color-text-muted)]">Real results from the Kinetic Protocol.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              className="p-8 rounded-3xl bg-[color:var(--color-dark-card)] relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Optional background glow for premium feel */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[color:var(--color-brand)]/5 rounded-full blur-2xl"></div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2a3422] to-[#161c11] border border-[color:var(--color-border)] flex items-center justify-center font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <span className="text-[10px] font-bold text-[#4ade80] bg-[#4ade80]/10 px-2 py-1 rounded-sm uppercase tracking-wider">{testimonial.tag}</span>
                </div>
              </div>
              <div className="mb-4">
                <span className="text-2xl font-black text-white">{testimonial.result}</span>
              </div>
              <p className="text-[color:var(--color-text-muted)] italic leading-relaxed text-sm">
                {testimonial.quote}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
