"use client";

import { useState } from "react";
import { motion, useScroll } from "framer-motion";
import LoadingScreen from "../components/LoadingScreen";
import Hero from "../components/Hero";
import WhySpecial from "../components/WhySpecial";
import MemoryGallery from "../components/MemoryGallery";
import MemoryJar from "../components/MemoryJar";
import LoveBattery from "../components/LoveBattery";
import Reasons from "../components/Reasons";
import LoveLetter from "../components/LoveLetter";
import FutureSection from "../components/FutureSection";
import FinalSurprise from "../components/FinalSurprise";
import Footer from "../components/Footer";
import MusicPlayer from "../components/MusicPlayer";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  return (
    <main className="bg-rose-50 min-h-screen">
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <>
          {/* Scroll Progress Bar */}
          <motion.div 
            className="fixed top-0 left-0 right-0 h-1 bg-rose-400 origin-left z-50 shadow-[0_0_10px_rgba(251,113,133,0.8)]"
            style={{ scaleX: scrollYProgress }}
          />

          <MusicPlayer />
          
          <Hero />
          <WhySpecial />
          <MemoryGallery />
          <MemoryJar />
          <LoveBattery />
          <Reasons />
          <LoveLetter />
          <FutureSection />
          <FinalSurprise />
          <Footer />
        </>
      )}
    </main>
  );
}
