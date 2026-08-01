"use client";

import { motion } from "framer-motion";
import { siteConfig } from "../config/data";
import { useState } from "react";

export default function Reasons() {
  return (
    <section className="py-24 px-4 bg-white relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl text-rose-900 mb-4">Reasons I Love You</h2>
          <div className="w-24 h-1 bg-rose-200 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {siteConfig.reasons.map((reason, index) => (
            <FlipCard key={index} reason={reason} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlipCard({ reason, index }: { reason: string, index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative h-40 w-full [perspective:1000px] cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative [transform-style:preserve-3d] transition-all duration-500 ease-in-out"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden] bg-rose-50 rounded-xl flex items-center justify-center p-4 border border-rose-100 shadow-sm">
          <span className="font-serif text-3xl text-rose-300">
            {index + 1}
          </span>
        </div>
        
        {/* Back */}
        <div 
          className="absolute inset-0 [backface-visibility:hidden] bg-rose-400 rounded-xl flex items-center justify-center p-4 shadow-md text-center"
          style={{ transform: "rotateY(180deg)" }}
        >
          <p className="font-sans text-white font-medium">
            {reason}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
