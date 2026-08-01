"use client";

import { motion } from "framer-motion";
import { siteConfig } from "../config/data";
import { Star } from "lucide-react";

export default function FutureSection() {
  return (
    <section className="relative py-32 px-4 bg-gray-900 overflow-hidden flex flex-col items-center text-center">
      {/* Starry Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <div className="inline-flex items-center justify-center p-4 bg-white/10 rounded-full backdrop-blur-md mb-8">
            <Star className="text-gold" fill="currentColor" size={40} />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-rose-100 leading-tight mb-8">
            {siteConfig.future.text}
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-2xl mx-auto mt-16 relative">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/20 -translate-y-1/2 hidden md:block" />
          <div className="absolute left-1/2 top-0 w-1 h-full bg-white/20 -translate-x-1/2 md:hidden" />

          {/* Timeline points */}
          {[
            { label: "Our First Memory", align: "start" },
            { label: "Today", align: "center" },
            { label: "Forever", align: "end" },
          ].map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center bg-gray-900 md:bg-transparent p-4 md:p-0"
            >
              <div className="w-4 h-4 bg-gold rounded-full shadow-[0_0_15px_rgba(212,175,55,0.8)] mb-4" />
              <p className="font-sans text-rose-200 font-medium whitespace-nowrap">{point.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
