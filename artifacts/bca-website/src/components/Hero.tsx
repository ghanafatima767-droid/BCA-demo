import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Users, Trophy, BookOpen } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

type FloatingLetter = {
  id: number;
  char: string;
  left: string;
  delay: string;
  duration: string;
  color: string;
  size: string;
};

const LETTER_COLORS = [
  "rgba(37,99,235,0.07)",
  "rgba(34,197,94,0.06)",
  "rgba(37,99,235,0.05)",
  "rgba(96,165,250,0.06)",
  "rgba(34,197,94,0.04)",
];

export function Hero() {
  const [letters, setLetters] = useState<FloatingLetter[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      char: LETTERS[Math.floor(Math.random() * LETTERS.length)],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${18 + Math.random() * 16}s`,
      color: LETTER_COLORS[i % LETTER_COLORS.length],
      size: `${Math.random() * 60 + 70}px`,
    }));
    setLetters(generated);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#0B1220]"
    >
      {/* Layered backgrounds */}
      <div className="absolute inset-0 z-0 gradient-bg-animate" />
      <div className="absolute inset-0 z-0 mesh-overlay opacity-60" />

      {/* Orbs */}
      <div className="orb w-[600px] h-[600px] bg-[#2563EB] opacity-[0.07] top-[-200px] left-[-200px] z-0" />
      <div className="orb w-[500px] h-[500px] bg-[#22C55E] opacity-[0.05] bottom-[-100px] right-[-100px] z-0" />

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
              color: letter.color,
              fontSize: letter.size,
            }}
          >
            {letter.char}
          </span>
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start"
        >
          {/* Tagline badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="flex items-center gap-2.5 px-4 py-2 rounded-full glass-strong mb-7 border border-[#22C55E]/20"
          >
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
            <span className="text-xs font-semibold text-white/85 tracking-wide uppercase">
              Learn Skills · Speak Confidently · Succeed Globally
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-6xl xl:text-7xl font-extrabold text-white leading-[1.08] mb-5 tracking-tighter"
          >
            Speak English
            <br />
            Confidently &
            <br />
            <span className="gradient-text">Build Your Future</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-base md:text-lg text-white/60 mb-10 max-w-lg leading-relaxed"
          >
            Professional Coaching, Spoken English Training &amp; Academic Success
            Programs — designed to unlock your confidence and shape your career.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto"
          >
            <a
              href="#contact"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1e56d4] text-white font-bold text-center glow-hover transition-all active:scale-95 shadow-[0_0_40px_rgba(37,99,235,0.35)]"
            >
              Join Now
            </a>
            <a
              href="#courses"
              className="px-8 py-4 rounded-full border border-white/15 bg-white/[0.04] text-white font-semibold text-center hover:bg-white/[0.08] hover:border-white/30 transition-all backdrop-blur-sm"
            >
              Explore Courses
            </a>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="flex items-center gap-6 flex-wrap"
          >
            {[
              { icon: Users, value: "500+", label: "Students" },
              { icon: Trophy, value: "95%", label: "Success Rate" },
              { icon: BookOpen, value: "8+", label: "Programs" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#2563EB]/20 flex items-center justify-center text-[#60a5fa]">
                  <Icon size={16} />
                </div>
                <div>
                  <div className="text-white font-bold text-sm leading-none">{value}</div>
                  <div className="text-white/40 text-xs mt-0.5">{label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right image panel */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden lg:block"
        >
          {/* Glow halo */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#2563EB]/25 to-[#22C55E]/15 rounded-3xl blur-3xl scale-110" />

          <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] shadow-[0_32px_80px_rgba(0,0,0,0.6)]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/20 to-transparent z-10" />
            <img
              src={heroBg}
              alt="Modern English Classroom at BCA"
              className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-1000"
            />

            {/* Bottom overlay badge */}
            <div className="absolute bottom-5 left-5 right-5 z-20 glass-strong rounded-2xl p-4 flex items-center gap-4 border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#22C55E] flex items-center justify-center font-heading font-black text-white text-lg shadow-lg shrink-0">
                A+
              </div>
              <div>
                <p className="text-white font-bold text-sm">World-Class Standard</p>
                <p className="text-white/55 text-xs mt-0.5">International Fluency — Right Here in Mardan</p>
              </div>
            </div>
          </div>

          {/* Floating accent badges */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 glass-strong rounded-2xl px-4 py-3 border border-[#2563EB]/30 shadow-[0_0_20px_rgba(37,99,235,0.2)]"
          >
            <div className="text-[#22C55E] font-bold text-lg leading-none">500+</div>
            <div className="text-white/60 text-xs mt-0.5">Students Trained</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <div className="scroll-indicator text-white/30">
          <ArrowDown size={18} />
        </div>
      </div>
    </section>
  );
}
