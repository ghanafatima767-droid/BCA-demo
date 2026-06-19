import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import spokenEnglishImg from "@/assets/spoken-english.png";

export function SpokenEnglish() {
  const benefits = [
    "1-on-1 speaking practice",
    "Real-world conversation scenarios",
    "Accent clarity & pronunciation",
    "Engaging group discussions",
  ];

  return (
    <section id="spoken-english" className="py-24 bg-[#0B1220] relative">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-secondary/20 rounded-3xl blur-2xl transform -rotate-6 scale-105"></div>
            <img src={spokenEnglishImg} alt="Students practicing English" className="relative rounded-3xl z-10 border border-white/10 shadow-2xl object-cover w-full aspect-square md:aspect-[4/3] lg:aspect-square" />
            <div className="absolute -bottom-8 -right-8 glass p-6 rounded-2xl z-20 border border-white/20 hidden md:block">
              <div className="text-5xl font-extrabold text-secondary mb-1">100%</div>
              <div className="text-white/80 font-medium">Confidence Boost</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary font-bold text-sm mb-6 border border-primary/30">
              Flagship Program
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Master the Art of <br/>
              <span className="gradient-text">Spoken English</span>
            </h2>
            <p className="text-lg text-white/70 mb-8 font-light leading-relaxed">
              Our flagship program is designed to break your hesitation and unlock your true speaking potential. Experience a modern, immersive learning environment where speaking English feels natural and effortless.
            </p>

            <blockquote className="border-l-4 border-secondary pl-6 mb-10">
              <p className="text-xl italic text-white/90 font-light">
                "Fluency is not just about words; it's about owning the room when you speak."
              </p>
            </blockquote>

            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-secondary shrink-0" size={24} />
                  <span className="text-white/80 font-medium text-lg">{benefit}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-bold text-lg glow-hover transition-all hover:scale-105"
            >
              Start Speaking Today
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
