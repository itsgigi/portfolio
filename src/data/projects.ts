import type { Project } from "../utils/types";
import { templatemarket } from "./templatemarket";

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
    description:
      "Scroll-driven tribute showcase of the 1968 Ford Mustang Fastback.",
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
  templatemarket,
  {
    name: "Alessia's Flat",
    client: "Client · short-term rental",
    impact: "+10% direct bookings",
    description:
      "Booking website and brand refresh for a short-term rental in Milan.",
    url: "https://alessias-flat.vercel.app",
    image: "/img/shot-alessia.jpg",
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Hygraph (GraphQL)",
      "Google Maps & Places",
      "Zustand",
      "Framer Motion",
      "Lenis",
      "HeroUI",
      "EmailJS",
    ],
    bullets: [
      "Problem: the flat depended on booking platforms and their fees, with a site that did not convert.",
      "What I did: rebuilt the site in Next.js with Hygraph as headless CMS, so the owner edits listings without touching code; added maps and nearby points of interest, and a lightweight booking flow.",
      "Result: +10% conversion rate on direct bookings, a stronger brand and more 4–5 star reviews.",
    ],
    role: "Design + full-stack · Next.js",
    highlights: [
      {
        title: "Guest check-in portal",
        text: "A private area with a stay guide for each apartment, behind a password with signed session cookies and rate limiting on failed attempts.",
      },
      {
        title: "Places around the flat",
        text: "Server routes call the Google Places API to show restaurants, bars and services near each building, in Italian or English, cached for ten minutes.",
      },
      {
        title: "Two cities, one codebase",
        text: "Milan and Bergamo apartments with a page per flat, a bed-count filter, a Google map with info windows and the booking engine linked per language.",
      },
      {
        title: "Bilingual and CMS-driven",
        text: "Every text, listing and photo comes from Hygraph, with an IT/EN switch kept in a Zustand store, so the owner updates the site without me.",
      },
    ],
  },
  {
    name: "Alessandro Scafati",
    client: "Client · actor",
    impact: "+40% monthly visits",
    description:
      "Portfolio site plus SEO and GEO work so people and AI assistants find the actor.",
    url: "https://www.alessandroscafati.it/",
    image: "/img/shot-scafati.jpg",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Hygraph (GraphQL)",
      "React Query",
      "GSAP",
      "Framer Motion",
      "Lenis",
      "Puppeteer",
      "Vercel",
    ],
    bullets: [
      "Problem: searches for his name did not lead to his site, and AI assistants knew little about him.",
      "What I did: built the site (showreel, credits filtered by theatre, film and TV, photo gallery), fixed client-side rendering issues, ran a GEO audit, created Wikidata entries and tracked visibility across AI models.",
      "Result: +40% monthly visits, −60% bounce rate, #1 for searches on his name and growing on generic queries.",
    ],
    role: "Design + development + SEO/GEO",
    highlights: [
      {
        title: "Prerendering for crawlers",
        text: "After each build a headless Chrome (Puppeteer) renders every route, events and press pages included, and saves real HTML, so search engines and AI crawlers read the content without running JavaScript.",
      },
      {
        title: "Written for AI assistants",
        text: "An llm.txt file describes who he is and where to find each section, plus JSON-LD structured data (FAQ on the casting page) and a sitemap.",
      },
      {
        title: "A CMS for an actor",
        text: "Bio, showreel, curriculum, photo book, press and events all live in Hygraph and load through GraphQL with React Query caching.",
      },
      {
        title: "Motion with restraint",
        text: "Crossfading hero, scroll-stacked sections, a multi-track timeline for theatre, film and TV, and YouTube embeds that load only when played.",
      },
    ],
  },
  {
    name: "Content CMS",
    client: "Joivy · 21 properties",
    impact: "3 days → 1–2 hours",
    description:
      "CMS that automates content and asset publishing for a travel platform.",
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
    description:
      "RAG assistant over the company's documents, part of a company-wide AI adoption I led.",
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
    description:
      "Finds events near the hotel, finds the organisers and sends them an offer.",
    stack: [
      "n8n",
      "Claude API",
      "Next.js 16",
      "Server Actions",
      "Google Sheets API",
      "Google OAuth",
      "Tailwind 4",
      "Vercel",
    ],
    bullets: [
      "Problem: an independent hotel had no time to find the events in the area and contact each organiser.",
      "What I did: built a web app that searches for upcoming events within 50 km, identifies the organisers, drafts a personalised email with a discount and sends it from the hotel's inbox, tracking replies.",
      "Result: outreach that used to be skipped now runs on its own and can be extended with new sources.",
    ],
    role: "Automation + dashboard · solo build",
    highlights: [
      {
        title: "n8n does the work",
        text: "Workflows search event sources within 50 km, discard what does not fit, find the organisers and have Claude draft a personal email with the hotel's discount.",
      },
      {
        title: "A Google Sheet as the database",
        text: "The dashboard reads and writes the same sheet the workflows use, through the Sheets API and a service account: nothing to sync, and the sheet stays readable.",
      },
      {
        title: "Human in the loop",
        text: "Every draft waits in an approval queue: edit it, approve and send, regenerate or discard. Approvals can be undone until the email leaves.",
      },
      {
        title: "Built for the owner",
        text: "Next.js 16 with Server Actions, Google login limited to approved emails, source management, a lead pipeline with replies and opt-outs, and a demo mode with fake data.",
      },
    ],
  },
  {
    name: "Days & Nights of Milan",
    client: "Co-founder",
    impact: "4,500+ tickets sold",
    description:
      "Website and ticket check-in for a community that has run 40 events in Milan.",
    url: "https://days-of-chi.vercel.app/days",
    image: "/img/shot-daysof.jpg",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Three.js",
      "WebGL shaders",
      "OpenStreetMap data",
      "Tailwind",
      "Lenis",
      "Expo",
    ],
    bullets: [
      "Hygraph drives all event content, so new events go live without a deploy.",
      "An offline check-in app (Expo) scans tickets at the door, even without signal.",
      "Result: 40 events in 32 venues, 4,500+ tickets sold and 10k followers on Instagram.",
    ],
    role: "Co-founder · design + development",
    highlights: [
      {
        title: "A 3D map of Milan",
        text: "The hero is a Three.js scene of the city drawn from OpenStreetMap data, with hand-modelled landmarks (the Duomo's aisles and spire, Bosco Verticale, Arco della Pace) in the brand palette.",
      },
      {
        title: "441 light bulbs",
        text: "The Nights hero photo has its string lights found by scanning the image for bright peaks, so each bulb can glow on its own.",
      },
      {
        title: "A blog that writes itself in",
        text: "Each post is a folder with a JSON file and its photos, picked up at build time by Vite, with drafts kept out of production. Events, partners and stats are typed data, with pages for sponsors and collaborations.",
      },
      {
        title: "From ticket to door",
        text: "An offline check-in app (Expo) scans tickets at the entrance even without signal, and a small tool organises the speed-friending tables.",
      },
    ],
  },
  {
    name: "AI Chat Assistant",
    description: "An assistant trained on my work. Ask it anything.",
    stack: [
      "React",
      "OpenAI API",
      "Vercel Functions",
      "Upstash Redis",
      "Cloudflare Turnstile",
    ],
    isTryable: true,
    bullets: [
      "OpenAI API integration for context-aware conversational responses",
      "Trained on my experience and projects to answer questions about my work",
    ],
    role: "Full-stack · serverless",
    highlights: [
      {
        title: "Locked to one topic",
        text: "A system prompt keeps it on my work and background, and it refuses role changes, code or general questions.",
      },
      {
        title: "Abuse-proof on a budget",
        text: "Upstash Redis rate limits per IP and per day across every serverless instance, Cloudflare Turnstile checks for bots, and an allow-list of origins.",
      },
      {
        title: "Capped by design",
        text: "Short conversations, short messages and a cap on output tokens keep every answer quick and the bill predictable.",
      },
    ],
  },
];

export const mobileProjects: Project[] = [
  {
    name: "StreetFrames",
    description: "Street-photography app, live on the App Store.",
    storeUrl: "https://apps.apple.com/it/app/streetframes/id6762150521",
    image: "/img/sf_screen.jpg",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Firebase",
      "Supabase Storage",
      "React Query",
      "Reanimated",
      "Maps",
    ],
    client: "Own product · iOS",
    impact: "Live on the App Store",
    role: "Product + design + development",
    bullets: [
      "Idea: one place to organise street-photography walks and collect the photos from each one.",
      "What I did: designed and built an iOS app to create photo walks, join them and share the shots in a shared gallery.",
      "Result: published on the App Store.",
    ],
    highlights: [
      {
        title: "Walks in real time",
        text: "Upcoming walks and participants update live through Firestore subscriptions: join, leave and see who is coming.",
      },
      {
        title: "Two backends, one job each",
        text: "Photo metadata and tags live in Firestore, the image bytes in Supabase Storage, resized on the phone before upload.",
      },
      {
        title: "Native feel",
        text: "Expo Router, Reanimated, haptics, blur and maps, with React Query handling cache and refetching.",
      },
    ],
  },
  {
    name: "Days of Milan App",
    description: "Restaurants, bars, events and much more to explore in Milan.",
    image: "/img/domapp.jpg",
    stack: [
      "React Native",
      "Expo Router",
      "TypeScript",
      "Hygraph (GraphQL)",
      "react-native-maps",
      "Clerk",
      "Sentry",
      "Zustand",
      "Skia",
    ],
    client: "Own product · iOS & Android",
    role: "Product + development",
    bullets: [
      "What it is: a guide to restaurants, bars and events in Milan, with a map, curated lists and articles.",
      "Inspire me: pick a zone and a format, and the app proposes where to go.",
    ],
    highlights: [
      {
        title: "A map that scales",
        text: "Places on react-native-maps with marker clustering, and details in a bottom sheet.",
      },
      {
        title: "Production setup",
        text: "Clerk sign-in, Face ID, Sentry crash reports, analytics and native ads, built with EAS.",
      },
      {
        title: "Shared content",
        text: "Places and articles come from a headless CMS through GraphQL, so new content needs no app update.",
      },
    ],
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
