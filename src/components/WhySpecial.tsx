"use client";

import { motion } from "framer-motion";
import { Smile, Sparkles, Heart, Camera } from "lucide-react";
import { siteConfig } from "../config/data";

const iconMap = {
  smile: Smile,
  sparkles: Sparkles,
  heart: Heart,
  camera: Camera,
};

export default function WhySpecial() {
  return (
    <section id="story" className="py-24 px-4 bg-white relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl text-rose-900 mb-4">Why You Are Special</h2>
          <div className="w-24 h-1 bg-rose-200 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {siteConfig.whySpecial.map((item, index) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap] || Heart;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-8 rounded-2xl bg-rose-50 border border-rose-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-2 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent size={32} />
                </div>
                <h3 className="font-serif text-2xl text-rose-800 mb-3">{item.title}</h3>
                <p className="font-sans text-rose-700/80">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
