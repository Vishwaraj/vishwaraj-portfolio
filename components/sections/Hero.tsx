"use client";

import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section id="about" className="flex flex-col items-center justify-center text-center min-h-screen pt-24 mb-16">
      {/* Avatar */}
      <motion.div {...fadeUp(0)} className="mb-8">
        <div className="w-28 h-28 rounded-full border-4 border-white shadow-lg overflow-hidden bg-zinc-200 flex items-center justify-center">
          {/* Replace with your photo later:
              <img src="/photo.jpg" alt="Vishwaraj Kamble" className="w-full h-full object-cover" /> */}
          <span className="text-2xl font-bold text-zinc-400">VK</span>
        </div>
      </motion.div>

      {/* Headline */}
      <motion.h1
        {...fadeUp(0.1)}
        className="text-[clamp(28px,5vw,60px)] font-bold leading-[1.15] tracking-[-0.03em] text-zinc-900 max-w-3xl mb-4"
      >
        Building scalable backends and reliable systems.
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        {...fadeUp(0.2)}
        className="text-xl font-medium text-zinc-500 tracking-tight mb-10"
      >
        Vishwaraj Kamble — Backend / Full Stack Engineer
      </motion.p>

      {/* CTAs */}
      <motion.div
        {...fadeUp(0.3)}
        className="flex gap-4 flex-wrap justify-center"
      >
        <a
          href="#projects"
          className="bg-zinc-900 text-white px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-zinc-700 transition-colors duration-200"
        >
          Latest Work
        </a>
        <a
          href="mailto:vishwarajk96@gmail.com"
          className="bg-white border border-zinc-200 text-zinc-900 px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-widest hover:border-zinc-400 transition-colors duration-200"
        >
          Contact
        </a>
      </motion.div>

    </section>
  );
}