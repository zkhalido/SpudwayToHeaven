"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--background)] px-4 sm:px-8 py-20">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-[var(--primary)] rounded-full mix-blend-screen filter blur-[120px] opacity-20"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-[var(--secondary)] rounded-full mix-blend-screen filter blur-[100px] opacity-20"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="flex flex-col gap-6 text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center lg:justify-start gap-3 text-[var(--accent)] font-bold tracking-widest uppercase mb-2"
          >
            <Star className="w-5 h-5 fill-current animate-pulse" />
            <span>Bosphorus Rock Food Truck</span>
            <Sparkles className="w-5 h-5 animate-pulse" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-heading text-6xl sm:text-7xl lg:text-8xl font-black leading-none groovy-text-glow text-white"
          >
            Spudway To <br className="hidden lg:block" /> Heaven
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl sm:text-2xl text-[var(--foreground)] opacity-90 max-w-2xl mx-auto lg:mx-0 mt-4"
          >
            Experience the ultimate cosmic Kumpir-Style Loaded Potatoes and mind-bending Cali Burritos. A stairway of crispy potato wedges leading up to heavily loaded, transcendent flavors.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a href="#menu" className="group relative px-8 py-4 bg-[var(--primary)] text-white font-bold text-lg rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_var(--primary)]">
              <span className="relative z-10">See The Setlist</span>
              <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out"></div>
            </a>
            <a href="#location" className="px-8 py-4 bg-transparent border-2 border-[var(--secondary)] text-[var(--secondary)] font-bold text-lg rounded-full transition-all hover:bg-[var(--secondary)] hover:text-white hover:shadow-[0_0_20px_var(--secondary)]">
              Track the Truck
            </a>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative order-1 lg:order-2 flex justify-center"
        >
          <div className="relative w-full max-w-lg aspect-square">
            {/* Morphing decorative border */}
            <motion.div
              animate={{
                borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "50% 50% 20% 80% / 25% 80% 20% 75%", "30% 70% 70% 30% / 30% 30% 70% 70%"]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)] via-[var(--secondary)] to-[var(--accent)] p-2 shadow-[0_0_50px_rgba(157,78,221,0.5)]"
            >
              <div className="w-full h-full bg-[var(--background)] rounded-[inherit] overflow-hidden relative">
                <Image
                  src="/hero.png"
                  alt="A stairway of crispy potato wedges leading up to a heavenly, glowing Kumpir"
                  fill
                  className="object-cover opacity-90 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/80 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
