"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "../config/data";
import { X } from "lucide-react";

export default function MemoryGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-24 px-4 bg-rose-50/50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl text-rose-900 mb-4">Our Beautiful Memories</h2>
          <div className="w-24 h-1 bg-rose-300 mx-auto rounded-full mb-6" />
          <p className="font-handwriting text-2xl text-rose-600">Moments I want to keep forever</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {siteConfig.memories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
              className="relative bg-white p-3 pb-12 shadow-md hover:shadow-xl transition-shadow cursor-pointer"
              style={{ transform: `rotate(${memory.rotation}deg)` }}
              onClick={() => setSelectedImage(memory.photo)}
            >
              <div className="relative aspect-square w-full bg-rose-100 overflow-hidden mb-3">
                <Image
                  src={memory.photo}
                  alt={memory.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="absolute bottom-4 left-0 w-full text-center font-handwriting text-xl text-gray-700 px-2">
                {memory.caption}
              </p>
              
              {/* Decorative tape */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-white/40 backdrop-blur-sm border border-white/20 rotate-[-2deg] shadow-sm" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-rose-300 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="relative w-full max-w-4xl max-h-[80vh] aspect-[4/3]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Memory zoom"
              fill
              sizes="100vw"
              className="object-contain"
            />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
