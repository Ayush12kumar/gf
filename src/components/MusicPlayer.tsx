"use client";

import { useState, useRef, useEffect } from "react";
import { Music, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<any>(null);

  useEffect(() => {
    // Standard HTML5 Audio with WAV/MP3 fallback
    const audio = new Audio('/music/romantic.wav');
    audio.loop = true;
    audioRef.current = audio;

    const attemptPlay = () => {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    };

    attemptPlay();

    // Interaction listener for browser autoplay restrictions
    const handleFirstInteraction = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          // Fallback to Web Audio API synth if file fails
          playWebAudioSynth();
        });
      }
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('touchstart', handleFirstInteraction);

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (synthRef.current) {
        synthRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Web Audio Synthesizer Fallback
  const playWebAudioSynth = () => {
    if (synthRef.current) return;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume();

      const notes = [261.63, 329.63, 392.00, 523.25, 220.00, 261.63, 329.63, 440.00, 174.61, 220.00, 261.63, 349.23];
      let idx = 0;

      const timer = setInterval(() => {
        if (ctx.state === 'closed') return;
        const freq = notes[idx % notes.length];
        idx++;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.3);
      }, 600);

      synthRef.current = {
        stop: () => {
          clearInterval(timer);
          ctx.close();
          synthRef.current = null;
        }
      };
      setIsPlaying(true);
    } catch (e) {
      console.error("Web Audio Synth error:", e);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      if (audioRef.current) audioRef.current.pause();
      if (synthRef.current) synthRef.current.stop();
      setIsPlaying(false);
    } else {
      if (audioRef.current) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          playWebAudioSynth();
        });
      } else {
        playWebAudioSynth();
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-white/95 backdrop-blur-md px-4 py-3 rounded-full shadow-[0_4px_25px_rgba(244,63,94,0.25)] border border-rose-200"
    >
      <button 
        onClick={togglePlay}
        className="relative flex items-center justify-center w-10 h-10 bg-rose-500 hover:bg-rose-600 text-white rounded-full transition-transform active:scale-95 shadow-md"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        <Music size={20} className={isPlaying ? "animate-pulse" : ""} />
        {isPlaying && (
          <div className="absolute -top-1 -right-1 flex gap-[2px]">
            <span className="w-1 h-2 bg-rose-300 animate-bounce rounded-sm" style={{ animationDelay: '0ms' }} />
            <span className="w-1 h-3 bg-rose-300 animate-bounce rounded-sm" style={{ animationDelay: '150ms' }} />
            <span className="w-1 h-2 bg-rose-300 animate-bounce rounded-sm" style={{ animationDelay: '300ms' }} />
          </div>
        )}
      </button>
      
      <div className="flex flex-col cursor-pointer" onClick={togglePlay}>
        <span className="text-xs font-bold text-rose-950 uppercase tracking-wider">Our Song</span>
        <span className="text-[11px] text-rose-600 font-medium">
          {isPlaying ? "Playing Romantic Song 💕" : "Click to Play Song 🎵"}
        </span>
      </div>

      <div className="flex items-center gap-2 ml-2 pl-2 border-l border-rose-200">
        <button 
          onClick={togglePlay}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-rose-100 text-rose-600 transition-colors"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
        </button>
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-rose-100 text-rose-600 transition-colors"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
    </motion.div>
  );
}
