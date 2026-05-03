"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function LocationSection() {
  return (
    <section id="location" className="relative py-24 px-4 sm:px-8 bg-[var(--background)]">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="font-heading text-5xl sm:text-6xl font-bold text-white mb-6 flex items-center justify-center gap-4">
            <MapPin className="w-12 h-12 text-[var(--accent)] animate-bounce" />
            Track the Truck
          </h2>
          <p className="text-xl text-[var(--foreground)] opacity-80 max-w-2xl mx-auto">
            Find us orbiting the city. Check our live location map below to intercept your next celestial meal.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full aspect-video rounded-3xl overflow-hidden border-4 border-white/10 shadow-[0_0_40px_rgba(0,180,216,0.2)]"
        >
          {/* Google Maps Placeholder */}
          <div className="absolute inset-0 bg-[#2a1b38] flex flex-col items-center justify-center">
            <div className="w-24 h-24 mb-6 relative">
              <div className="absolute inset-0 bg-[var(--accent)] rounded-full animate-ping opacity-20"></div>
              <div className="absolute inset-2 bg-[var(--accent)] rounded-full animate-pulse opacity-40"></div>
              <MapPin className="absolute inset-0 m-auto w-10 h-10 text-white" />
            </div>
            <h3 className="font-heading text-3xl text-white mb-2">Live Map Interface</h3>
            <p className="text-[var(--accent)] text-lg uppercase tracking-widest font-bold">Awaiting Coordinates...</p>
            <div className="mt-8 px-6 py-3 bg-black/40 rounded-full backdrop-blur-md border border-white/10 text-sm">
              <span className="text-gray-400">Current Status:</span> <span className="text-green-400 font-bold ml-2">CRUISING</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
