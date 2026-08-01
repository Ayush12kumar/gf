"use client";

import { motion } from "framer-motion";
import { Heart, Stars } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "../config/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-20 px-4">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-10 md:left-20 animate-float" style={{ animationDelay: '0s' }}>
        <Stars className="text-gold/40" size={40} />
      </div>
      <div className="absolute bottom-1/4 right-10 md:right-20 animate-float" style={{ animationDelay: '2s' }}>
        <Heart className="text-rose-300/40" fill="currentColor" size={50} />
      </div>

      <div className="max-w-4xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative inline-block mb-10"
        >
          {/* Polaroid Frame */}
          <div className="relative bg-white p-4 pb-12 shadow-2xl rounded-sm rotate-2 hover:rotate-0 transition-transform duration-500 max-w-sm mx-auto">
            <div className="relative w-full aspect-square overflow-hidden bg-rose-100 rounded-sm">
              {/* Photo placeholder or real photo */}
              <div className="absolute inset-0 flex items-center justify-center text-rose-300">
                <Image
                  src={siteConfig.hero.photo}
                  alt="Our favorite memory"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="absolute bottom-4 left-0 w-full text-center font-handwriting text-2xl text-gray-700">
              My Favorite Person ❤️
            </p>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-serif text-4xl md:text-6xl text-rose-950 mb-6 drop-shadow-sm"
        >
          {siteConfig.hero.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-sans text-lg md:text-xl text-rose-800/80 mb-10 max-w-2xl mx-auto"
        >
          {siteConfig.hero.subheading}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#story"
            className="px-8 py-3 bg-white text-rose-600 rounded-full shadow-md font-medium hover:shadow-lg transition-all hover:-translate-y-1"
          >
            Our Story 💕
          </a>
          <a
            href="#letter"
            className="px-8 py-3 bg-rose-500 text-white rounded-full shadow-md font-medium hover:bg-rose-600 hover:shadow-lg transition-all hover:-translate-y-1"
          >
            Open My Letter 💌
          </a>
        </motion.div>
      </div>
    </section>
  );
}
