interface SkillPillProps {
  label: string;
}

export default function SkillPill({ label }: SkillPillProps) {
  return <span className="skill-pill bg-zinc-100">{label}</span>;
}