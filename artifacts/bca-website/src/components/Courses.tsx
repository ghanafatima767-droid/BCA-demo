import React from "react";
import { motion } from "framer-motion";
import { BookOpen, MessageCircle, Globe, GraduationCap, Award, UserPlus, Briefcase, Zap } from "lucide-react";

const courses = [
  { icon: MessageCircle, title: "Spoken English",        tagline: "Master confident daily communication",      desc: "Interactive sessions to build fluency, vocabulary, and natural conversational skills for every situation.",  color: "from-[#2563EB] to-[#1d4ed8]" },
  { icon: BookOpen,      title: "Basic English Grammar", tagline: "Build your language foundation",             desc: "Clear concepts, sentence structure, and grammatical accuracy built from the ground up.",                   color: "from-[#22C55E] to-[#16a34a]" },
  { icon: Globe,         title: "IELTS Preparation",     tagline: "Step toward international opportunities",   desc: "Foundation strategies for reading, writing, listening, and speaking modules with practice tests.",          color: "from-[#2563EB] to-[#22C55E]" },
  { icon: GraduationCap, title: "Matric Coaching",       tagline: "Excel in your board exams",                 desc: "Comprehensive syllabus coverage with regular testing, conceptual clarity, and exam strategies.",         color: "from-[#7c3aed] to-[#2563EB]" },
  { icon: Award,         title: "FSC Coaching",          tagline: "Achieve top marks in FSC",                  desc: "Expert guidance for pre-medical and pre-engineering to secure top admissions.",                         color: "from-[#2563EB] to-[#7c3aed]" },
  { icon: Zap,           title: "Confidence Building",   tagline: "Speak without fear",                        desc: "Overcome stage fright and hesitation through practical public speaking and group exercises.",           color: "from-[#f59e0b] to-[#22C55E]" },
  { icon: Briefcase,     title: "Interview Preparation", tagline: "Land your dream job",                       desc: "Mock interviews, resume building, and professional communication tactics for the job market.",          color: "from-[#22C55E] to-[#2563EB]" },
  { icon: UserPlus,      title: "Personality Development", tagline: "Become the best version of yourself",    desc: "Body language, presentation skills, professional etiquette and personal branding.",                      color: "from-[#ec4899] to-[#2563EB]" },
];

export function Courses() {
  return (
    <section id="courses" className="py-28 bg-[#0B1220] relative overflow-hidden">
      <div className="orb w-[600px] h-[600px] bg-[#2563EB] opacity-[0.04] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-4"
          >
            <div className="section-label">
              <BookOpen size={12} />
              What We Teach
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Our <span className="gradient-text">Programs</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-white/55 text-lg font-light"
          >
            Comprehensive courses designed to build your skills, confidence, and career prospects.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {courses.map((course, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: idx * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-72 [perspective:1000px] cursor-pointer"
            >
              <div className="absolute inset-0 transition-all duration-600 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Card Front */}
                <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 flex flex-col items-start justify-between [backface-visibility:hidden] border border-white/[0.07] group-hover:border-white/15 transition-colors overflow-hidden">
                  {/* Number badge */}
                  <div className="absolute top-4 right-4 text-white/8 font-heading font-black text-5xl leading-none select-none">
                    {String(idx + 1).padStart(2, "0")}
                  </div>

                  <div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-5 shadow-lg`}>
                      <course.icon size={22} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 leading-snug">{course.title}</h3>
                    <p className="text-sm text-[#22C55E] font-medium">{course.tagline}</p>
                  </div>

                  <div className="flex items-center gap-1.5 text-white/35 text-xs font-medium">
                    <span>Hover to see details</span>
                    <span>→</span>
                  </div>
                </div>

                {/* Card Back */}
                <div className={`absolute inset-0 bg-gradient-to-br ${course.color} rounded-2xl p-6 flex flex-col items-start justify-between [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-[0_0_40px_rgba(37,99,235,0.25)] border border-white/20`}>
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                      <course.icon size={20} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3 leading-snug">{course.title}</h3>
                    <p className="text-sm text-white/90 leading-relaxed font-light">{course.desc}</p>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white rounded-full font-bold text-sm transition-transform hover:scale-105 active:scale-95"
                    style={{ color: "#0B1220" }}
                  >
                    Enroll Now →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
