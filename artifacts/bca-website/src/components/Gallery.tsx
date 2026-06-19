import React from "react";
import { motion } from "framer-motion";
import { ImageIcon } from "lucide-react";
import img1 from "@/assets/gallery-1.png";
import img2 from "@/assets/gallery-2.png";
import img3 from "@/assets/gallery-3.png";
import img4 from "@/assets/gallery-4.png";
import img5 from "@/assets/gallery-5.png";
import img6 from "@/assets/gallery-6.png";

const images = [
  { src: img1, alt: "Modern English Classroom",          span: "md:col-span-2 md:row-span-2" },
  { src: img2, alt: "Speaking Practice Session",         span: "" },
  { src: img3, alt: "Motivated Students Studying",       span: "" },
  { src: img4, alt: "Teacher Coaching Students",         span: "" },
  { src: img5, alt: "Celebrating Achievement",           span: "" },
  { src: img6, alt: "Modern Academy Study Environment",  span: "md:col-span-2" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-28 bg-[#0B1220] relative overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-[#2563EB] opacity-[0.04] bottom-0 right-0 z-0" />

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
              <ImageIcon size={12} />
              Our Academy
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Inside <span className="text-[#2563EB]">BCA</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-white/55 text-lg font-light"
          >
            Glimpses of our vibrant, modern learning environment.
          </motion.p>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: idx * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer border border-white/[0.06] ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Default subtle vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/60 via-transparent to-transparent" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/90 via-[#0B1220]/40 to-[#2563EB]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-start justify-end p-5">
                <span className="text-white font-semibold text-base translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  {img.alt}
                </span>
                <div className="flex gap-1 mt-1.5 translate-y-3 group-hover:translate-y-0 transition-transform duration-400 delay-75">
                  {[...Array(3)].map((_, i) => (
                    <span key={i} className="w-1 h-1 rounded-full bg-[#22C55E]" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
