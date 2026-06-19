import React from "react";
import { motion } from "framer-motion";
import { BookOpen, MessageCircle, Globe, GraduationCap, Award, UserPlus, Briefcase, Zap } from "lucide-react";

const courses = [
  { icon: MessageCircle, title: "Spoken English Course", tagline: "Master confident daily communication", desc: "Interactive sessions to build fluency, vocabulary, and natural conversational skills." },
  { icon: BookOpen, title: "Basic English Grammar", tagline: "Build your language foundation", desc: "Clear concepts, sentence structure, and grammatical accuracy from the ground up." },
  { icon: Globe, title: "IELTS Preparation Basics", tagline: "Step toward international opportunities", desc: "Foundation strategies for reading, writing, listening, and speaking modules." },
  { icon: GraduationCap, title: "Matric Coaching", tagline: "Excel in your board exams", desc: "Comprehensive syllabus coverage with regular testing and conceptual clarity." },
  { icon: Award, title: "FSC Coaching", tagline: "Achieve top marks in FSC", desc: "Expert guidance for pre-medical and pre-engineering subjects to secure admission." },
  { icon: Zap, title: "Confidence Building", tagline: "Speak without fear", desc: "Overcome stage fright and hesitation through practical public speaking exercises." },
  { icon: Briefcase, title: "Interview Preparation", tagline: "Land your dream job", desc: "Mock interviews, resume building, and professional communication tactics." },
  { icon: UserPlus, title: "Personality Development", tagline: "Become the best version of yourself", desc: "Body language, presentation skills, and professional etiquette." },
];

export function Courses() {
  return (
    <section id="courses" className="py-24 bg-[#0B1220] relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold mb-6"
          >
            Our <span className="gradient-text">Programs</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/60 font-light"
          >
            Comprehensive courses designed to build your skills, confidence, and career prospects.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-72 [perspective:1000px]"
            >
              <div className="absolute inset-0 transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                
                {/* Front */}
                <div className="absolute inset-0 glass rounded-2xl p-6 flex flex-col items-center justify-center text-center [backface-visibility:hidden] border border-white/10 hover:border-primary/50 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                    <course.icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                  <p className="text-sm text-secondary font-medium">{course.tagline}</p>
                </div>

                {/* Back */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#0f1c35] rounded-2xl p-6 flex flex-col items-center justify-center text-center [backface-visibility:hidden] [transform:rotateY(180deg)] border border-primary/50 shadow-[0_0_30px_rgba(37,99,235,0.3)]">
                  <h3 className="text-xl font-bold mb-4">{course.title}</h3>
                  <p className="text-sm text-white/90 mb-6 font-light">{course.desc}</p>
                  <a href="#contact" className="px-6 py-2 bg-white text-primary rounded-full font-bold text-sm hover:scale-105 transition-transform">
                    Enroll Now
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
