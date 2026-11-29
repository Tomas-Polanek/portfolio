import type { ProjectRepo } from "./projects";

export type HomelabIcon =
  | "pi"
  | "os"
  | "storage"
  | "terminal"
  | "docker"
  | "dns"
  | "media"
  | "vpn"
  | "monitoring"
  | "dashboard"
  | "update";

export const cs = {
  meta: {
    title: "Tomáš Polánek | Portfolio",
    description:
      "Student softwarového vývoje v Praze. Webový vývoj, Python, Linux a homelab.",
  },
  nav: {
    sections: "Sekce stránky",
    about: "O mně",
    projects: "Projekty",
    homelab: "Homelab",
    education: "Vzdělání a praxe",
    contact: "Kontakt",
    openMenu: "Otevřít menu",
    closeMenu: "Zavřít menu",
  },
  theme: {
    toggle: "Přepnout světlý / tmavý režim",
  },
  language: {
    switchLabel: "Switch to English",
    switchShort: "EN",
  },
  hero: {
    role: "Student softwarového vývoje",
    lines: [
      "Zaměřuji se na webový vývoj a jsem otevřený novým technologiím a nápadům.",
    ],
  },
  about: {
    title: "O mně",
    paragraphs: [
      "Jsem student softwarového vývoje na **Unicorn University** a zároveň pracuji jako **servisní technik**. Díky tomu mám silný technický základ, samostatnost a zodpovědný přístup k práci.",
      "Mám zkušenosti s **řešením problémů v praxi**, komunikací se zákazníky a prací v technickém prostředí, kde záleží na přesnosti, spolehlivosti a schopnosti reagovat pod tlakem.",
      "Studium beru jako příležitost systematicky rozvíjet své znalosti v oblasti programování, logického myšlení a práce s moderními technologiemi. Zajímá mě především **software development** a propojení teorie s reálným využitím.",
      "Hledám příležitosti, kde se mohu **dál se učit**, růst a postupně přebírat větší odpovědnost.",
    ],
    skillsTitle: "Dovednosti",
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
      "LLM API & RAG",
      "Docker",
      "Linux",
      "Git & GitHub",
    ],
  },
  overview: {
    basedIn: "Žiju v",
    explodeBuild: "Rozložit sestavu Raspberry Pi",
    servicesCount: (n: number) =>
      `${n} ${n === 1 ? "služba" : n >= 2 && n <= 4 ? "služby" : "služeb"} v Dockeru`,
    projectsCount: (n: number) =>
      `${n} ${n === 1 ? "projekt" : n >= 2 && n <= 4 ? "projekty" : "projektů"}`,
    totalStars: "hvězdiček",
    lastPush: "Poslední push",
  },
  projects: {
    title: "Projekty",
    subtitle: "Vybrané projekty z mého GitHubu. Statistiky se aktualizují automaticky.",
    code: "Kód",
    live: "Živě",
    updated: "Aktualizováno",
    stars: "Hvězdičky",
    forkOf: "Fork z",
    allOnGithub: "Všechny projekty na GitHubu",
    screenshot: "náhled aplikace",
    preview: "Náhled",
    closeShot: "Zavřít",
    wip: "Work in progress",
    teamProject: "Týmový školní projekt",
    items: {
      knihoteka: {
        title: "Knihotéka",
        description:
          "Knižní obdoba Filmotéky: soukromý čtenářský deník a seznam „Chci číst“ jako PWA. Sleduje průběh čtení ve stranách, hodnocení, kalendář a roční statistiky; knihy lze přidat vyhledáním (Knihovny.cz, Apple Books), skenem ISBN kamerou nebo importem z Kindle a Goodreads. Next.js a TypeScript nad Supabase s RLS, offline podpora přes Service Worker.",
      },
      "hw3-pantry-agent": {
        title: "Pantry Agent",
        description:
          "Školní úkol z předmětu AI pro vývojáře: MCP server se zásobami ze spižírny a agent s vlastní smyčkou nad Gemini function calling, který naplánuje večeře, vypíše jen chybějící položky a po „uvaření“ upraví zásoby. Strukturované výstupy přes Pydantic, ověření proti stavu MCP serveru a testy. Navíc mobilní PWA v Next.js.",
      },
      "Sport-slot": {
        title: "SportSlot",
        description:
          "Rezervační systém sportovišť, na kterém ve škole pracujeme v týmu: vyhledání sportoviště, výběr termínu, rezervace a hodnocení. Next.js frontend, API gateway a pět mikroslužeb nad PostgreSQL, CI v GitHub Actions s code review přes pull requesty. Moje role: frontend developer, podílím se na analýze, plánování a testování.",
      },
      filmoteka: {
        title: "Filmotéka",
        description:
          "Osobní deník zhlédnutých filmů a seriálů jako PWA: zhlédnutí s datem, místem, hodnocením a poznámkou, kalendář, seznam „Chci vidět“ a vyhledávání podle názvu, herce či režiséra. Next.js a TypeScript nad Supabase (Postgres s RLS, Edge Functions), data o titulech z TMDB, volitelná synchronizace z Jellyfinu.",
      },
      "ask-your-pdfs": {
        title: "Ask Your PDFs",
        description:
          "RAG aplikace, která načte složku PDF a odpovídá na otázky s citacemi konkrétních stran. Text dělí po stránkách, ukládá embeddingy do Chroma a odpověď generuje Gemini jen z nalezených úryvků.",
      },
      "Jicin-parcel-map": {
        title: "Mapa parcel – Jičín",
        description:
          "Webová mapa 17 723 katastrálních parcel z otevřených dat ČÚZK. Data jednorázově importuji do SQLite, tisíce polygonů vykresluje Leaflet do canvasu kvůli plynulosti a každé technické rozhodnutí – včetně volby technologií – je v repozitáři zdokumentované.",
      },
      "The-Fridge-Notebook": {
        title: "The Fridge Notebook",
        description:
          "Napíšeš, co máš v lednici, a Gemini navrhne tři recepty včetně chybějících surovin. Strukturovaný JSON validovaný Pydanticem, CLI i webové rozhraní na FastAPI, historie v SQLite, testy a Docker.",
      },
      SleepTrack: {
        title: "SleepTrack",
        description:
          "Webová aplikace pro sledování spánku – záznamy, kalendář a statistiky. Frontend v Reactu s Vite a Tailwindem, backend v Node.js s Express a validací přes AJV.",
      },
      "DOD-2026": {
        title: "Den otevřených dveří VŠCHT",
        description:
          "Mobilní webová hra pro den otevřených dveří: 10 stanovišť s QR kódy, rozhodování ovlivňující skóre, přehled pro organizátory a žebříček na projektor. Body počítá server, takže nejde podvádět.",
      },
      "Jumping-game-in-python": {
        title: "Jumping Game",
        description:
          "Můj první krok v Pythonu – jednoduchá skákací hra v pygame-ce s pohybem, gravitací a kolizemi s okraji okna.",
      },
    } satisfies Record<ProjectRepo, { title: string; description: string }>,
  },
  homelab: {
    title: "Linux & Homelab",
    intro:
      "Doma provozuji vlastní homelab na Raspberry Pi 5. Spravuji ho čistě z terminálu přes SSH, bez grafického rozhraní – je to moje hřiště pro Linux, sítě a provoz služeb v kontejnerech.",
    specsTitle: "Sestava",
    specs: [
      { icon: "pi" as HomelabIcon, label: "Hardware", value: "Raspberry Pi 5 · 8 GB RAM · 4 jádra" },
      { icon: "os" as HomelabIcon, label: "Systém", value: "Debian 13 (trixie) · ARM64" },
      {
        icon: "storage" as HomelabIcon,
        label: "Úložiště",
        value: "NVMe SSD Samsung 990 PRO 1 TB · microSD 32 GB (systém)",
      },
      { icon: "terminal" as HomelabIcon, label: "Správa", value: "Headless, jen SSH a terminál" },
      { icon: "docker" as HomelabIcon, label: "Kontejnery", value: "Docker" },
    ],
    servicesTitle: "Co na něm běží",
    services: [
      {
        icon: "dns" as HomelabIcon,
        name: "AdGuard Home",
        description: "DNS server, který blokuje reklamy a trackery pro všechna zařízení v domácí síti.",
      },
      {
        icon: "media" as HomelabIcon,
        name: "Jellyfin",
        description: "Media server pro streamování vlastních filmů a seriálů na všechna zařízení.",
      },
      {
        icon: "vpn" as HomelabIcon,
        name: "Tailscale",
        description: "VPN postavená na WireGuardu – k homelabu se bezpečně připojím odkudkoliv, bez otevírání portů na routeru.",
      },
      {
        icon: "monitoring" as HomelabIcon,
        name: "Uptime Kuma",
        description: "Hlídá dostupnost všech služeb a ukazuje historii výpadků.",
      },
      {
        icon: "dashboard" as HomelabIcon,
        name: "Portainer",
        description: "Webové rozhraní pro správu Docker kontejnerů, image a volumes.",
      },
      {
        icon: "update" as HomelabIcon,
        name: "Watchtower",
        description: "Automaticky aktualizuje běžící kontejnery na nové verze image.",
      },
    ],
    learnedTitle: "Co mě to naučilo",
    learned: [
      "Správa Linuxu (Debian) čistě z příkazové řádky",
      "Provoz a aktualizace služeb v Docker kontejnerech",
      "Jak funguje DNS a domácí síť",
      "Bezpečný vzdálený přístup přes WireGuard / Tailscale",
      "Monitoring dostupnosti a řešení výpadků",
    ],
  },
  education: {
    title: "Vzdělání a praxe",
    items: [
      {
        period: "2025 – 2028",
        title: "Softwarový vývoj (Bc.)",
        place: "Unicorn University, Praha",
        status: "Aktivní studium",
      },
      {
        period: "2019 – 2023",
        title: "Elektrotechnika – počítačové projektování (maturita)",
        place: "Střední průmyslová škola a Vyšší odborná škola, Písek",
      },
    ],
    experienceTitle: "Praxe",
    experience: [
      {
        period: "od 2023",
        title: "Servisní technik",
        place: "ENTSOL s.r.o., Praha · hybridně",
      },
    ],
    learningTitle: "Aktuálně se učím",
    learning: [
      "Moderní webový vývoj – React, Next.js a TypeScript",
      "Backend v Node.js a Pythonu",
      "Aplikace nad jazykovými modely (RAG, strukturované výstupy)",
      "Linux, Docker a provoz vlastních služeb",
    ],
  },
  contact: {
    title: "Pojďme se spojit",
    subtitle: "Napiš mi e-mail nebo mě najdi na sítích.",
    email: { title: "E-mail", eyebrow: "Nejlepší cesta", cta: "Napiš mi e-mail" },
    form: {
      name: "Jméno",
      email: "Tvůj e-mail (kam ti odpovím)",
      message: "Zpráva",
      submit: "Odeslat zprávu",
      sending: "Odesílám…",
      sent: "Díky, zpráva je odeslaná. Ozvu se.",
      error: "Odeslání se nepovedlo. Zkus to znovu, nebo napiš přímo na e-mail.",
    },
    formTitle: "Nebo napiš zprávu sem",
    checklist: {
      title: "Užitečná první zpráva",
      items: [
        "O jakou pozici nebo spolupráci jde (brigáda, stáž, part-time, projekt)",
        "Firma nebo tým a čemu se věnuje",
        "Kontakt a kdy se hodí se spojit",
      ],
      reply: "Odpovídám zpravidla v pracovních dnech.",
    },
    linkedin: { title: "LinkedIn", sub: "Profesní profil" },
    github: { title: "GitHub", sub: "Projekty a kód" },
    instagram: { title: "Instagram", sub: "Osobní" },
  },
  footer: {
    builtWith: "Postaveno v Next.js a Tailwind CSS",
    rights: "Všechna práva vyhrazena.",
    backToTop: "Nahoru",
  },
  notFound: {
    title: "Stránka nenalezena",
    heading: "Tahle stránka se ztratila ve vesmíru",
    text: "Adresa neexistuje nebo byla přesunuta. Zkus to z hlavní stránky.",
    back: "Zpět na hlavní stránku",
  },
};

export type Dictionary = typeof cs;
