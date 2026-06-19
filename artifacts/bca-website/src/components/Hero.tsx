import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.png";

export function Hero() {
  const [letters, setLetters] = useState<{ id: number; char: string; left: string; delay: string; duration: string }[]>([]);

  useEffect(() => {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const newLetters = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      char: alphabet[Math.floor(Math.random() * alphabet.length)],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${15 + Math.random() * 15}s`,
    }));
    setLetters(newLetters);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#0B1220]">
      {/* Animated gradient background */}
      <div className="absolute inset-0 z-0 gradient-bg-animate opacity-40"></div>

      {/* Floating Letters */}
      <div className="floating-letters">
        {letters.map((letter) => (
          <span
            key={letter.id}
            className="letter"
            style={{
              left: letter.left,
              animationDelay: letter.delay,
              animationDuration: letter.duration,
            }}
          >
            {letter.char}
          </span>
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border-secondary/30"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse-slow"></span>
            <span className="text-sm font-medium text-white/90">Learn Skills, Speak Confidently, Succeed Globally</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tighter">
            Speak English <br className="hidden md:block" />
            Confidently & <br className="hidden md:block" />
            <span className="gradient-text">Build Your Future</span>
          </h1>

          <p className="text-lg md:text-xl text-white/70 mb-8 max-w-xl font-light">
            Professional Coaching, Spoken English Training & Academic Success Programs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="#contact"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-center glow-hover transition-all hover:scale-105 active:scale-95"
            >
              Join Now
            </a>
            <a
              href="#courses"
              className="px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white font-bold text-center hover:bg-white/10 hover:border-white/40 transition-all backdrop-blur-sm"
            >
              Explore Courses
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-3xl"></div>
          <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-transparent z-10"></div>
            <img src={heroBg} alt="Modern English Classroom" className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700" />
            
            <div className="absolute bottom-6 left-6 right-6 z-20 glass rounded-xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 text-primary font-bold text-xl">
                A+
              </div>
              <div>
                <p className="text-white font-bold">World-Class Standard</p>
                <p className="text-white/60 text-sm">International Fluency</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
