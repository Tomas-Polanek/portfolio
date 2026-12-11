import type { ProjectLanding, ProjectRepo } from "./projects";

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
    explodeBuild: "Rozložit sestavu Raspberry Pi",
    servicesCount: (n: number) =>
      `${n} ${n === 1 ? "služba" : n >= 2 && n <= 4 ? "služby" : "služeb"} v Dockeru`,
    projectsCount: (n: number) =>
      `${n} ${n === 1 ? "projekt" : n >= 2 && n <= 4 ? "projekty" : "projektů"}`,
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
    detail: "Detail projektu",
    allProjects: "Všechny projekty",
    next: "Další projekt",
    stack: "Stack",
    language: "Jazyk",
    repository: "Repozitář",
    privateRepo: "Soukromý repozitář",
    demoData: "Náhled s vymyšlenými ukázkovými daty.",
    why: "Proč jsem to postavil",
    how: "Jak to funguje",
    role: "Moje role",
    items: {
      "my-everything-dashboard": {
        title: "My Everything Dashboard (MED)",
        description:
          "Můj osobní přehled všeho, co provozuji: homelab na Raspberry Pi, nasazené projekty, zařízení a spotřeba AI nástrojů na jedné stránce. Next.js na Vercelu, data v Supabase a stav domácích služeb posílá Pi zevnitř sítě, takže z domova nic nevystavuji do internetu.",
      },
      subly: {
        title: "Subly",
        description:
          "Přehled předplatných, který si je umí najít sám: po připojení Gmailu projde účtenky, navrhne předplatná k potvrzení a před platbou pošle upozornění do telefonu. Next.js a TypeScript nad Postgresem, nasazené na Vercelu se Supabase.",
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
      "The-Fridge-Notebook": {
        title: "The Fridge Notebook",
        description:
          "Napíšeš, co máš v lednici, a Gemini navrhne tři recepty včetně chybějících surovin. Strukturovaný JSON validovaný Pydanticem, CLI i webové rozhraní na FastAPI, historie v SQLite, testy a Docker.",
      },
      knihoteka: {
        title: "Knihotéka",
        description:
          "Čtenářský deník a seznam „Chci číst“ jako PWA, knižní obdoba Filmotéky. Přidání knihy přes Knihovny.cz, Apple Books nebo sken čárového kódu kamerou, průběh čtení ve stranách, kalendář a roční statistiky, import z Goodreads a Kindle. Next.js a TypeScript nad Supabase s RLS, funguje i offline.",
      },
      "hw3-pantry-agent": {
        title: "Pantry Agent",
        description:
          "MCP server, který spravuje domácí zásoby, a k němu agent s vlastní smyčkou nad Gemini function callingem: naplánuje večeře na týden, napíše nákupní seznam jen z chybějících surovin a po uvaření odečte zásoby. Strukturovaný výstup validuje Pydantic proti skutečnému stavu serveru, k tomu testy a PWA rozhraní v Next.js.",
      },
    } satisfies Record<ProjectRepo, { title: string; description: string }>,
    landing: {
      "my-everything-dashboard": {
        why: "Mám homelab, několik nasazených aplikací a víc AI nástrojů a stav každé věci jsem hledal jinde. Chtěl jsem jednu stránku, kde na první pohled vidím, co běží, co potřebuje pozornost a kolik jsem spotřeboval. MED je průsečík toho, co mě baví: Linux a homelab, webový vývoj a AI.",
        how: [
          "Hlavní instance běží na Vercelu, data drží Supabase.",
          "Raspberry Pi sbírá stav domácích služeb (Uptime Kuma, AdGuard, Jellyfin, kontejnery, Watchtower) a každou minutu ho pošle na web. Domácí síť zůstává zavřená.",
          "Sběrač na PC posílá spotřebu a limity AI nástrojů.",
          "Docker čte jen přes read-only proxy, aplikace nikdy nedostane přímý přístup k Dockeru.",
          "Černobílé rozhraní: stav se čte tvarem a výplní, ne barvou. Funguje i jako aplikace na ploše telefonu.",
        ],
        role: "Celý projekt dělám sám: návrh, frontend i backend, nasazení a provoz na vlastním homelabu.",
        privateNote: "Repozitář je soukromý, protože popisuje moji domácí síť a zařízení. Rád ho ukážu při pohovoru.",
      },
      subly: {
        why: "Předplatná se snadno rozutečou a o platbě se člověk dozví až z výpisu. Chtěl jsem je mít pohromadě i s měsíčním součtem a nepřepisovat je ručně, tak jsem nechal aplikaci číst účtenky. Spojuje to, co mě baví: web, automatizaci a práci s cizími API.",
        how: [
          "Ruční přidání funguje i bez Google účtu, Gmail je volitelný.",
          "K Gmailu má aplikace přes OAuth jen čtecí přístup a přístupové tokeny ukládá šifrovaně.",
          "Plánovaný denní sken najde nové účtenky, předplatné se přidá až po mém potvrzení.",
          "Před platbou přijde Web Push upozornění, i na iPhonu jako aplikace na ploše.",
          "Přehled se součty, filtry a exportem do CSV, světlý i tmavý vzhled.",
        ],
        role: "Sám od nápadu po nasazení: datový model, napojení na Gmail API, upozornění a rozhraní.",
        privateNote: "Repozitář je soukromý, protože pracuje s e-maily a platbami. Rád ho ukážu při pohovoru.",
      },
      filmoteka: {
        why: "Chtěl jsem mít přehled, co jsem kdy viděl, kolikrát a jak se mi to líbilo, a nechtěl jsem ho svěřit cizí službě. Filmotéka je můj deník, který používám každý den, a zároveň projekt, na kterém jsem se naučil Supabase a PWA.",
        how: [
          "Deník jako mřížka plakátů nebo seznam, s počtem zhlédnutí a průměrným hodnocením u každého titulu.",
          "Zhlédnutí s přesností na den, měsíc nebo rok, s místem, hodnocením 1–10 a poznámkou, k tomu kalendář a seznam „Chci vidět“.",
          "Data o filmech z TMDB přes Edge Function, takže klíč není v aplikaci.",
          "Každý uživatel vidí jen svá data díky Row Level Security, dokoukané tituly z Jellyfinu se zapíšou samy.",
          "Na iPhonu běží jako aplikace na ploše, bez App Storu.",
        ],
        role: "Celou aplikaci jsem navrhl a napsal sám, včetně databáze, migrací a nasazení na Vercel.",
      },
      knihoteka: {
        why: "Po Filmotéce jsem chtěl stejný deník i pro knihy. Navázal jsem na její základ a naučil se pracovat s více knižními API, kamerou v prohlížeči a offline režimem.",
        how: [
          "Knihu přidám vyhledáním v Knihovnách.cz, Apple Books, Google Books nebo Open Library, případně naskenuji čárový kód kamerou.",
          "Průběh čtení ve stranách i procentech, hodnocení, místo čtení a datum dočtení.",
          "Kalendář, časová osa a roční statistiky přečtených knih a stran.",
          "Import z Goodreads a Kindle s rozpoznáním duplicit.",
          "Funguje offline díky Service Workeru a může sdílet Supabase projekt s Filmotékou.",
        ],
        role: "Sám od průzkumu zdrojů přes návrh až po nasazení, včetně 113 offline testů.",
      },
      "ask-your-pdfs": {
        why: "Chtěl jsem pochopit, jak RAG funguje uvnitř, a ne jen zavolat hotovou knihovnu. Cílem byly odpovědi, kterým jde věřit, protože každá cituje konkrétní stranu.",
        how: [
          "PDF se čte po stránkách a dělí na úryvky, které nikdy nepřekročí hranici strany, takže citace sedí přesně.",
          "Embeddingy ze sentence-transformers se ukládají do Chroma, vyhledává se podle kosinové podobnosti.",
          "Gemini odpovídá jen z nalezených úryvků a cituje ve tvaru [soubor, s. N].",
          "Když odpověď v dokumentech není, aplikace řekne, že neví, a Gemini se při nízké podobnosti vůbec nevolá.",
          "Rozhraní ve Streamlitu.",
        ],
        role: "Samostatný projekt: zpracování dokumentů, vyhledávání, práce s modelem i rozhraní.",
      },
      "Sport-slot": {
        why: "Školní týmový projekt, na kterém si zkoušíme vývoj jako ve firmě: zadání, rozdělení práce, code review a průběžné nasazování.",
        how: [
          "Frontend v Next.js, za ním API gateway a pět mikroslužeb: přihlášení, sportoviště, rezervace, hodnocení a audit.",
          "Data v PostgreSQL na Supabase, frontend na Vercelu, backend na Renderu.",
          "Každý pull request musí projít CI v GitHub Actions (lint, testy, build) a schválením dalšího člena týmu.",
          "API je popsané v OpenAPI a dostupné jako Swagger dokumentace.",
        ],
        role: "Frontend developer v týmu, podílím se i na analýze, plánování a testování.",
      },
      "The-Fridge-Notebook": {
        why: "Často nevím, co uvařit z toho, co zrovna mám. Zároveň jsem si chtěl vyzkoušet, jak spolehlivě dostat z modelu strukturovaná data.",
        how: [
          "Napíšu suroviny a případná omezení (dieta, kuchyně, čas, porce) a Gemini navrhne tři recepty.",
          "Odpověď je strukturovaný JSON validovaný Pydanticem, chybějící suroviny se ještě kontrolují lokálně.",
          "Chybějící suroviny ze všech receptů se spojí do jednoho nákupního seznamu.",
          "Při výpadku nebo chybném JSONu se dotaz zopakuje s rostoucí prodlevou.",
          "CLI i webové rozhraní na FastAPI, oblíbené a historie v SQLite, 27 offline testů a Docker.",
        ],
        role: "Samostatný projekt od návrhu po testy a Docker.",
      },
      "hw3-pantry-agent": {
        why: "Domácí úkol z předmětu AI pro vývojáře, ve kterém jsem si chtěl postavit agenta od základu, bez hotového frameworku, abych viděl, jak smyčka agenta opravdu funguje.",
        how: [
          "MCP server spravuje zásoby: výpis, přidání, odečtení a kontrola množství.",
          "Agent má vlastní smyčku nad Gemini function callingem a nástroje si zjišťuje ze serveru za běhu.",
          "Naplánuje večeře, napíše nákupní seznam jen z chybějících surovin a po uvaření odečte zásoby.",
          "Výsledný plán validuje Pydantic a agent ho ověří proti skutečnému stavu serveru, kterému věří víc než modelu.",
          "Chyby nástrojů vrací modelu k opravě, každý běh zapíše záznam postupu.",
        ],
        role: "Samostatný školní projekt: server, agent, testy i záznamy běhů.",
      },
    } satisfies Partial<Record<ProjectRepo, ProjectLanding>>,
  },
  homelab: {
    title: "Linux & Homelab",
    more: "Celý homelab",
    page: {
      "back": "Zpět na hlavní stránku",
      "stats": [
        {
          "value": "14",
          "label": "kontejnerů"
        },
        {
          "value": "8",
          "label": "Docker Compose projektů"
        },
        {
          "value": "0",
          "label": "otevřených portů na routeru"
        }
      ],
      "layersTitle": "Jak je to postavené",
      "layers": [
        {
          "title": "Hostitel",
          "text": "Raspberry Pi 5 s Debianem 13 na NVMe SSD. Žádné desktopové prostředí, všechno spravuju přes SSH z terminálu.",
          "tags": [
            "Debian 13",
            "ARM64",
            "NVMe SSD",
            "SSH"
          ]
        },
        {
          "title": "Kontejnery",
          "text": "Každá služba má vlastní složku s compose souborem, takže ji jde nezávisle spustit, aktualizovat nebo smazat. Vybrané kontejnery mají limity paměti a CPU a rotované logy.",
          "tags": [
            "Docker",
            "Docker Compose",
            "Portainer"
          ]
        },
        {
          "title": "Síť a přístup",
          "text": "K homelabu se připojuju přes Tailscale postavený na WireGuardu. AdGuard Home dělá DNS pro celou domácí síť a blokuje reklamy. Na routeru není otevřený žádný port.",
          "tags": [
            "Tailscale",
            "WireGuard",
            "AdGuard Home",
            "DNS"
          ]
        },
        {
          "title": "Zabezpečení",
          "text": "Služba, která musí být vidět zvenku, jde přes reverzní proxy Caddy a přihlášení Authelia. Dashboard nečte Docker socket napřímo, ale přes docker-socket-proxy.",
          "tags": [
            "Caddy",
            "Authelia",
            "docker-socket-proxy"
          ]
        },
        {
          "title": "Provoz",
          "text": "Uptime Kuma hlídá dostupnost, Watchtower aktualizuje image a malý kontejner s curl každou minutu posílá stav homelabu do mého dashboardu na webu.",
          "tags": [
            "Uptime Kuma",
            "Watchtower",
            "Vercel"
          ]
        }
      ],
      "containersTitle": "Co v kontejnerech běží",
      "containersNote": "Podle docker ps, prosinec 2026.",
      "own": "vlastní image",
      "containers": [
        {
          "project": "adguard",
          "items": [
            {
              "name": "adguardhome",
              "image": "adguard/adguardhome",
              "text": "DNS server pro domácí síť, blokuje reklamy a trackery."
            }
          ]
        },
        {
          "project": "jellyfin",
          "items": [
            {
              "name": "jellyfin",
              "image": "jellyfin/jellyfin",
              "text": "Media server pro vlastní filmy a seriály."
            }
          ]
        },
        {
          "project": "uptime-kuma",
          "items": [
            {
              "name": "uptime-kuma",
              "image": "louislam/uptime-kuma",
              "text": "Hlídá dostupnost služeb a ukazuje historii výpadků."
            }
          ]
        },
        {
          "project": "portainer",
          "items": [
            {
              "name": "portainer",
              "image": "portainer/portainer-ce",
              "text": "Webová správa kontejnerů, image a volumes."
            }
          ]
        },
        {
          "project": "watchtower",
          "items": [
            {
              "name": "watchtower",
              "image": "beatkind/watchtower",
              "text": "Automaticky aktualizuje kontejnery na nové verze image."
            }
          ]
        },
        {
          "project": "my-everything-dashboard",
          "items": [
            {
              "name": "my-everything-dashboard",
              "image": "",
              "text": "Můj přehled homelabu a AI nástrojů v Next.js."
            },
            {
              "name": "med-claude-collector",
              "image": "",
              "text": "Sbírá data o spotřebě AI pro dashboard."
            },
            {
              "name": "med-docker-proxy",
              "image": "tecnativa/docker-socket-proxy",
              "text": "Dává dashboardu omezený přístup k Docker API."
            },
            {
              "name": "med-homelab-push",
              "image": "curlimages/curl",
              "text": "Každou minutu pošle stav homelabu na webovou verzi dashboardu."
            }
          ]
        },
        {
          "project": "usage-dashboard",
          "items": [
            {
              "name": "usage-dashboard",
              "image": "",
              "text": "Spotřeba tokenů AI modelů, Next.js a SQLite."
            }
          ]
        }
      ]
    },
    intro:
      "Doma provozuji vlastní homelab na Raspberry Pi 5. Spravuji ho čistě z terminálu přes SSH, bez grafického rozhraní – je to moje hřiště pro Linux, sítě a provoz služeb v kontejnerech.",
    specsTitle: "Sestava",
    specs: [
      { icon: "pi" as HomelabIcon, label: "Hardware", value: "Raspberry Pi 5 · 8 GB RAM · 4 jádra" },
      { icon: "os" as HomelabIcon, label: "Systém", value: "Debian 13 (trixie) · ARM64" },
      {
        icon: "storage" as HomelabIcon,
        label: "Úložiště",
        value: "NVMe SSD Samsung 990 PRO 1 TB",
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
    pitch: "Hledáte juniora na stáž, brigádu nebo part-time? Pojďme to probrat.",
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
  history: {
    title: "Historie webu",
    cta: "Jak se tenhle web měnil a co jsem se při tom naučil",
    lead: "Každá verze tohohle webu je kus mojí cesty. Necelý rok od první statické stránky ukazuje, jak rychle se učím nové technologie a jak se přizpůsobím tomu, co projekt zrovna potřebuje.",
    learnedLabel: "Co jsem se naučil",
    back: "Zpět na hlavní stránku",
    link: "Historie webu",
    live: "Otevřít",
    code: "Kód",
    current: "Právě ji vidíš",
    shot: "Snímek verze",
    versions: [
      {
        id: "v1",
        label: "Verze 1",
        date: "Únor 2026",
        title: "První statický web",
        text: "Moje první webová stránka: CV v čistém HTML, CSS a JavaScriptu bez frameworku, nasazené na GitHub Pages. Fialovo-modrý gradient, sekce o mně, dovednosti a projekty a navigace, která se na mobilu sbalí do menu.",
        stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
        learned: "Základy HTML, CSS a JavaScriptu, responzivní rozložení pro mobil a první nasazení webu na internet.",
        image: "/history/v1.webp",
        live: "https://tomas-polanek.github.io/MyWebsite/",
        repo: "MyWebsite",
      },
      {
        id: "v2",
        label: "Verze 2",
        date: "Listopad 2026",
        title: "Bento s matným sklem",
        text: "Přepis do Next.js na vlastní doméně. Dlaždice ve stylu bento s efektem matného skla, boční panel s navigací, projekty načítané z GitHubu, 3D model mého Raspberry Pi a kontaktní formulář. Poprvé česky i anglicky.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "three.js", "Vercel"],
        learned: "Přechod na React, Next.js a TypeScript, práce s GitHub API, 3D grafika v three.js, dvě jazykové verze a vlastní doména na Vercelu.",
        image: "/history/v2.webp",
        live: "",
        repo: "portfolio",
      },
      {
        id: "v3",
        label: "Verze 3",
        date: "Prosinec 2026",
        title: "Jantarové duny",
        text: "Současná verze. Jednodušší rozložení na celou šířku, plovoucí navigace a jantarové vlny v pozadí, které reagují na kurzor. Kobaltový akcent, projekty ve vyskakovacím okně a samostatné stránky pro homelab a historii.",
        stack: ["Next.js", "React Bits", "WebGL", "Tailwind CSS", "Vercel"],
        learned: "WebGL, sladění designu do jednoho stylu a práce s výkonem a přístupností: kontrast, ovládání z klávesnice a ohled na omezený pohyb.",
        image: "/history/v3.webp",
        live: "",
        repo: "portfolio",
      },
    ],
  },
  footer: {
    builtWith: "Postaveno v Next.js a Tailwind CSS",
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
