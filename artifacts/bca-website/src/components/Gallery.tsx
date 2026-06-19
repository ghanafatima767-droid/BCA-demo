import React from "react";
import { motion } from "framer-motion";
import img1 from "@/assets/gallery-1.png";
import img2 from "@/assets/gallery-2.png";
import img3 from "@/assets/gallery-3.png";
import img4 from "@/assets/gallery-4.png";
import img5 from "@/assets/gallery-5.png";
import img6 from "@/assets/gallery-6.png";

const images = [
  { src: img1, alt: "Modern English Classroom", colSpan: "col-span-1 md:col-span-2 lg:col-span-1" },
  { src: img2, alt: "Speaking Practice", colSpan: "col-span-1" },
  { src: img3, alt: "Motivated Students", colSpan: "col-span-1" },
  { src: img4, alt: "Teacher Coaching", colSpan: "col-span-1" },
  { src: img5, alt: "Celebrating Achievement", colSpan: "col-span-1 md:col-span-2 lg:col-span-1" },
  { src: img6, alt: "Modern Academy Interior", colSpan: "col-span-1" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-[#0B1220] relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold mb-6"
          >
            Inside <span className="text-primary">BCA</span>
          </motion.h2>
          <p className="text-white/60 font-light text-lg">Glimpses of our vibrant learning environment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px]">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.colSpan}`}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-medium text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
