"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="bg-zinc-900 text-white rounded-xl p-16 md:p-24 text-center"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
        Open to New Opportunities
      </p>
      <h2 className="text-[clamp(28px,4vw,48px)] font-bold leading-tight tracking-[-0.02em] mb-4">
        Let&apos;s build something that matters.
      </h2>
      <p className="text-base text-white/50 mb-10 max-w-md mx-auto leading-relaxed">
        Backend engineer with 3+ years of experience, available for full-time roles.
        Based in Pune, open to remote.
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-4">
        <a
          href="mailto:vishwarajk96@gmail.com"
          className="bg-white text-zinc-900 px-10 py-4 rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-zinc-100 transition-colors duration-200"
        >
          Email Me
        </a>
        <a
          href="https://www.linkedin.com/in/vishwaraj-kamble/"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-white/20 text-white px-10 py-4 rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-white/10 transition-colors duration-200"
        >
          LinkedIn
        </a>
      </div>
    </motion.section>
  );
}