"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
      onClose();
    }, 1000); // 1s simulation
  };

  const GoogleIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
          />
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0d110a] border border-[#2a3422] w-full max-w-md rounded-3xl overflow-hidden pointer-events-auto relative shadow-[0_0_40px_rgba(212,255,0,0.05)]"
            >
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-[color:var(--color-text-muted)] hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8">
                <div className="flex gap-6 border-b border-[#2a3422] mb-8">
                  <button 
                    onClick={() => setActiveTab('login')}
                    className={`pb-4 font-bold text-sm transition-colors relative ${activeTab === 'login' ? 'text-white' : 'text-[color:var(--color-text-muted)] hover:text-white'}`}
                  >
                    Login
                    {activeTab === 'login' && (
                      <motion.div layoutId="tab" className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[color:var(--color-brand)]" />
                    )}
                  </button>
                  <button 
                    onClick={() => setActiveTab('signup')}
                    className={`pb-4 font-bold text-sm transition-colors relative ${activeTab === 'signup' ? 'text-white' : 'text-[color:var(--color-text-muted)] hover:text-white'}`}
                  >
                    Sign Up
                    {activeTab === 'signup' && (
                      <motion.div layoutId="tab" className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[color:var(--color-brand)]" />
                    )}
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Google OAuth Mock Button */}
                  <button 
                    onClick={handleSubmit} 
                    className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-black font-semibold py-3.5 rounded-xl transition-colors border border-gray-200"
                  >
                    <GoogleIcon />
                    Continue with Google
                  </button>

                  <div className="relative flex items-center py-2">
                    <div className="flex-grow border-t border-[#2a3422]"></div>
                    <span className="flex-shrink-0 mx-4 text-[color:var(--color-text-muted)] text-xs font-semibold uppercase tracking-widest">Or</span>
                    <div className="flex-grow border-t border-[#2a3422]"></div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {activeTab === 'signup' && (
                      <div>
                        <input required type="text" placeholder="Full Name" className="w-full bg-[#11160d] border border-[#2a3422] rounded-xl px-4 py-3 focus:outline-none focus:border-[color:var(--color-brand)] text-white" />
                      </div>
                    )}
                    <div>
                      <input required type="email" placeholder="Email Address" className="w-full bg-[#11160d] border border-[#2a3422] rounded-xl px-4 py-3 focus:outline-none focus:border-[color:var(--color-brand)] text-white" />
                    </div>
                    <div>
                      <input required type="password" placeholder="Password" className="w-full bg-[#11160d] border border-[#2a3422] rounded-xl px-4 py-3 focus:outline-none focus:border-[color:var(--color-brand)] text-white" />
                    </div>
                    
                    <button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full bg-[color:var(--color-brand)] text-black font-bold py-3.5 rounded-xl hover:bg-[color:var(--color-brand-hover)] transition-all mt-4"
                    >
                      {isLoading ? "Authenticating..." : activeTab === 'login' ? 'Login' : 'Create Account'}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
