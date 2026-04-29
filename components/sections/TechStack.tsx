"use client";

import { motion } from "framer-motion";

const STACK = [
  { name: "Python", icon: "devicon-python-plain" },
  { name: "Node.js", icon: "devicon-nodejs-plain" },
  { name: "TypeScript", icon: "devicon-typescript-plain" },
  { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark" },
  { name: "GCP", icon: "devicon-googlecloud-plain" },
  { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
  { name: "Docker", icon: "devicon-docker-plain" },
];

export default function TechStack() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-32"
    >
      <div className="flex flex-wrap justify-center items-center gap-10 md:gap-14">
        {STACK.map((item) => (
          <div
            key={item.name}
            className="flex flex-col items-center gap-2 group cursor-default"
          >
            <i
              className={`${item.icon} text-3xl text-zinc-400 group-hover:text-zinc-700 transition-colors duration-200`}
            />
            <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400 group-hover:text-zinc-600 transition-colors duration-200">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}