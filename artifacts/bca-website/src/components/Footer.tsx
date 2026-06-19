import React from "react";

export function Footer() {
  return (
    <footer className="pt-16 pb-8 bg-[#0B1220] border-t border-white/10 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div>
            <a href="#home" className="text-3xl font-heading font-extrabold text-white tracking-tighter block mb-4">
              BCA<span className="text-secondary">.</span>
            </a>
            <p className="text-white/60 font-light mb-6 max-w-sm">
              Brilliant Coaching Academy & Spoken English. Your gateway to international-quality English fluency and academic success.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-white/60 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#courses" className="text-white/60 hover:text-primary transition-colors">Our Programs</a></li>
              <li><a href="#spoken-english" className="text-white/60 hover:text-primary transition-colors">Spoken English</a></li>
              <li><a href="#gallery" className="text-white/60 hover:text-primary transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-3">
              <li className="text-white/60 font-light">Green Acres Town, Mardan, Pakistan</li>
              <li className="text-white/60 font-light">+92 311 9651402</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} BCA. All Rights Reserved.
          </p>
          <div className="text-white/40 text-sm">
            Designed for Excellence
          </div>
        </div>
      </div>
    </footer>
  );
}
