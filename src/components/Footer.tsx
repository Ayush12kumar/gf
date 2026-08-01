"use client";

import { Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-4 bg-rose-50 flex flex-col items-center border-t border-rose-100">
      <div className="flex items-center gap-2 text-rose-800 mb-6 font-handwriting text-2xl">
        Made with endless love by Ayush, especially for Sakshi <Heart className="text-rose-500 animate-pulse-slow" fill="currentColor" size={24} />
      </div>
      
      <button 
        onClick={scrollToTop}
        className="p-3 bg-white rounded-full shadow-sm text-rose-400 hover:text-rose-600 hover:shadow-md transition-all hover:-translate-y-1"
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
}
