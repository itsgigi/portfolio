import type { Project } from "../utils/types";

export const showcaseProjects: Project[] = [
  {
    name: "Viewsource",
    description: "Recreations of Awwwards-winning sites, broken down by AI.",
    url: "https://viewsource-tawny.vercel.app/",
    image: "/img/shot-viewsource.jpg",
    stack: ["Next.js", "ChatGPT"],
    bullets: [
      "A growing collection of Awwwards-winning sites I am rebuilding from scratch, published for anyone to study and to use.",
      "Each recreation is fed to an AI that reverse-engineers it into standalone components and the prompts that can be used to recreate them.",
      "Goal: make top-tier web design techniques accessible — instead of just admiring award-winning sites, developers can grab the pieces and prompts behind them.",
    ],
  },
  {
    name: "Mustang Fastback",
    description: "Scroll-driven tribute showcase of the 1968 Ford Mustang Fastback.",
    url: "https://ford-showcase.vercel.app",
    image: "/img/shot-mustang.jpg",
    stack: ["React", "Three.js", "GSAP"],
    bullets: [
      "Cinematic scroll showcase built around the 1968 Ford Mustang Fastback, celebrating the icon with full-bleed photography and cinematic pacing.",
      "Full 3D car model and environment built with React Three Fiber, explorable alongside the scroll-driven story.",
      "React with GSAP ScrollTrigger driving section-by-section reveals — a scroll-first, mobile-friendly presentation.",
      "A love letter to a classic muscle car, built to let its lines and history do the talking.",
    ],
  },
  {
    name: "Rado Anatom",
    description: "Vibecoded interactive showcase of Rado's Anatom skeleton.",
    url: "https://rado-anatom-skeleton.vercel.app/",
    image: "/img/shot-rado.jpg",
    stack: ["React", "GSAP", "ChatGPT", "Higgsfield"],
    bullets: [
      "An interactive scroll-driven showcase of Rado's Anatom skeleton, built in React with GSAP ScrollTrigger. Each section of the page unfolds as the user scrolls, revealing the product in a cinematic, brand-aligned experience.",
      "The entire asset pipeline was AI-powered: visuals generated and refined with Higgsfield AI, copy and ideation handled via ChatGPT, and the codebase built iteratively with Claude Code. What would have taken months a few years ago came together in days.",
      "Vibecoding isn't just pressing enter — it took days of brand research, structure planning, design iterations and hundreds of prompt cycles. The AI does the heavy lifting, but the direction, taste and decisions are still yours.",
      "The biggest takeaway: AI lowers the barrier to entry dramatically, but production readiness — performance, asset optimization, lazy loading, accessibility — still demands real frontend knowledge. The gap between a vibecoded prototype and a shippable product is where that knowledge lives.",
    ],
  },
  {
    name: "Roma Palmares",
    description: "Interactive scroll showcase of 2022 Conference League win.",
    url: "https://roma-palmares.vercel.app",
    image: "/img/shot-roma.jpg",
    stack: ["React", "GSAP"],
    bullets: [
      "Scroll-driven timeline retracing AS Roma's albo d'oro (roll of honor), culminating in the 2022 UEFA Conference League triumph.",
      "Built with React and GSAP ScrollTrigger for cinematic section-by-section reveals as the fan scrolls through the club's history.",
      "A fan project exploring how storytelling and motion design can turn a stats page into an emotional, matchday-style experience.",
    ],
  },
];

export const caseStudies: Project[] = [
  {
    name: "Alessia's Flat",
    client: "Client · short-term rental",
    impact: "+10% direct bookings",
    description: "Booking website and brand refresh for a short-term rental in Milan.",
    url: "https://alessias-flat.vercel.app",
    image: "/img/shot-alessia.jpg",
    stack: ["Next.js", "Hygraph", "Maps API", "Zustand", "EmailJS"],
    bullets: [
      "Problem: the flat depended on booking platforms and their fees, with a site that did not convert.",
      "What I did: rebuilt the site in Next.js with Hygraph as headless CMS, so the owner edits listings without touching code; added maps and nearby points of interest, and a lightweight booking flow.",
      "Result: +10% conversion rate on direct bookings, a stronger brand and more 4–5 star reviews.",
    ],
  },
  {
    name: "Alessandro Scafati",
    client: "Client · actor",
    impact: "+40% monthly visits",
    description: "Portfolio site plus SEO and GEO work so people and AI assistants find the actor.",
    url: "https://www.alessandroscafati.it/",
    image: "/img/shot-scafati.jpg",
    stack: ["React", "Motion", "Hygraph", "SEO / GEO"],
    bullets: [
      "Problem: searches for his name did not lead to his site, and AI assistants knew little about him.",
      "What I did: built the site (showreel, credits filtered by theatre, film and TV, photo gallery), fixed client-side rendering issues, ran a GEO audit, created Wikidata entries and tracked visibility across AI models.",
      "Result: +40% monthly visits, −60% bounce rate, #1 for searches on his name and growing on generic queries.",
    ],
  },
  {
    name: "Content CMS",
    client: "Joivy · 21 properties",
    impact: "3 days → 1–2 hours",
    description: "CMS that automates content and asset publishing for a travel platform.",
    stack: ["React", "TypeScript"],
    bullets: [
      "Problem: moving content and assets for each property and publishing them took about three days of manual work.",
      "What I did: built a CMS that automates asset uploads and the publishing flow.",
      "Result: publishing now takes 1–2 hours. It runs 21 properties and is planned to become the company-wide CMS.",
    ],
  },
  {
    name: "Internal AI assistant",
    client: "H14 · 20 users",
    impact: "~30% time saved",
    description: "RAG assistant over the company's documents, part of a company-wide AI adoption I led.",
    stack: ["LangChain", "Qdrant", "LLM", "SharePoint"],
    bullets: [
      "Problem: people lost time searching for information spread across documents, SharePoint and the web.",
      "What I did: led AI adoption across the company and built a RAG system over 100+ GB of documents in Qdrant, with SharePoint and web as extra sources.",
      "Result: used by 20 people, with about 30% of time saved on targeted search tasks.",
    ],
  },
  {
    name: "Event outreach automation",
    client: "Hotel Olimpia",
    impact: "End-to-end automation",
    description: "Finds events near the hotel, finds the organisers and sends them an offer.",
    stack: ["Web app", "Email automation", "Vercel"],
    bullets: [
      "Problem: an independent hotel had no time to find the events in the area and contact each organiser.",
      "What I did: built a web app that searches for upcoming events within 50 km, identifies the organisers, drafts a personalised email with a discount and sends it from the hotel's inbox, tracking replies.",
      "Result: outreach that used to be skipped now runs on its own and can be extended with new sources.",
    ],
  },
  {
    name: "Days & Nights of Milan",
    client: "Co-founder",
    impact: "4,500+ tickets sold",
    description: "Website and ticket check-in for a community that has run 40 events in Milan.",
    url: "https://days-of-chi.vercel.app/days",
    image: "/img/shot-daysof.jpg",
    stack: ["React", "Hygraph", "Expo"],
    bullets: [
      "Hygraph drives all event content, so new events go live without a deploy.",
      "An offline check-in app (Expo) scans tickets at the door, even without signal.",
      "Result: 40 events in 32 venues, 4,500+ tickets sold and 10k followers on Instagram.",
    ],
  },
  {
    name: "AI Chat Assistant",
    description: "An assistant trained on my work. Ask it anything.",
    stack: ["React", "OpenAI API"],
    isTryable: true,
    bullets: [
      "OpenAI API integration for context-aware conversational responses",
      "Trained on my experience and projects to answer questions about my work",
    ],
  },
];

export const mobileProjects: Project[] = [
  {
    name: "StreetFrames",
    description: "Street-photography app, live on the App Store.",
    storeUrl: "https://apps.apple.com/it/app/streetframes/id6762150521",
    image: "/img/sf_screen.jpg",
  },
  {
    name: "Days of Milan App",
    description: "Restaurants, bars, events and much more to explore in Milan.",
    image: "/img/domapp.jpg",
  },
];

export const eventPhotos = [
  "/img/event3.jpg",
  "/img/event1.jpg",
  "/img/event5.jpg",
  "/img/event2.jpg",
  "/img/event6.jpg",
  "/img/event4.jpg",
];
