import { ProjectItem } from "@/types";

export const projects: ProjectItem[] = [
  {
    title: "Loyalty Redemption System",
    description:
      "Real-time loyalty points earning and redemption on Shopify with live POS sync.",
    tags: ["Shopify API", "Node.js", "FastAPI", "Redis"],
    wide: false,
  },
  {
    title: "Internal Lead Gen Tool",
    description:
      "AI-powered lead scoring via OpenAI API with async scraping and background job processing.",
    tags: ["Python", "BullMQ", "OpenAI API", "FastAPI"],
    wide: false,
  },
  {
    title: "Jarvis — Leave Management Bot",
    description:
      "Slack ↔ Zoho People sync service with automated leave request and rejection notifications.",
    tags: ["Node.js", "Slack API", "Zoho People API"],
    wide: true,
  },
];