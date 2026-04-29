"use client";

import { motion } from "framer-motion";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
      {services.map((s, i) => (
        <motion.div
          key={s.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white p-8 rounded-xl border border-zinc-200/80 perspective-card"
        >
          <span className="material-symbols-outlined text-3xl mb-6 block text-zinc-900">
            {s.icon}
          </span>
          <h3 className="text-lg font-semibold tracking-tight mb-3">
            {s.title}
          </h3>
          <p className="text-sm text-zinc-500 leading-relaxed">
            {s.description}
          </p>
        </motion.div>
      ))}
    </section>
  );
}