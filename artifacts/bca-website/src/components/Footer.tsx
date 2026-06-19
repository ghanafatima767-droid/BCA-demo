import React from "react";
import { Phone, MapPin, ArrowRight } from "lucide-react";

const quickLinks = [
  { name: "About Us", href: "#about" },
  { name: "Our Programs", href: "#courses" },
  { name: "Spoken English", href: "#spoken-english" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#070e1a]">
      {/* Pre-footer CTA band */}
      <div className="relative z-10 mx-4 md:mx-8 -translate-y-0 overflow-hidden rounded-3xl bg-gradient-to-r from-[#2563EB] to-[#1a4dc7] shadow-[0_0_80px_rgba(37,99,235,0.35)] mb-0">
        <div className="absolute inset-0 mesh-overlay opacity-40" />
        <div className="relative z-10 px-8 md:px-14 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-tight mb-2">
              Ready to transform your English?
            </h3>
            <p className="text-white/70 text-base font-light">
              Enroll today and take the first step toward fluency and confidence.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#1d4ed8] font-bold text-base hover:scale-105 active:scale-95 transition-transform shadow-lg"
          >
            Enroll Now
            <ArrowRight size={18} />
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative z-10 pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <a href="#home" className="flex items-center gap-2.5 mb-5 group w-fit">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#22C55E] flex items-center justify-center shadow-[0_0_16px_rgba(37,99,235,0.4)]">
                  <span className="text-sm font-heading font-black text-white">B</span>
                </div>
                <span className="text-2xl font-heading font-extrabold text-white tracking-tight">
                  BCA<span className="text-[#22C55E]">.</span>
                </span>
              </a>
              <p className="text-white/45 font-light text-sm leading-relaxed max-w-xs mb-6">
                Brilliant Coaching Academy &amp; Spoken English — your gateway to
                international-quality English fluency and academic success in Mardan, Pakistan.
              </p>
              <p className="text-white/25 text-xs font-medium tracking-wide uppercase">
                Learn Skills · Speak Confidently · Succeed Globally
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Quick Links</h4>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-white/45 hover:text-white text-sm font-light transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Get in Touch</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#2563EB]/15 flex items-center justify-center text-[#60a5fa] shrink-0 mt-0.5">
                    <Phone size={13} />
                  </div>
                  <div>
                    <p className="text-white/35 text-xs uppercase tracking-wider mb-0.5">Phone</p>
                    <a href="tel:+923119651402" className="text-white/75 text-sm hover:text-white transition-colors font-medium">
                      +92 311 9651402
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#22C55E]/15 flex items-center justify-center text-[#4ade80] shrink-0 mt-0.5">
                    <MapPin size={13} />
                  </div>
                  <div>
                    <p className="text-white/35 text-xs uppercase tracking-wider mb-0.5">Address</p>
                    <p className="text-white/75 text-sm leading-snug">
                      Green Acres Town,<br />Mardan, Pakistan
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="#contact"
                className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 text-[#60a5fa] text-sm font-semibold hover:bg-[#2563EB]/20 hover:border-[#2563EB]/50 transition-all"
              >
                Send Inquiry
                <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-white/30 text-sm">
              &copy; {new Date().getFullYear()} BCA — Brilliant Coaching Academy. All Rights Reserved.
            </p>
            <p className="text-white/20 text-xs">
              Green Acres Town, Mardan, Pakistan
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
