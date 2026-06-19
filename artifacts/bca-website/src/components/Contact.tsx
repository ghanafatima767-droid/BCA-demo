import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Send, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const coursesList = [
  "Spoken English Course",
  "Basic English Grammar",
  "IELTS Preparation Basics",
  "Matric Coaching",
  "FSC Coaching",
  "Confidence Building Program",
  "Interview Preparation",
  "Personality Development",
];

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Inquiry Sent Successfully!",
        description: "Our team will contact you within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1600);
  };

  return (
    <section id="contact" className="py-28 section-alt relative overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-[#2563EB] opacity-[0.05] bottom-[-100px] left-[-100px] z-0" />
      <div className="orb w-[400px] h-[400px] bg-[#22C55E] opacity-[0.04] top-0 right-0 z-0" />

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
              <MessageSquare size={12} />
              Admissions Open
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Start Your <span className="gradient-text">Journey Today</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-white/55 text-lg font-light"
          >
            Fill out the form and our team will reach out to guide your enrollment.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-5 gap-6"
        >
          {/* Form */}
          <div className="lg:col-span-3 bg-white/[0.03] border border-white/[0.07] rounded-3xl p-8 md:p-10">
            <h3 className="text-2xl font-bold text-white mb-1.5">Send an Inquiry</h3>
            <p className="text-white/50 text-sm mb-8 font-light">All fields are required.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-white/60 uppercase tracking-wider">Full Name</label>
                  <input required type="text" className="form-input" placeholder="Your full name" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-white/60 uppercase tracking-wider">Phone Number</label>
                  <input required type="tel" className="form-input" placeholder="+92 3XX XXXXXXX" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-white/60 uppercase tracking-wider">Email Address</label>
                  <input required type="email" className="form-input" placeholder="you@example.com" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-white/60 uppercase tracking-wider">Interested In</label>
                  <select required defaultValue="" className="form-input appearance-none cursor-pointer">
                    <option value="" disabled>Select a program</option>
                    {coursesList.map((course) => (
                      <option key={course} value={course}>{course}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-white/60 uppercase tracking-wider">Message</label>
                <textarea required rows={4} className="form-input resize-none" placeholder="Tell us about your learning goals..." />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1d4ed8] text-white font-bold text-base glow-hover transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_0_30px_rgba(37,99,235,0.3)]"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Inquiry
                    <Send size={17} />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Info & Map */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Contact info card */}
            <div className="bg-white/[0.03] border border-white/[0.07] rounded-3xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Contact Info</h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 flex items-center justify-center text-[#60a5fa] shrink-0 border border-[#2563EB]/20">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-white/45 text-xs font-semibold uppercase tracking-wider mb-1">Phone</p>
                    <a href="tel:+923119651402" className="text-white font-semibold text-lg hover:text-[#60a5fa] transition-colors">
                      +92 311 9651402
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#22C55E]/15 flex items-center justify-center text-[#4ade80] shrink-0 border border-[#22C55E]/20">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-white/45 text-xs font-semibold uppercase tracking-wider mb-1">Location</p>
                    <p className="text-white font-medium leading-snug">
                      Green Acres Town,
                      <br />
                      Mardan, Khyber Pakhtunkhwa
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/[0.06]">
                <div className="flex flex-col gap-2">
                  <p className="text-white/45 text-xs font-semibold uppercase tracking-wider">Academy Hours</p>
                  <p className="text-white/75 text-sm">Monday – Saturday: 8:00 AM – 8:00 PM</p>
                  <p className="text-white/75 text-sm">Sunday: By appointment</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="flex-grow min-h-[220px] rounded-3xl overflow-hidden border border-white/[0.07] shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105437.89308119864!2d71.95679951662991!3d34.198944510078864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38decabecf1906a5%3A0xc39f20e408ec21ba!2sMardan%2C%20Khyber%20Pakhtunkhwa%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(92%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BCA Location — Mardan, Pakistan"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
