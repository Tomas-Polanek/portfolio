import type { Dictionary } from "./cs";

export const en: Dictionary = {
  meta: {
    title: "Tomáš Polánek | Portfolio",
    description:
      "Software Development student in Prague. Web development, Python, Linux and homelab.",
  },
  nav: {
    sections: "Page sections",
    about: "About",
    projects: "Projects",
    homelab: "Homelab",
    education: "Education & experience",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  language: {
    switchLabel: "Přepnout do češtiny",
    switchShort: "CZ",
  },
  hero: {
    role: "Software Development student",
    lines: [
      "Focused on web development and open to new technologies and ideas.",
    ],
  },
  about: {
    title: "About me",
    paragraphs: [
      "I'm a Software Development student at **Unicorn University** and I also work as a **service technician**. That gives me a strong technical foundation, independence and a responsible approach to work.",
      "I have hands-on experience **solving problems**, communicating with customers and working in a technical environment where precision, reliability and the ability to react under pressure matter.",
      "I see my studies as a chance to systematically build my knowledge of programming, logical thinking and modern technologies. I'm most interested in **software development** and connecting theory with real-world use.",
      "I'm looking for opportunities where I can **keep learning**, grow and gradually take on more responsibility.",
    ],
    skillsTitle: "Skills",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js & Express",
      "Python",
      "FastAPI",
      "SQLite",
      "HTML & CSS",
      "Tailwind CSS",
      "LLM APIs & RAG",
      "Docker",
      "Linux",
      "Git & GitHub",
    ],
  },
  overview: {
    explodeBuild: "Explode the Raspberry Pi build",
    servicesCount: (n: number) => `${n} ${n === 1 ? "service" : "services"} in Docker`,
    projectsCount: (n: number) => `${n} ${n === 1 ? "project" : "projects"}`,
  },
  projects: {
    title: "Projects",
    subtitle: "Selected projects from my GitHub. Stats update automatically.",
    code: "Code",
    live: "Live",
    updated: "Updated",
    stars: "Stars",
    forkOf: "Fork of",
    allOnGithub: "All projects on GitHub",
    screenshot: "app screenshot",
    preview: "Preview",
    closeShot: "Close",
    wip: "Work in progress",
    teamProject: "Team school project",
    detail: "Project details",
    allProjects: "All projects",
    next: "Next project",
    stack: "Stack",
    language: "Language",
    repository: "Repository",
    privateRepo: "Private repository",
    demoData: "Preview with made-up demo data.",
    why: "Why I built it",
    how: "How it works",
    role: "My role",
    items: {
      "my-everything-dashboard": {
        title: "My Everything Dashboard (MED)",
        description:
          "My personal overview of everything I run: the Raspberry Pi homelab, deployed projects, devices and AI tool usage on one page. Next.js on Vercel, data in Supabase, and the Pi pushes the state of home services from inside the network, so nothing at home is exposed to the internet.",
      },
      subly: {
        title: "Subly",
        description:
          "A subscription tracker that finds them on its own: connect Gmail and it goes through receipts, suggests subscriptions to confirm and sends a phone notification before a payment. Next.js and TypeScript on Postgres, deployed on Vercel with Supabase.",
      },
      "Sport-slot": {
        title: "SportSlot",
        description:
          "A sports venue booking system we build as a team at university: find a venue, pick a time slot, book it and leave a review. Next.js frontend, an API gateway and five microservices on PostgreSQL, with GitHub Actions CI and code review via pull requests. My role: frontend developer, also involved in analysis, planning and testing.",
      },
      filmoteka: {
        title: "Filmotéka",
        description:
          "A personal diary of watched movies and series as a PWA: viewings with date, place, rating and note, a calendar, a “Want to watch” list and search by title, actor or director. Next.js and TypeScript on Supabase (Postgres with RLS, Edge Functions), title data from TMDB, optional sync from Jellyfin.",
      },
      "ask-your-pdfs": {
        title: "Ask Your PDFs",
        description:
          "A RAG app that ingests a folder of PDFs and answers questions with page-level citations. Text is chunked per page, embeddings are stored in Chroma and Gemini answers only from the retrieved passages.",
      },
      "The-Fridge-Notebook": {
        title: "The Fridge Notebook",
        description:
          "Tell it what's in your fridge and Gemini suggests three recipes, including the missing ingredients. Structured JSON validated with Pydantic, a CLI plus a FastAPI web UI, SQLite history, tests and Docker.",
      },
      knihoteka: {
        title: "Knihotéka",
        description:
          "A reading diary and \"Want to read\" list as a PWA, the book counterpart of Filmotéka. Add books via Knihovny.cz, Apple Books or by scanning the barcode with the phone camera, track progress in pages, a calendar and yearly stats, import from Goodreads and Kindle. Next.js and TypeScript on Supabase with RLS, works offline.",
      },
      "hw3-pantry-agent": {
        title: "Pantry Agent",
        description:
          "An MCP server that manages a home pantry, plus an agent with its own loop over Gemini function calling: it plans a week of dinners, writes a shopping list of only the missing items and deducts stock once cooked. Pydantic validates the structured output against the real server state; tests and a Next.js PWA included.",
      },
    },
    landing: {
      "my-everything-dashboard": {
        why: "I run a homelab, several deployed apps and more than one AI tool, and I checked each of them somewhere else. I wanted one page that shows at a glance what is running, what needs attention and how much I have used. MED is where my interests meet: Linux and the homelab, web development and AI.",
        how: [
          "The main instance runs on Vercel, data lives in Supabase.",
          "The Raspberry Pi collects the state of home services (Uptime Kuma, AdGuard, Jellyfin, containers, Watchtower) and pushes it to the web every minute. The home network stays closed.",
          "A collector on my PC sends AI tool usage and limits.",
          "Docker is read only through a read-only proxy; the app never gets direct access to Docker.",
          "Black and white interface: status reads from shape and fill, not colour. Also installable as a phone home-screen app.",
        ],
        role: "I build the whole thing on my own: design, frontend and backend, deployment and running it on my own homelab.",
        privateNote: "The repository is private because it describes my home network and devices. Happy to walk through it in an interview.",
      },
      subly: {
        why: "Subscriptions add up quietly and you only notice a payment on the bank statement. I wanted them in one place with a monthly total, without typing them in by hand, so I let the app read receipts. It joins what I enjoy: the web, automation and working with third-party APIs.",
        how: [
          "Adding a subscription by hand works without a Google account; Gmail is optional.",
          "Gmail access is read-only through OAuth, and access tokens are stored encrypted.",
          "A scheduled daily scan finds new receipts; a subscription is only added after I confirm it.",
          "A Web Push notification arrives before each payment, on iPhone too as a home-screen app.",
          "Overview with totals, filters and CSV export, light and dark theme.",
        ],
        role: "Solo from idea to deployment: data model, Gmail API integration, notifications and interface.",
        privateNote: "The repository is private because it works with e-mails and payments. Happy to walk through it in an interview.",
      },
      filmoteka: {
        why: "I wanted to know what I had watched, how many times and how I liked it, without handing that to someone else's service. Filmotéka is the diary I use every day and the project where I learned Supabase and PWAs.",
        how: [
          "The diary as a poster grid or a list, with the number of views and the average rating for every title.",
          "Views dated to the day, month or year, with place, a 1–10 rating and a note, plus a calendar and a watchlist.",
          "Title data from TMDB through an Edge Function, so the key is not in the app.",
          "Every user sees only their own data thanks to Row Level Security; titles finished in Jellyfin are logged automatically.",
          "On an iPhone it runs as a home-screen app, without the App Store.",
        ],
        role: "I designed and built the whole app myself, including the database, migrations and deployment to Vercel.",
      },
      knihoteka: {
        why: "After Filmotéka I wanted the same diary for books. I built on its base and learned to work with several book APIs, the camera in the browser and offline mode.",
        how: [
          "I add a book by searching Knihovny.cz, Apple Books, Google Books or Open Library, or by scanning its barcode with the camera.",
          "Reading progress in pages and percent, rating, place and the date I finished it.",
          "A calendar, a timeline and yearly statistics of books and pages read.",
          "Import from Goodreads and Kindle with duplicate detection.",
          "Works offline thanks to a Service Worker and can share a Supabase project with Filmotéka.",
        ],
        role: "On my own from researching the sources through design to deployment, including 113 offline tests.",
      },
      "ask-your-pdfs": {
        why: "I wanted to understand how RAG works inside rather than just call a ready-made library. The goal was answers you can trust because each one cites a specific page.",
        how: [
          "PDFs are read page by page and split into chunks that never cross a page boundary, so citations are exact.",
          "Embeddings from sentence-transformers are stored in Chroma and searched by cosine similarity.",
          "Gemini answers only from the retrieved chunks and cites them as [file, p. N].",
          "When the answer is not in the documents the app says it does not know, and with low similarity Gemini is not called at all.",
          "A Streamlit interface.",
        ],
        role: "A solo project: document processing, retrieval, working with the model and the interface.",
      },
      "Sport-slot": {
        why: "A school team project where we practise development the way a company does it: requirements, splitting the work, code review and continuous deployment.",
        how: [
          "A Next.js frontend in front of an API gateway and five microservices: auth, venues, reservations, reviews and audit.",
          "Data in PostgreSQL on Supabase, the frontend on Vercel and the backend on Render.",
          "Every pull request has to pass CI in GitHub Actions (lint, tests, build) and be approved by another team member.",
          "The API is described in OpenAPI and served as Swagger docs.",
        ],
        role: "Frontend developer in the team; I also take part in analysis, planning and testing.",
      },
      "The-Fridge-Notebook": {
        why: "I often don't know what to cook from what I have. I also wanted to see how reliably I can get structured data out of a model.",
        how: [
          "I enter ingredients and optional constraints (diet, cuisine, time, servings) and Gemini suggests three recipes.",
          "The answer is structured JSON validated with Pydantic, and missing ingredients are double-checked locally.",
          "Missing ingredients from all three recipes are merged into one shopping list.",
          "On a failure or malformed JSON the request is retried with growing back-off.",
          "A CLI and a FastAPI web interface, favourites and history in SQLite, 27 offline tests and Docker.",
        ],
        role: "A solo project from design to tests and Docker.",
      },
      "hw3-pantry-agent": {
        why: "Homework for the AI for Software Developers course, where I wanted to build an agent from scratch, without a framework, to see how an agent loop really works.",
        how: [
          "An MCP server manages the pantry: list, add, deduct and check quantity.",
          "The agent runs its own loop over Gemini function calling and discovers the tools from the server at runtime.",
          "It plans dinners, writes a shopping list of only the missing items and deducts the stock after cooking.",
          "Pydantic validates the final plan and the agent checks it against the real server state, which it trusts over the model.",
          "Tool errors go back to the model to fix, and every run writes a trace.",
        ],
        role: "A solo school project: server, agent, tests and run traces.",
      },
    },
  },
  homelab: {
    title: "Linux & Homelab",
    more: "See the whole homelab",
    page: {
      "back": "Back to the home page",
      "stats": [
        {
          "value": "14",
          "label": "containers"
        },
        {
          "value": "8",
          "label": "Docker Compose projects"
        },
        {
          "value": "0",
          "label": "ports open on the router"
        }
      ],
      "layersTitle": "How it is built",
      "layers": [
        {
          "title": "Host",
          "text": "A Raspberry Pi 5 running Debian 13 from an NVMe SSD. No desktop environment: I manage everything over SSH from the terminal.",
          "tags": [
            "Debian 13",
            "ARM64",
            "NVMe SSD",
            "SSH"
          ]
        },
        {
          "title": "Containers",
          "text": "Every service has its own folder with a compose file, so I can start, update or remove it on its own. Selected containers have memory and CPU limits and rotated logs.",
          "tags": [
            "Docker",
            "Docker Compose",
            "Portainer"
          ]
        },
        {
          "title": "Network and access",
          "text": "I reach the homelab through Tailscale, which is built on WireGuard. AdGuard Home serves DNS for the whole home network and blocks ads. No port is open on the router.",
          "tags": [
            "Tailscale",
            "WireGuard",
            "AdGuard Home",
            "DNS"
          ]
        },
        {
          "title": "Security",
          "text": "The one service that has to be reachable from outside goes through a Caddy reverse proxy and an Authelia login. The dashboard reads Docker through docker-socket-proxy instead of the raw socket.",
          "tags": [
            "Caddy",
            "Authelia",
            "docker-socket-proxy"
          ]
        },
        {
          "title": "Operations",
          "text": "Uptime Kuma watches availability, Watchtower updates images, and a small curl container sends the homelab's status to my web dashboard every minute.",
          "tags": [
            "Uptime Kuma",
            "Watchtower",
            "Vercel"
          ]
        }
      ],
      "containersTitle": "What runs in the containers",
      "containersNote": "From docker ps, December 2026.",
      "own": "own image",
      "containers": [
        {
          "project": "adguard",
          "items": [
            {
              "name": "adguardhome",
              "image": "adguard/adguardhome",
              "text": "DNS server for the home network, blocks ads and trackers."
            }
          ]
        },
        {
          "project": "jellyfin",
          "items": [
            {
              "name": "jellyfin",
              "image": "jellyfin/jellyfin",
              "text": "Media server for my own films and series."
            }
          ]
        },
        {
          "project": "uptime-kuma",
          "items": [
            {
              "name": "uptime-kuma",
              "image": "louislam/uptime-kuma",
              "text": "Watches service availability and keeps an outage history."
            }
          ]
        },
        {
          "project": "portainer",
          "items": [
            {
              "name": "portainer",
              "image": "portainer/portainer-ce",
              "text": "Web UI for containers, images and volumes."
            }
          ]
        },
        {
          "project": "watchtower",
          "items": [
            {
              "name": "watchtower",
              "image": "beatkind/watchtower",
              "text": "Updates containers to new image versions automatically."
            }
          ]
        },
        {
          "project": "my-everything-dashboard",
          "items": [
            {
              "name": "my-everything-dashboard",
              "image": "",
              "text": "My overview of the homelab and AI tools, built in Next.js."
            },
            {
              "name": "med-claude-collector",
              "image": "",
              "text": "Collects AI usage data for the dashboard."
            },
            {
              "name": "med-docker-proxy",
              "image": "tecnativa/docker-socket-proxy",
              "text": "Gives the dashboard limited access to the Docker API."
            },
            {
              "name": "med-homelab-push",
              "image": "curlimages/curl",
              "text": "Sends the homelab's status to the web version of the dashboard every minute."
            }
          ]
        },
        {
          "project": "usage-dashboard",
          "items": [
            {
              "name": "usage-dashboard",
              "image": "",
              "text": "Token usage of AI models, Next.js and SQLite."
            }
          ]
        }
      ]
    },
    intro:
      "I run my own homelab on a Raspberry Pi 5 at home. I manage it purely from the terminal over SSH, with no GUI – it's my playground for Linux, networking and running containerised services.",
    specsTitle: "Setup",
    specs: [
      { icon: "pi", label: "Hardware", value: "Raspberry Pi 5 · 8 GB RAM · 4 cores" },
      { icon: "os", label: "OS", value: "Debian 13 (trixie) · ARM64" },
      { icon: "storage", label: "Storage", value: "1 TB Samsung 990 PRO NVMe SSD" },
      { icon: "terminal", label: "Management", value: "Headless, SSH and terminal only" },
      { icon: "docker", label: "Containers", value: "Docker" },
    ],
    servicesTitle: "What it runs",
    services: [
      {
        icon: "dns",
        name: "AdGuard Home",
        description: "A DNS server that blocks ads and trackers for every device on the home network.",
      },
      {
        icon: "media",
        name: "Jellyfin",
        description: "A media server streaming my own movies and shows to every device.",
      },
      {
        icon: "vpn",
        name: "Tailscale",
        description: "A WireGuard-based VPN – I reach the homelab securely from anywhere without opening router ports.",
      },
      {
        icon: "monitoring",
        name: "Uptime Kuma",
        description: "Monitors the availability of every service and keeps an outage history.",
      },
      {
        icon: "dashboard",
        name: "Portainer",
        description: "A web UI for managing Docker containers, images and volumes.",
      },
      {
        icon: "update",
        name: "Watchtower",
        description: "Automatically updates running containers to new image versions.",
      },
    ],
    learnedTitle: "What it taught me",
    learned: [
      "Managing Linux (Debian) purely from the command line",
      "Running and updating services in Docker containers",
      "How DNS and a home network work",
      "Secure remote access with WireGuard / Tailscale",
      "Uptime monitoring and troubleshooting outages",
    ],
  },
  education: {
    title: "Education & experience",
    items: [
      {
        period: "2025 – 2028",
        title: "Software Development (Bachelor's)",
        place: "Unicorn University, Prague",
        status: "Active study",
      },
      {
        period: "2019 – 2023",
        title: "Electrical Engineering – Computer-Aided Design (school-leaving exam)",
        place: "Secondary Technical School and College, Písek",
      },
    ],
    experienceTitle: "Experience",
    experience: [
      {
        period: "since 2023",
        title: "Service technician",
        place: "ENTSOL s.r.o., Prague · hybrid",
      },
    ],
    learningTitle: "Currently learning",
    learning: [
      "Modern web development – React, Next.js and TypeScript",
      "Backend with Node.js and Python",
      "Applications built on language models (RAG, structured outputs)",
      "Linux, Docker and self-hosting",
    ],
  },
  contact: {
    pitch: "Looking for a junior for an internship, a part-time job or a project? Let's talk.",
    title: "Let's connect",
    subtitle: "Send me an email or find me on social media.",
    email: { title: "Email", eyebrow: "Easiest way to reach me", cta: "Write to me by email" },
    form: {
      name: "Name",
      email: "Your email (so I can reply)",
      message: "Message",
      submit: "Send message",
      sending: "Sending…",
      sent: "Thanks, message sent. I'll get back to you.",
      error: "Sending failed. Try again, or write to my email directly.",
    },
    formTitle: "Or send a message here",
    checklist: {
      title: "A useful first message",
      items: [
        "The role or collaboration (part-time job, internship, project)",
        "Your company or team and what it does",
        "How to reach you and when suits you",
      ],
      reply: "I usually reply on working days.",
    },
    linkedin: { title: "LinkedIn", sub: "Professional profile" },
    github: { title: "GitHub", sub: "Projects & code" },
    instagram: { title: "Instagram", sub: "Personal" },
  },
  history: {
    title: "Site history",
    cta: "How this site changed and what I learned along the way",
    lead: "Every version of this site is a step along my way. Less than a year since the first static page, it shows how quickly I pick up new technologies and adapt to what a project needs.",
    learnedLabel: "What I learned",
    back: "Back to the home page",
    link: "Site history",
    live: "Open",
    code: "Code",
    current: "You are looking at it",
    shot: "Screenshot of",
    versions: [
      {
        id: "v1",
        label: "Version 1",
        date: "February 2026",
        title: "First static site",
        text: "My first website: a CV in plain HTML, CSS and JavaScript without a framework, deployed on GitHub Pages. A purple-blue gradient, about, skills and projects sections, and a navigation that collapses into a menu on mobile.",
        stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
        learned: "The basics of HTML, CSS and JavaScript, a responsive layout for mobile and putting a site online for the first time.",
        image: "/history/v1.webp",
        live: "https://tomas-polanek.github.io/MyWebsite/",
        repo: "MyWebsite",
      },
      {
        id: "v2",
        label: "Version 2",
        date: "November 2026",
        title: "Frosted-glass bento",
        text: "A rewrite in Next.js on my own domain. Bento tiles with a frosted-glass look, a side panel with the navigation, projects pulled from GitHub, a 3D model of my Raspberry Pi and a contact form. Czech and English for the first time.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "three.js", "Vercel"],
        learned: "Moving to React, Next.js and TypeScript, working with the GitHub API, 3D graphics in three.js, two languages and my own domain on Vercel.",
        image: "/history/v2.webp",
        live: "",
        repo: "portfolio",
      },
      {
        id: "v3",
        label: "Version 3",
        date: "December 2026",
        title: "Amber dunes",
        text: "The current version. A simpler full-width layout, a floating navigation and amber waves in the background that react to the cursor. A cobalt accent, projects in a popup and separate pages for the homelab and this history.",
        stack: ["Next.js", "React Bits", "WebGL", "Tailwind CSS", "Vercel"],
        learned: "WebGL, pulling the design into one style, and care for performance and accessibility: contrast, keyboard use and respecting reduced motion.",
        image: "/history/v3.webp",
        live: "",
        repo: "portfolio",
      },
    ],
  },
  footer: {
    builtWith: "Built with Next.js and Tailwind CSS",
    backToTop: "Back to top",
  },
  notFound: {
    title: "Page not found",
    heading: "This page got lost in space",
    text: "The address doesn't exist or has moved. Try again from the home page.",
    back: "Back to the home page",
  },
};
