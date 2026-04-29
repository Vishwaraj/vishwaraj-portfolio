import { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "Ruby"],
    fullWidth: true,
  },
  {
    label: "Frameworks & Runtime",
    skills: ["FastAPI", "Node.js", "Nest.js", "Express", "Next.js", "React", "Ruby on Rails"],
    fullWidth: true,
  },
  {
    label: "Cloud & DevOps",
    skills: ["AWS", "GCP", "Docker", "Kubernetes", "GitHub Actions"],
    fullWidth: false,
  },
  {
    label: "Databases & Messaging",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "RabbitMQ", "BullMQ"],
    fullWidth: false,
  },
];