import React, { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  { text: "BCA completely transformed my English speaking. I can now confidently attend interviews and communicate with anyone!", author: "Ahmed K.", role: "FSC Student", initials: "AK" },
  { text: "The teachers are incredibly supportive and patient. I improved my spoken English dramatically in just 2 months.", author: "Sara M.", role: "Matric Student", initials: "SM" },
  { text: "Best spoken English academy in Mardan — no question. The teaching style is practical, modern, and genuinely effective.", author: "Bilal R.", role: "University Student", initials: "BR" },
  { text: "Friendly environment and a practical approach. My communication skills are now excellent and I feel confident everywhere.", author: "Fatima N.", role: "Job Seeker", initials: "FN" },
  { text: "The IELTS prep course gave me a fantastic foundation. The strategies I learned here are exactly what I needed.", author: "Usman A.", role: "IELTS Candidate", initials: "UA" },
  { text: "I used to be terrified of speaking English. Now I present confidently in front of my entire college class. BCA changed my life.", author: "Hina Z.", role: "College Student", initials: "HZ" },
];

const AVATAR_COLORS = [
  "from-[#2563EB] to-[#1d4ed8]",
  "from-[#22C55E] to-[#16a34a]",
  "from-[#7c3aed] to-[#2563EB]",
  "from-[#f59e0b] to-[#22C55E]",
  "from-[#2563EB] to-[#22C55E]",
  "from-[#ec4899] to-[#7c3aed]",
];

export function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    const interval = setInterval(() => emblaApi.scrollNext(), 3500);
    return () => {
      clearInterval(interval);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="reviews" className="py-28 section-alt relative overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-[#2563EB] opacity-[0.05] top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-4"
          >
            <div className="section-label">
              <Star size={12} />
              Student Reviews
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Student <span className="gradient-text">Success Stories</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-white/55 text-lg font-light"
          >
            Real words from students whose lives changed at BCA.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-5">
              {testimonials.map((testimonial, idx) => (
                <div
                  key={idx}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-5"
                >
                  <div className="relative bg-white/[0.03] border border-white/[0.07] rounded-2xl p-7 h-full flex flex-col group hover:border-white/15 hover:bg-white/[0.05] transition-all duration-300 overflow-hidden">
                    {/* Background quote */}
                    <Quote className="absolute top-4 right-4 w-14 h-14 text-white/[0.03] group-hover:text-[#2563EB]/8 transition-colors" />

                    {/* Stars */}
                    <div className="flex gap-1 mb-5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={15} className="text-[#f59e0b] fill-[#f59e0b]" />
                      ))}
                    </div>

                    {/* Quote text */}
                    <p className="text-white/75 text-base leading-relaxed mb-7 flex-grow font-light">
                      "{testimonial.text}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3 mt-auto pt-5 border-t border-white/[0.06]">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${AVATAR_COLORS[idx]} flex items-center justify-center font-bold text-white text-sm shrink-0`}>
                        {testimonial.initials}
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm leading-tight">{testimonial.author}</p>
                        <p className="text-[#2563EB] text-xs font-medium mt-0.5">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => emblaApi?.scrollTo(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === selectedIndex
                    ? "w-6 bg-[#2563EB]"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
