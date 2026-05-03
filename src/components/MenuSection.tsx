"use client";

import { motion } from "framer-motion";
import { Flame, Moon, Orbit } from "lucide-react";

const KUMPIR_HITS = [
  {
    name: "The Cosmic Spud",
    price: "$14",
    description: "Our signature Bosphorus rockstar. A supermassive black hole of a potato loaded with galaxy-salted butter, kaşar cheese nebulae, and meteorites of spicy sucuk.",
    icon: <Orbit className="w-6 h-6 text-[var(--accent)]" />
  },
  {
    name: "Stairway to Heaven",
    price: "$16",
    description: "A transcendental experience. Crispy wedges ascending a mountain of Russian salad, neon-pink pickled cabbage, and a stardust sprinkle of sweet corn and black olives.",
    icon: <Moon className="w-6 h-6 text-[var(--secondary)]" />
  },
  {
    name: "Psychedelic Inferno",
    price: "$15",
    description: "Melt your mind and your tastebuds. Infused with jalapeño flares, spicy ezme paste, and a magma-hot drizzle of sriracha over a cheesy core.",
    icon: <Flame className="w-6 h-6 text-[var(--primary)]" />
  }
];

const BURRITO_BALLADS = [
  {
    name: "Midnight Rider",
    price: "$13",
    description: "Wrapped in a stellar tortilla canvas. Packed with slow-roasted beef, cosmic black beans, and a kaleidoscope of roasted peppers.",
  },
  {
    name: "Electric Oasis",
    price: "$12",
    description: "A vegetarian trip to the beyond. Grilled halloumi, roasted eggplant, and a psychedelic swirl of hummus and pomegranate molasses.",
  }
];

export default function MenuSection() {
  return (
    <section id="menu" className="relative py-24 px-4 sm:px-8 bg-[#170c22] z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-heading text-5xl sm:text-7xl font-bold groovy-text-glow text-white mb-6">
            The Setlist
          </h2>
          <p className="text-xl text-[var(--foreground)] opacity-80 max-w-2xl mx-auto">
            Tune in, drop out, and chow down. Our menu is a sonic journey through flavors of the Bosphorus and beyond.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Kumpir Hits */}
          <div>
            <h3 className="font-heading text-4xl text-[var(--primary)] mb-10 border-b-2 border-[var(--primary)]/30 pb-4 inline-block">
              Kumpir-Style Loaded Potatoes
            </h3>
            <div className="flex flex-col gap-8">
              {KUMPIR_HITS.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10 flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <h4 className="font-heading text-2xl font-bold text-white group-hover:text-[var(--primary)] transition-colors">
                        {item.name}
                      </h4>
                    </div>
                    <span className="text-xl font-bold text-[var(--accent)]">{item.price}</span>
                  </div>
                  <p className="relative z-10 text-[var(--foreground)] opacity-80 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Burrito Ballads */}
          <div>
            <h3 className="font-heading text-4xl text-[var(--secondary)] mb-10 border-b-2 border-[var(--secondary)]/30 pb-4 inline-block">
              Cali Burritos
            </h3>
            <div className="flex flex-col gap-8">
              {BURRITO_BALLADS.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-l from-[var(--secondary)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10 flex justify-between items-start mb-2">
                    <h4 className="font-heading text-2xl font-bold text-white group-hover:text-[var(--secondary)] transition-colors">
                      {item.name}
                    </h4>
                    <span className="text-xl font-bold text-[var(--accent)]">{item.price}</span>
                  </div>
                  <p className="relative z-10 text-[var(--foreground)] opacity-80 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
