"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillPill from "@/components/ui/SkillPill";

export default function Skills() {
  return (
    <section id="skills" className="mb-32">
      <SectionHeading title="Skills & Stack" />
      <div className="space-y-6">
        {skillGroups.filter((g) => g.fullWidth).map((group, i) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="bg-white rounded-xl border border-zinc-200/80 p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-5">
              {group.label}
            </p>
            <div className="flex flex-wrap gap-3">
              {group.skills.map((s) => <SkillPill key={s} label={s} />)}
            </div>
          </motion.div>
        ))}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.filter((g) => !g.fullWidth).map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-xl border border-zinc-200/80 p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-5">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((s) => <SkillPill key={s} label={s} />)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}