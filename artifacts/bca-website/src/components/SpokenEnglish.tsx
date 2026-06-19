import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mic2, Users, Globe, Lightbulb } from "lucide-react";
import spokenEnglishImg from "@/assets/spoken-english.png";

const benefits = [
  "1-on-1 speaking practice sessions",
  "Real-world conversation scenarios",
  "Accent clarity & pronunciation training",
  "Engaging group discussions & debates",
];

const highlights = [
  { icon: Mic2,      label: "Daily Speaking" },
  { icon: Users,     label: "Group Sessions" },
  { icon: Globe,     label: "Real Scenarios" },
  { icon: Lightbulb, label: "Instant Feedback" },
];

export function SpokenEnglish() {
  return (
    <section id="spoken-english" className="py-28 bg-[#0B1220] relative overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-[#22C55E] opacity-[0.05] top-1/2 right-[-100px] -translate-y-1/2 z-0" />
      <div className="orb w-[400px] h-[400px] bg-[#2563EB] opacity-[0.04] bottom-0 left-[-100px] z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-2 lg:order-1"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#22C55E]/20 to-[#2563EB]/10 rounded-3xl blur-3xl scale-110" />

            <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
              <img
                src={spokenEnglishImg}
                alt="Students practicing spoken English at BCA"
                className="w-full object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/70 via-transparent to-transparent" />
            </div>

            {/* Floating stat */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-4 md:-right-8 glass-strong rounded-2xl px-5 py-4 border border-[#22C55E]/25 shadow-[0_0_24px_rgba(34,197,94,0.15)]"
            >
              <div className="text-3xl font-extrabold text-[#22C55E] leading-none">100%</div>
              <div className="text-white/65 text-sm mt-1">Confidence Boost</div>
            </motion.div>

            {/* Highlight row */}
            <div className="absolute bottom-6 left-5 right-16 z-10 flex gap-2 flex-wrap">
              {highlights.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-strong border border-white/10 text-xs text-white/75 font-medium">
                  <Icon size={11} className="text-[#22C55E]" />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2"
          >
            <div className="section-label mb-6">
              <Mic2 size={12} />
              Flagship Program
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
              Master the Art of
              <br />
              <span className="gradient-text">Spoken English</span>
            </h2>

            <p className="text-white/60 text-lg leading-relaxed mb-8 font-light">
              Our flagship program is designed to break your hesitation and unlock
              your true speaking potential. Experience a modern, immersive environment
              where speaking English feels natural and effortless.
            </p>

            <blockquote className="relative pl-6 mb-10 border-l-2 border-[#22C55E]">
              <p className="text-xl italic text-white/85 font-light leading-relaxed">
                "Fluency is not just about words — it's about owning the room when you speak."
              </p>
            </blockquote>

            <ul className="space-y-3.5 mb-10">
              {benefits.map((benefit, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="text-[#22C55E] shrink-0" size={20} />
                  <span className="text-white/80 font-medium">{benefit}</span>
                </motion.li>
              ))}
            </ul>

            <div className="flex gap-4 flex-wrap">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#22C55E] to-[#16a34a] text-white font-bold text-base glow-green glow-hover transition-all shadow-[0_0_30px_rgba(34,197,94,0.3)]"
              >
                Start Speaking Today
              </a>
              <a
                href="#courses"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/15 text-white/75 font-semibold hover:border-white/30 hover:text-white transition-all"
              >
                See All Courses
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
