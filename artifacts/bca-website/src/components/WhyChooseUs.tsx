import React from "react";
import { motion } from "framer-motion";
import { Mic, Shield, Star, Users, Lightbulb, Wallet } from "lucide-react";

const reasons = [
  { icon: Mic,       title: "Improve English Speaking",    desc: "Focused fluency training, accent improvement, and vocabulary growth through daily practice.",   accent: "#2563EB" },
  { icon: Shield,    title: "Confidence Building",          desc: "Overcome fear, silence hesitation, and speak with authority in any room.",                        accent: "#22C55E" },
  { icon: Star,      title: "Experienced Coaching",         desc: "Learn from top-tier mentors with proven methodologies and a track record of real results.",        accent: "#f59e0b" },
  { icon: Users,     title: "Friendly Environment",         desc: "A supportive, interactive, modern classroom space where every student thrives.",                   accent: "#2563EB" },
  { icon: Lightbulb, title: "Practical Learning Sessions",  desc: "Real-world scenarios, debates, mock interviews, and presentations — not just theory.",            accent: "#22C55E" },
  { icon: Wallet,    title: "Affordable Fee Structure",     desc: "Premium international-standard education that doesn't cost a fortune.",                           accent: "#ec4899" },
];

export function WhyChooseUs() {
  return (
    <section className="py-28 section-alt relative overflow-hidden">
      <div className="orb w-[700px] h-[700px] bg-[#22C55E] opacity-[0.03] top-1/2 right-[-200px] -translate-y-1/2 z-0" />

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
              <Star size={12} />
              Why Students Choose Us
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Why Choose <span className="text-[#2563EB]">BCA</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-white/55 text-lg font-light"
          >
            We're not just a coaching center — we're a transformation engine.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: idx * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-white/[0.03] border border-white/[0.07] rounded-2xl p-8 hover:border-white/15 hover:bg-white/[0.05] transition-all duration-300 overflow-hidden"
            >
              {/* Hover accent glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{ background: `radial-gradient(ellipse at top left, ${reason.accent}18 0%, transparent 70%)` }}
              />

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `${reason.accent}18`,
                  border: `1px solid ${reason.accent}30`,
                  color: reason.accent,
                }}
              >
                <reason.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
              <p className="text-white/55 font-light leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
