"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import LoyaltySVG from "@/components/ui/svgs/LoyaltySVG";
import LeadGenSVG from "@/components/ui/svgs/LeadGenSVG";
import JarvisSVG from "@/components/ui/svgs/JarvisSVG";
import { projects } from "@/data/projects";

const svgMap: Record<string, React.ReactNode> = {
  "Loyalty Redemption System": <LoyaltySVG />,
  "Internal Lead Gen Tool": <LeadGenSVG />,
  "Jarvis — Leave Management Bot": <JarvisSVG />,
};

export default function Projects() {
  return (
    <section id="projects" className="mb-32">
      <SectionHeading title="Featured Projects" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`group cursor-pointer ${project.wide ? "lg:col-span-2" : ""}`}
          >
            <div className={`bg-zinc-100 rounded-xl overflow-hidden mb-6 border border-zinc-200/50 flex items-center justify-center p-8 transition-all duration-300 group-hover:border-zinc-300 ${project.wide ? "aspect-[21/9]" : "aspect-[4/3]"}`}>
              {svgMap[project.title]}
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-zinc-900">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-500 mt-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.tags.map((tag) => (
                    <span key={tag} className="skill-pill text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-zinc-400 text-xl mt-1">↗</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}