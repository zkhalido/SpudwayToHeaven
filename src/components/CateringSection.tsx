"use client";

import { motion } from "framer-motion";
import { Send, Music } from "lucide-react";

export default function CateringSection() {
  return (
    <section id="catering" className="relative py-24 px-4 sm:px-8 bg-[#170c22] overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--primary)] rounded-full mix-blend-screen filter blur-[150px] opacity-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--accent)] rounded-full mix-blend-screen filter blur-[150px] opacity-10"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center p-4 bg-white/5 rounded-full mb-6 border border-white/10 text-[var(--primary)]">
            <Music className="w-8 h-8" />
          </div>
          <h2 className="font-heading text-5xl sm:text-6xl font-bold text-white mb-6">
            Backstage Passes
          </h2>
          <p className="text-xl text-[var(--foreground)] opacity-80">
            Want us at your next cosmic gathering? Book the Spudway To Heaven food truck for private catering and events.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-black/40 backdrop-blur-xl p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden"
          onSubmit={(e) => e.preventDefault()}
        >
          {/* Subtle noise inside form */}
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-bold text-[var(--accent)] uppercase tracking-wider">Your Name / Band Name</label>
              <input 
                type="text" 
                id="name" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all"
                placeholder="Ziggy Stardust"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-bold text-[var(--accent)] uppercase tracking-wider">Comms Link (Email)</label>
              <input 
                type="email" 
                id="email" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all"
                placeholder="ziggy@mars.com"
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="event" className="text-sm font-bold text-[var(--accent)] uppercase tracking-wider">Event Details & Coordinates</label>
              <textarea 
                id="event" 
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all resize-none"
                placeholder="Tell us about the gig. Date, time, location, expected crowd size..."
              ></textarea>
            </div>
            
            <div className="sm:col-span-2 flex justify-center mt-4">
              <button 
                type="button"
                className="group relative px-10 py-4 bg-transparent border-2 border-[var(--primary)] text-[var(--primary)] font-bold text-lg rounded-full overflow-hidden transition-all hover:text-white"
              >
                <div className="absolute inset-0 bg-[var(--primary)] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-in-out"></div>
                <span className="relative z-10 flex items-center gap-2">
                  Transmit Request <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
