"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Heart } from "lucide-react";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hearts, setHearts] = useState<Array<{ top: string; left: string; scale: number; duration: number }>>([]);

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(onComplete, 1500);
  };

  useEffect(() => {
    setMounted(true);
    setHearts(
      Array.from({ length: 12 }, () => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        scale: Math.random() * 0.5 + 0.5,
        duration: Math.random() * 5 + 5,
      }))
    );
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? "-100%" : 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-rose-50 overflow-hidden"
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {mounted &&
          hearts.map((h, i) => (
            <motion.div
              key={i}
              className="absolute text-rose-200/40"
              initial={{ 
                top: h.top, 
                left: h.left,
                scale: h.scale,
              }}
              animate={{
                y: [0, -100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: h.duration,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Heart fill="currentColor" size={40} />
            </motion.div>
          ))}
      </div>

      <motion.div 
        className="relative z-10 flex flex-col items-center text-center p-8 max-w-md"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-rose-500 mb-6 drop-shadow-md"
        >
          <Heart fill="currentColor" size={64} />
        </motion.div>
        
        <h1 className="font-serif text-3xl md:text-4xl text-rose-900 mb-2">
          A little surprise...
        </h1>
        <p className="font-handwriting text-2xl text-rose-600 mb-10">
          made especially for you ❤️
        </p>

        <button
          onClick={handleOpen}
          className="group relative inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white transition-all duration-300 bg-rose-500 border border-transparent rounded-full shadow-lg hover:bg-rose-600 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500"
        >
          <span className="relative z-10 flex items-center gap-2">
            Open Your Surprise
            <Heart size={18} className="group-hover:animate-ping" />
          </span>
        </button>
      </motion.div>
    </motion.div>
  );
}
