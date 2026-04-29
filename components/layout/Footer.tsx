const FOOTER_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vishwaraj-kamble/", primary: true },
  { label: "GitHub", href: "https://github.com/Vishwaraj", primary: false },
  { label: "Email", href: "mailto:vishwarajk96@gmail.com", primary: false },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/50 py-12">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs uppercase tracking-widest text-zinc-400">
          © 2026 Vishwaraj Kamble
        </p>
        <div className="flex items-center gap-10">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`text-xs uppercase tracking-widest underline underline-offset-4 transition-opacity hover:opacity-60 ${
                link.primary ? "text-zinc-900" : "text-zinc-400 hover:text-zinc-900"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}