"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Heart } from "lucide-react";
import confetti from "canvas-confetti";

export default function FinalSurprise() {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#ff0000', '#ffb6c1', '#ff69b4', '#ffffff']
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#ff0000', '#ffb6c1', '#ff69b4', '#ffffff']
      });
    }, 250);
  };

  return (
    <section className="py-32 px-4 bg-white relative flex flex-col items-center justify-center text-center overflow-hidden min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl relative z-10"
      >
        <div className="relative inline-block mb-8 group">
          <motion.div
            animate={{ scale: revealed ? [1, 1.2, 1] : 1 }}
            transition={{ duration: 0.5 }}
          >
            <Heart 
              className={`text-rose-500 transition-all duration-700 ${revealed ? 'scale-150 drop-shadow-[0_0_30px_rgba(244,63,94,0.6)]' : ''}`} 
              fill="currentColor" 
              size={100} 
            />
          </motion.div>
        </div>

        <h2 className="font-serif text-4xl md:text-5xl text-rose-900 mb-6">
          Sakshi, You Are My Favorite Person ❤️
        </h2>
        
        <p className="font-sans text-xl text-rose-700/80 mb-12">
          Thank you for being in my life. I love you more than words can ever explain.
        </p>

        {!revealed ? (
          <button
            onClick={handleReveal}
            className="px-10 py-4 bg-rose-500 text-white rounded-full font-medium shadow-lg hover:bg-rose-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            One Last Surprise 🎁
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-4xl md:text-6xl font-handwriting text-rose-600 mt-10"
          >
            I Love You Forever, Sakshi! ❤️
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
