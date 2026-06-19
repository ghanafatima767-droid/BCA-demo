import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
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
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-extrabold gradient-text">
      {count}
      {suffix}
    </span>
  );
}

export function About() {
  const stats = [
    { value: 500, suffix: "+", label: "Students Trained" },
    { value: 95, suffix: "%", label: "Success Rate" },
    { value: 8, suffix: "+", label: "Courses Offered" },
    { value: 3, suffix: "+", label: "Years of Excellence" },
  ];

  return (
    <section id="about" className="py-24 bg-[#0B1220] relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-8 md:p-12 lg:p-16 border-l-4 border-l-primary relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
                Redefining <span className="text-primary">Excellence</span> <br/> in Mardan
              </h2>
              <p className="text-lg text-white/70 leading-relaxed mb-6 font-light">
                BCA is a premier spoken English and coaching institute helping students master English communication and achieve academic excellence. We don't just teach; we transform personalities.
              </p>
              <p className="text-lg text-white/70 leading-relaxed font-light">
                Step into a youthful, high-energy environment designed to be your gateway to international-quality English fluency.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors">
                  <Counter end={stat.value} suffix={stat.suffix} />
                  <p className="text-sm text-white/60 mt-2 font-medium uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
