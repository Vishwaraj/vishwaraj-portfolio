"use client";

import { motion } from "framer-motion";

export default function Intro() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-xl p-10 border border-zinc-200/80 mb-6"
    >
      <p className="text-[clamp(20px,3vw,36px)] font-semibold leading-tight tracking-[-0.02em] text-zinc-900 max-w-4xl">
        3+ years shipping backend systems that hold up under real load.{" "}
        <span className="text-zinc-400">
          Specialized in Python, Node.js, microservices, and cloud
          infrastructure across AWS and GCP.
        </span>
      </p>
    </motion.section>
  );
}