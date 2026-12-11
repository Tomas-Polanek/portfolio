/** Glyphs for the top-left corner of a project card (drawn in src/components/icons.tsx). */
export const projectIcons = ["pdf", "calendar", "fridge", "moon", "map", "qr", "game", "code"] as const;

export type ProjectIcon = (typeof projectIcons)[number];

type ProjectEntry = {
  repo: string;
  icon: ProjectIcon;
  tags: readonly string[];
  /** GitHub owner when the repo isn't under site.githubUser (e.g. a team organisation). */
  owner?: string;
  /** Team project still in development: "Work in progress" badge + "team school project" line. */
  teamInProgress?: boolean;
  /** Private repository: no code link, no GitHub stats, "Private repository" badge and a landing page. */
  private?: boolean;
};

/** Landing-page texts of a private project (per language in cs.ts / en.ts under `projects.landing`). */
/** Landing texts of a project's detail (why / how / role); `privateNote` only for a private one. */
export type ProjectLanding = { why: string; how: readonly string[]; role: string; privateNote?: string };

/**
 * Curated GitHub repositories, in display order (shown before repositories opted in with the
 * `portfolio` topic, see src/lib/projects.ts). Stars, language, last update, fork origin and live
 * URL come from the GitHub API; titles and descriptions per language live in cs.ts / en.ts under
 * `projects.items`.
 */
const list = [
  {
    repo: "filmoteka",
    icon: "code",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "PWA", "TMDB API"],
  },
  {
    repo: "knihoteka",
    icon: "code",
    tags: ["Next.js", "TypeScript", "Supabase", "PWA", "Knihovny.cz API", "Barcode scan"],
  },
  {
    repo: "my-everything-dashboard",
    icon: "code",
    private: true,
    tags: ["Next.js", "TypeScript", "Supabase", "Vercel", "Docker", "Raspberry Pi", "Tailscale"],
  },
  {
    repo: "subly",
    icon: "calendar",
    private: true,
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Gmail API", "OAuth 2.0", "Web Push", "PWA"],
  },
  { repo: "ask-your-pdfs", icon: "pdf", tags: ["Python", "RAG", "ChromaDB", "Gemini", "Streamlit"] },
  {
    repo: "Sport-slot",
    owner: "Sport-slot",
    icon: "calendar",
    teamInProgress: true,
    tags: ["Next.js", "TypeScript", "Microservices", "PostgreSQL", "Prisma", "GitHub Actions"],
  },
  {
    repo: "The-Fridge-Notebook",
    icon: "fridge",
    tags: ["Python", "FastAPI", "Pydantic", "Gemini", "SQLite", "Docker"],
  },
  {
    repo: "hw3-pantry-agent",
    icon: "calendar",
    tags: ["Python", "MCP", "Gemini", "AI agent", "Pydantic", "Next.js"],
  },
] as const satisfies readonly ProjectEntry[];

export type ProjectRepo = (typeof list)[number]["repo"];

/** Widened so optional fields (owner, teamInProgress, private) can be read on every entry. */
export const projects: readonly (ProjectEntry & { repo: ProjectRepo })[] = list;

/** Screenshots in public/projects/, opened from the card's "Preview" button. */
export const projectImages: Partial<Record<ProjectRepo, string>> = {
  filmoteka: "https://raw.githubusercontent.com/Tomas-Polanek/filmoteka/main/docs/screenshots/desktop-denik.webp",
  knihoteka: "https://raw.githubusercontent.com/Tomas-Polanek/knihoteka/main/docs/screenshots/desktop-knihovna.webp",
  "Sport-slot": "/projects/Sport-slot.webp",
  "The-Fridge-Notebook": "/projects/The-Fridge-Notebook.webp",
  // Private projects: screenshots of a local copy with made-up demo data.
  "my-everything-dashboard": "/projects/my-everything-dashboard.webp",
  subly: "/projects/subly.webp",
};

/** More screenshots shown as a gallery under the main one on the project's page. */
export const projectGallery: Partial<Record<ProjectRepo, readonly string[]>> = {
  "my-everything-dashboard": [
    "/projects/my-everything-dashboard-deployments.webp",
    "/projects/my-everything-dashboard-usage.webp",
    "/projects/my-everything-dashboard-phone.webp",
  ],
};
