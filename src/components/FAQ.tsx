"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { faqs } from "@/data/cmsData";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#11160d] border-t border-[color:var(--color-border)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Intelligence FAQ</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              className="border border-[color:var(--color-border)] rounded-2xl bg-[color:var(--color-dark-card)] overflow-hidden"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <button 
                className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-lg pr-8">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-[color:var(--color-brand)] flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[color:var(--color-text-muted)] flex-shrink-0" />
                )}
              </button>
              
              <motion.div 
                initial={false}
                animate={{ 
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                className="overflow-hidden bg-[#0d110a]"
              >
                <div className="px-6 py-5 text-[color:var(--color-text-muted)] leading-relaxed border-t border-[color:var(--color-border)]">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
