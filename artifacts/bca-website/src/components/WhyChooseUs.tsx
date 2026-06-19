import React from "react";
import { motion } from "framer-motion";
import { Mic, Shield, Star, Users, Lightbulb, Wallet } from "lucide-react";

const reasons = [
  { icon: Mic, title: "Improve English Speaking Skills", desc: "Focus on fluency, accent, and vocabulary." },
  { icon: Shield, title: "Confidence Building", desc: "Overcome fear and speak with absolute authority." },
  { icon: Star, title: "Experienced Coaching Style", desc: "Learn from top-tier mentors with proven methodologies." },
  { icon: Users, title: "Friendly Learning Environment", desc: "A supportive, interactive, and modern space." },
  { icon: Lightbulb, title: "Practical Learning Sessions", desc: "Real-world scenarios, debates, and presentations." },
  { icon: Wallet, title: "Affordable Fee Structure", desc: "Premium education that doesn't break the bank." },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#0B1220] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold mb-6"
          >
            Why Choose <span className="text-primary">BCA</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-8 hover:border-primary/40 transition-colors group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                <reason.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
              <p className="text-white/60 font-light">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
