import type { ProjectRepo } from "./projects";
import { site } from "./site";

/**
 * Where each skill in the Skills loop links: the project that shows it best (checked against the
 * repositories' code), the homelab page, or an outside URL. A skill missing here is not a link.
 */
export const skillLinks: Record<string, { project: ProjectRepo } | { page: "homelab" | "history" } | { url: string }> = {
  JavaScript: { project: "filmoteka" },
  TypeScript: { project: "subly" },
  React: { project: "filmoteka" },
  "Node.js": { project: "Sport-slot" },
  Express: { project: "Sport-slot" },
  Python: { project: "ask-your-pdfs" },
  FastAPI: { project: "The-Fridge-Notebook" },
  SQLite: { project: "The-Fridge-Notebook" },
  HTML5: { page: "history" },
  CSS: { page: "history" },
  "Tailwind CSS": { project: "Sport-slot" },
  Docker: { project: "my-everything-dashboard" },
  Linux: { page: "homelab" },
  Git: { project: "Sport-slot" },
  GitHub: { url: site.links.github },
  "LLM API & RAG": { project: "ask-your-pdfs" },
};
