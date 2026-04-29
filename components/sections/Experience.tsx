"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="mb-32">
      <SectionHeading title="Experience" subtitle="2021 — 2025" />
      <div className="space-y-6">
        {experience.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-xl p-10 border border-zinc-200/80 flex flex-col md:flex-row gap-8"
          >
            <div className="w-full md:w-1/3">
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {exp.company}
              </span>
              <h4 className="text-xl font-semibold tracking-tight mt-2 text-zinc-900">
                {exp.role}
              </h4>
              <p className="text-sm text-zinc-400 mt-1">{exp.period}</p>
            </div>
            <div className="w-full md:w-2/3">
              <ul className="space-y-3 list-disc pl-5">
                {exp.bullets.map((bullet, j) => (
                  <li key={j} className="text-sm text-zinc-500 leading-relaxed">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}