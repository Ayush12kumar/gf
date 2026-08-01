"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { siteConfig } from "../config/data";
import { Sparkles, Heart } from "lucide-react";

export default function MemoryJar() {
  const [currentMemory, setCurrentMemory] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openJar = () => {
    setIsOpen(true);
    const randomMemory = siteConfig.memoryJar[Math.floor(Math.random() * siteConfig.memoryJar.length)];
    setCurrentMemory(randomMemory);
  };

  const closeJar = () => {
    setIsOpen(false);
    setTimeout(() => setCurrentMemory(null), 500);
  };

  return (
    <section className="py-24 px-4 bg-cream relative">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl text-rose-900 mb-4">Our Memory Jar</h2>
          <p className="font-sans text-rose-700/80">Tap the jar to open our memories ✨</p>
        </motion.div>

        <div className="relative w-64 h-80 cursor-pointer group" onClick={isOpen ? closeJar : openJar}>
          {/* Jar Lid */}
          <motion.div
            animate={{ 
              y: isOpen ? -40 : 0, 
              rotate: isOpen ? -10 : 0,
              x: isOpen ? -10 : 0
            }}
            transition={{ duration: 0.5, type: "spring" }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-10 bg-rose-800/80 rounded-t-lg z-20 border-b-4 border-rose-900/50 backdrop-blur-md"
          />
          
          {/* Jar Body */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-48 h-64 bg-white/20 backdrop-blur-lg border-2 border-white/40 rounded-3xl shadow-xl overflow-hidden z-10 flex flex-col items-center justify-end pb-4">
            {/* Glowing effect inside jar */}
            <div className="absolute inset-0 bg-gradient-to-t from-rose-200/40 to-transparent" />
            
            {/* Hearts inside */}
            {!isOpen && (
              <div className="relative w-full h-32 flex flex-wrap justify-center content-end gap-2 p-4">
                {[...Array(12)].map((_, i) => (
                  <Heart key={i} className="text-rose-400/80" fill="currentColor" size={24} />
                ))}
              </div>
            )}
          </div>
          
          {/* Floating Sparkles around jar */}
          <div className="absolute -inset-10 pointer-events-none">
             {[...Array(5)].map((_, i) => (
               <motion.div
                 key={i}
                 className="absolute text-gold"
                 initial={{ opacity: 0 }}
                 animate={{ 
                   opacity: [0, 1, 0],
                   y: [0, -30],
                   x: Math.sin(i) * 20
                 }}
                 transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                 style={{ 
                   left: `${40 + Math.random() * 20}%`, 
                   bottom: `${20 + Math.random() * 40}%` 
                 }}
               >
                 <Sparkles size={16} />
               </motion.div>
             ))}
          </div>
        </div>

        <AnimatePresence>
          {isOpen && currentMemory && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="mt-8 p-6 bg-white rounded-xl shadow-lg border border-rose-100 max-w-sm text-center relative z-30"
            >
              <div className="absolute -top-3 -left-3 text-rose-300">
                <Heart fill="currentColor" size={24} />
              </div>
              <p className="font-handwriting text-2xl text-rose-800 leading-relaxed">
                "{currentMemory}"
              </p>
              <button 
                onClick={(e) => { e.stopPropagation(); openJar(); }}
                className="mt-6 px-4 py-2 bg-rose-50 text-rose-600 rounded-full text-sm font-medium hover:bg-rose-100 transition-colors"
              >
                Read Another ❤️
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
