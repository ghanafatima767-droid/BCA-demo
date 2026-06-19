import React, { useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  { text: "BCA completely transformed my English speaking. I can now confidently attend interviews!", author: "Ahmed K.", role: "FSC Student" },
  { text: "The teachers are incredibly supportive. I improved in just 2 months!", author: "Sara M.", role: "Matric Student" },
  { text: "Best spoken English academy in Mardan. Highly recommended to all students.", author: "Bilal R.", role: "University Student" },
  { text: "Friendly environment and practical approach. My communication skills are now excellent.", author: "Fatima N.", role: "Job Seeker" },
  { text: "The IELTS prep course gave me a great foundation. Thank you BCA!", author: "Usman A.", role: "Student" },
  { text: "I used to be shy about speaking English. Now I present confidently at college. BCA changed my life.", author: "Hina Z.", role: "College Student" },
];

export function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (!emblaApi) return;
    const intervalId = setInterval(() => {
      emblaApi.scrollNext();
    }, 3000);
    return () => clearInterval(intervalId);
  }, [emblaApi]);

  return (
    <section id="reviews" className="py-24 bg-[#0B1220] relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold mb-6"
          >
            Student <span className="gradient-text">Success Stories</span>
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="overflow-hidden" ref={emblaRef}
        >
          <div className="flex -ml-4">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4">
                <div className="glass rounded-2xl p-8 h-full flex flex-col relative group hover:border-primary/40 transition-colors">
                  <Quote className="absolute top-6 right-6 text-white/5 w-16 h-16 group-hover:text-primary/10 transition-colors" />
                  
                  <div className="flex gap-1 mb-6 text-secondary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    ))}
                  </div>
                  
                  <p className="text-white/80 font-light text-lg mb-8 flex-grow relative z-10">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="mt-auto">
                    <p className="text-white font-bold text-lg">{testimonial.author}</p>
                    <p className="text-primary text-sm font-medium">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
