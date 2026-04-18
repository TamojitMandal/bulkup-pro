"use client";

import { motion } from "framer-motion";
import { features } from "@/data/cmsData";
import { Brain, LineChart, Camera, Calculator, MessageCircle, Calendar } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const iconMap: Record<string, React.ReactNode> = {
  Brain: <Brain className="w-8 h-8 text-[color:var(--color-brand)]" />,
  LineChart: <LineChart className="w-8 h-8 text-[color:var(--color-brand)]" />,
  Camera: <Camera className="w-8 h-8 text-[color:var(--color-brand)]" />,
  Calculator: <Calculator className="w-8 h-8 text-[color:var(--color-brand)]" />,
  MessageCircle: <MessageCircle className="w-8 h-8 text-[color:var(--color-brand)]" />,
  Calendar: <Calendar className="w-8 h-8 text-[color:var(--color-brand)]" />
};

export default function FeaturesGrid() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-24 bg-[color:var(--color-dark-bg)] border-t border-[color:var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Everything You Need to Bulk Smarter</h2>
          <p className="text-[color:var(--color-text-muted)]">A comprehensive suite designed to force adaptation.</p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature: any, index: number) => (
            <Link href={`/dashboard/${feature.slug}`} key={index}>
              <motion.div 
                variants={item}
                className="p-8 pb-10 rounded-3xl bg-[color:var(--color-dark-card)] border border-[color:var(--color-border)] hover:bg-[color:var(--color-dark-card-hover)] hover:border-[color:var(--color-brand)] transition-all cursor-pointer h-full group flex flex-col"
              >
                <div className="relative w-full h-48 mb-6 rounded-2xl overflow-hidden border border-[#2d3b23] group-hover:border-[color:var(--color-brand)]/50 transition-colors">
                  <Image src={`/features/${feature.slug}.png`} alt={feature.title} fill className="object-cover opacity-70 group-hover:opacity-100 transition-all group-hover:scale-110 duration-700 ease-out" />
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/10 z-10 shadow-lg">
                    {iconMap[feature.icon]}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161c11] via-transparent to-transparent opacity-80 z-0 flex"></div>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-[color:var(--color-text-muted)] leading-relaxed">{feature.description}</p>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
