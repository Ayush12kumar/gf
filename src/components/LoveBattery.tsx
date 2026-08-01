"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Battery, BatteryCharging, Heart } from "lucide-react";

export default function LoveBattery() {
  const [clicked, setClicked] = useState(false);

  return (
    <section className="py-24 px-4 bg-blush relative overflow-hidden flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="font-serif text-3xl text-rose-900 mb-2">My Love for You</h2>
        <p className="font-sans text-rose-700/80">100% and still charging ❤️</p>
      </motion.div>

      <motion.div 
        className="relative cursor-pointer group"
        onClick={() => setClicked(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="w-64 h-32 border-4 border-rose-400 rounded-3xl p-2 relative flex items-center bg-white shadow-inner">
          <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-4 h-12 bg-rose-400 rounded-r-lg" />
          
          <motion.div 
            className="h-full bg-gradient-to-r from-rose-400 to-rose-600 rounded-xl relative overflow-hidden flex items-center justify-end pr-4"
            initial={{ width: "20%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            {/* Animated hearts inside battery */}
            <div className="absolute inset-0 flex items-center justify-around opacity-50">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                >
                  <Heart fill="white" className="text-white" size={16} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {clicked && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -20, scale: 1 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-4 py-2 rounded-full shadow-md text-rose-600 font-medium text-sm flex items-center gap-2 border border-rose-100"
          >
            <SparklesIcon /> Unlimited love detected! 💕
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

function SparklesIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    </svg>
  );
}
