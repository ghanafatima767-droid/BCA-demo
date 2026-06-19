import React, { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Target, Flame } from "lucide-react";

function Counter({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="gradient-text">
      {count}{suffix}
    </span>
  );
}

const stats = [
  { value: 500, suffix: "+", label: "Students Trained", color: "from-[#2563EB]/20 to-[#2563EB]/5" },
  { value: 95,  suffix: "%", label: "Success Rate",     color: "from-[#22C55E]/20 to-[#22C55E]/5" },
  { value: 8,   suffix: "+", label: "Courses Offered",  color: "from-[#2563EB]/20 to-[#22C55E]/5" },
  { value: 3,   suffix: "+", label: "Years of Excellence", color: "from-[#22C55E]/20 to-[#2563EB]/5" },
];

export function About() {
  return (
    <section id="about" className="py-28 section-alt relative overflow-hidden">
      {/* Subtle background orbs */}
      <div className="orb w-[500px] h-[500px] bg-[#2563EB] opacity-[0.04] top-0 right-[-100px] z-0" />
      <div className="orb w-[400px] h-[400px] bg-[#22C55E] opacity-[0.04] bottom-0 left-[-80px] z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center mb-16">
            {/* Left: Text */}
            <div>
              <div className="section-label">
                <Target size={12} />
                Our Story
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                Redefining <span className="text-[#2563EB]">Excellence</span>
                <br />in Mardan
              </h2>
              <p className="text-white/65 text-lg leading-relaxed mb-5 font-light">
                BCA is a premier spoken English and coaching institute helping
                students master English communication and achieve academic excellence.
                We don't just teach — we <span className="text-white/90 font-medium">transform personalities</span>.
              </p>
              <p className="text-white/65 text-lg leading-relaxed font-light mb-8">
                Step into a youthful, high-energy environment designed to be your
                gateway to international-quality English fluency. Our coaches are
                mentors, your classroom is a launchpad.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-2.5">
                {["Expert Mentors", "Modern Methods", "Real Outcomes", "Mardan-Based"].map((tag) => (
                  <span key={tag} className="px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-white/70 text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Highlight card */}
            <div className="glass-strong rounded-3xl p-8 md:p-10 border-l-4 border-l-[#2563EB] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-52 h-52 bg-[#2563EB]/10 rounded-full blur-3xl -translate-y-1/4 translate-x-1/4 pointer-events-none" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#2563EB]/20 flex items-center justify-center text-[#60a5fa] mb-5">
                  <Flame size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Our Mission</h3>
                <p className="text-white/65 leading-relaxed font-light">
                  To make every student in Mardan a confident English speaker and
                  high-achiever — giving them the same competitive edge as students
                  in Pakistan's top cities, at a fraction of the cost.
                </p>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`relative bg-gradient-to-br ${stat.color} border border-white/[0.08] rounded-2xl p-6 text-center group hover:border-white/20 transition-colors overflow-hidden`}
              >
                <div className="text-4xl md:text-5xl font-extrabold mb-2">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-white/55 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
