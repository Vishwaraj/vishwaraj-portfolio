"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
] as const;

export default function Nav() {
  const [active, setActive] = useState<string>("About");
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`flex items-center justify-between w-full max-w-[760px] px-6 py-3 rounded-full border transition-all duration-300 ${
            scrolled
              ? "bg-white/60 border-zinc-200/40 shadow-lg shadow-black/5"
              : "bg-white/40 border-zinc-200/30 shadow-[0_20px_40px_rgba(0,0,0,0.04)]"
        }`}
        style={{ backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
      >
        <span className="text-base font-bold tracking-tight text-zinc-900">
          Vishwaraj Kamble
        </span>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className={`text-sm font-medium transition-colors duration-200 ${
                active === link.label
                  ? "text-zinc-900 underline underline-offset-4"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="mailto:vishwarajk96@gmail.com"
          className="bg-zinc-900 text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-zinc-700 transition-colors duration-200"
        >
          Contact
        </a>
      </motion.nav>
    </div>
  );
}