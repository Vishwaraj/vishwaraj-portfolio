import { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    company: "SHURU",
    role: "Product Engineer",
    period: "Jun 2024 — Nov 2025",
    bullets: [
      "Improved PRISM POS + Shopify integration stability from 70% to 99.3% uptime via circuit breaker pattern and failed-request handling overhaul.",
      "Delivered real-time multi-platform e-commerce sync across Shopee, Lazada, and TikTok Shop — ensuring accurate order, customer, and loyalty data flow.",
      "Automated recurring engineering tasks with AI tools, measurably reducing manual dev overhead across the team.",
      "Built loyalty points earning and redemption flows on Shopify with real-time POS sync and live balance validation.",
    ],
  },
  {
    company: "MARQUEE EQUITY",
    role: "Full Stack Engineer",
    period: "Nov 2022 — May 2024",
    bullets: [
      "Built and shipped full-stack features with 99%+ uptime across client-facing and internal tools.",
      "Improved system performance by optimizing PostgreSQL queries, reducing response times by up to 40%.",
      "Developed internal workflow automation tools saving 50+ hours/month for operations teams.",
      "Integrated external APIs and maintained secure OAuth2/JWT authentication, reducing auth errors by ~30%.",
    ],
  },
  {
    company: "TECHBULLS",
    role: "Business Analyst",
    period: "Jan 2021 — Nov 2021",
    bullets: [
      "Prospected for potential clients and gathered software product requirements.",
      "Facilitated communication between clients and the engineering team, translating business needs into clear specifications.",
    ],
  },
];