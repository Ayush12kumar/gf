"use client";

import { motion } from "framer-motion";
import { siteConfig } from "../config/data";
import { Mail } from "lucide-react";
import { useState } from "react";

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="py-24 px-4 bg-rose-50/50 relative overflow-hidden flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="font-serif text-4xl text-rose-900 mb-4">A Letter For You</h2>
        <div className="w-24 h-1 bg-rose-300 mx-auto rounded-full" />
      </motion.div>

      {!isOpen ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05, rotate: -2 }}
          className="relative w-72 h-48 bg-rose-100 rounded-lg shadow-md flex items-center justify-center cursor-pointer border border-rose-200"
          onClick={() => setIsOpen(true)}
        >
          {/* Envelope Flaps */}
          <div className="absolute top-0 inset-x-0 h-1/2 bg-rose-200 rounded-t-lg [clip-path:polygon(0_0,50%_100%,100%_0)]" />
          <div className="absolute z-10">
            <div className="w-12 h-12 bg-rose-600 rounded-full shadow-sm flex items-center justify-center">
              <Mail className="text-white" size={24} />
            </div>
          </div>
          <p className="absolute bottom-4 font-handwriting text-rose-800 text-xl">Open Me 💌</p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-2xl w-full bg-[#fdfbf7] p-8 md:p-12 rounded-sm shadow-xl"
          style={{
            backgroundImage: "url('https://www.transparenttextures.com/patterns/rice-paper-2.png')",
          }}
        >
          {/* Wax Seal */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-rose-700 rounded-full shadow-md flex items-center justify-center text-white/80 select-none">
            ❤️
          </div>

          <div className="whitespace-pre-line font-handwriting text-2xl md:text-3xl text-gray-800 leading-relaxed">
            {siteConfig.loveLetter}
          </div>

          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setIsOpen(false)}
              className="px-6 py-2 bg-rose-50 text-rose-600 border border-rose-200 rounded-full font-medium hover:bg-rose-100 transition-colors"
            >
              Close Letter
            </button>
          </div>
        </motion.div>
      )}
    </section>
  );
}
