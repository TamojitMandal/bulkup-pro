"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <>
      <motion.nav 
        className="fixed w-full top-0 z-50 bg-black/50 backdrop-blur-md border-b border-[color:var(--color-border)]"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0">
              <Link href="/" className="font-black text-white tracking-widest text-xl">
                BULK<span className="text-[color:var(--color-brand)]">UP</span> PRO
              </Link>
            </div>
            <div className="hidden md:flex gap-8">
              <Link href="#features" className="text-sm font-semibold text-white/70 hover:text-white transition-colors">Features</Link>
              <Link href="#protocol" className="text-sm font-semibold text-white/70 hover:text-white transition-colors">Protocol</Link>
              <Link href="#pricing" className="text-sm font-semibold text-white/70 hover:text-white transition-colors">Pricing</Link>
            </div>
            <div>
              {!isAuthenticated ? (
                <button 
                  onClick={() => setShowAuthModal(true)}
                  className="bg-[color:var(--color-brand)] text-black text-sm font-bold px-6 py-2.5 rounded-full hover:bg-[color:var(--color-brand-hover)] transition-colors cursor-pointer"
                >
                  Login
                </button>
              ) : (
                <div className="flex items-center gap-4">
                  <Link href="/dashboard/ai-diet-planner" className="hidden md:block text-sm font-bold text-white hover:text-[color:var(--color-brand)] transition-colors mr-2">
                    Dashboard
                  </Link>
                  <button 
                    onClick={() => setIsAuthenticated(false)}
                    className="w-10 h-10 rounded-full border-2 border-[color:var(--color-brand)] bg-[#11160d] flex items-center justify-center cursor-pointer overflow-hidden group relative"
                  >
                    <div className="text-[color:var(--color-brand)] font-bold text-xs group-hover:opacity-0 transition-opacity">GU</div>
                    <div className="absolute inset-0 bg-red-500 text-white font-bold text-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      OUT
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.nav>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={() => setIsAuthenticated(true)}
      />
    </>
  );
}
