import type { Project } from "../utils/types";

/** The full case study of Templatemarket: the first card of "Every project tells a story". */
export const templatemarket: Project = {
  name: "Templatemarket",
  client: "Own product · December 2026",
  impact: "Live, with real payments",
  description:
    "A marketplace of animated Next.js websites. Copy the prompt for free, or buy the full repo and make it yours with one command.",
  url: "https://www.templatemarket.store/en",
  image: "/img/shot-templatemarket.jpg",
  role: "Founder · product, design, full-stack, SEO and go-to-market",
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Three.js",
    "MapLibre",
    "Zod",
    "Supabase",
    "Stripe",
    "Resend",
    "Vercel",
    "Claude Code",
    "Blender",
    "Higgsfield",
  ],
  bullets: [
    "Problem: Most website templates look the same, and a site made from a one-line AI prompt looks generic too. Freelancers and small agencies need a better place to start.",
    "What I did: Designed and built the whole product. The library, the templates, accounts, payments, SEO, analytics and the social launch plan.",
    "Result: Online in two languages with 12 templates, and checkout proven in live mode with a real purchase. Next step: finding the first customers.",
  ],
  figures: [
    { value: "12", label: "templates live, 9 sectors" },
    { value: "60", label: "pages in the sitemap" },
    { value: "2", label: "languages, picked by country" },
    { value: "0", label: "profiling cookies" },
  ],
  story: [
    {
      tag: "Product",
      title: "One idea, turned around halfway",
      text: [
        "It started as an online editor: pick a template, type in your details, export the site. But the people I'm building for already work next to an AI assistant, so filling in a form on my site was one step too many.",
        "I flipped the model. The free tier is the prompt itself: paste it in Claude Code, Cursor or Lovable and you get the base of the interface. The paid tier is the finished repo, with every library configured and a command that customises it with you.",
      ],
      image: {
        src: "/img/tm/premium.jpg",
        alt: "The Premium page with the free, single template and lifetime plans",
      },
      points: [
        {
          title: "Free: the prompt",
          text: "Structure, palette, sample copy and motion, written for plain React and CSS. No maps, payments or external libraries.",
        },
        {
          title: "€9: one repo",
          text: "The complete Next.js project of one template, with library versions locked. One payment, unlimited client sites.",
        },
        {
          title: "€59: lifetime",
          text: "Every template, including the ones still to come. Both are launch prices and are set to double later.",
        },
      ],
    },
    {
      tag: "Design",
      title: "Every template is a business that doesn't exist",
      text: [
        "A template full of placeholder text can't show what it is worth. So each one is a made-up company with its own name, products, copy and one interaction you remember: a scooter that comes apart as you scroll, a room that folds into the next, a marble bust lit by your cursor.",
        "The bar is high on purpose. I pulled five finished templates out of the library because they weren't as good as the others.",
      ],
      gallery: [
        {
          name: "Pedana",
          note: "3D scooter, part by part",
          poster: "/img/tm/pedana.webp",
          video: "/img/tm/pedana.mp4",
        },
        {
          name: "Spigolo",
          note: "A magazine inside a folding room",
          poster: "/img/tm/spigolo.webp",
          video: "/img/tm/spigolo.mp4",
        },
        {
          name: "Penombra",
          note: "Light that follows the cursor",
          poster: "/img/tm/penombra.webp",
          video: "/img/tm/penombra.mp4",
        },
        {
          name: "Altrove",
          note: "Letters that open into a landscape",
          poster: "/img/tm/altrove.webp",
          video: "/img/tm/altrove.mp4",
        },
        {
          name: "Stendardo",
          note: "Exhibitions",
          poster: "/img/tm/stendardo.webp",
        },
        { name: "Mazzo", note: "Photographers", poster: "/img/tm/mazzo.webp" },
        { name: "Orma", note: "Hospitality", poster: "/img/tm/orma.webp" },
        {
          name: "Fuoricampo",
          note: "Film portfolio",
          poster: "/img/tm/fuoricampo.webp",
        },
        {
          name: "Controluce",
          note: "Photo series",
          poster: "/img/tm/controluce.webp",
        },
        { name: "Timone", note: "Dashboard", poster: "/img/tm/timone.webp" },
        {
          name: "Sfoglia Lunga",
          note: "Fresh pasta shop",
          poster: "/img/tm/sfoglia.webp",
        },
        { name: "Nastro", note: "Services", poster: "/img/tm/nastro.webp" },
      ],
    },
    {
      tag: "Architecture",
      title: "A shop where every product is its own codebase",
      text: [
        "Each template lives in the platform's repo as a complete, standalone Next.js project. The site shows it as a live preview, and the same folder is what the customer downloads. What you try is what you get.",
        "I built it with Claude Code as a pair. The product calls, the visual direction and what was good enough to ship stayed with me.",
      ],
      flow: [
        "Template folder",
        "Shared modules",
        "README and guide",
        "/customize command",
        "Zip, streamed",
      ],
      points: [
        {
          title: "One schema, many jobs",
          text: "A Zod schema describes the content of each template. It validates the data, tells the AI which fields to ask about and powers the final check.",
        },
        {
          title: "/customize",
          text: "One command in Claude Code asks about the business, then changes sections, colours, copy, photos and links step by step. Stop, run it again, and it resumes.",
        },
        {
          title: "A check before going live",
          text: "Two scripts ship with every repo. One crops and compresses photos, the other finds leftover sample text, missing translations and lost images.",
        },
        {
          title: "Built around the limits",
          text: "Vercel caps full responses at 4.5 MB, so the zip is assembled on request and streamed in 256 KB chunks.",
        },
        {
          title: "Isolated previews",
          text: "Every preview loads only its own CSS, so a Tailwind template and a hand-written one never touch each other.",
        },
        {
          title: "3D that stays light",
          text: "The scooter was modelled from scratch in Blender and weighs about 1 MB, engine included.",
        },
      ],
    },
    {
      tag: "Payments",
      title: "Stripe, for the day something goes wrong",
      text: [
        "Taking a payment is the easy part. The checkout is built for what comes after: the closed tab, the webhook that arrives twice, the refund and the disputed charge.",
        "I went live with Stripe Managed Payments. Stripe is the seller of record, so it handles VAT and receipts for an extra fee per sale: a fair trade for a one-person product selling abroad.",
      ],
      flow: [
        "Consent",
        "Server sets the price",
        "Stripe Checkout",
        "Webhook or return",
        "Purchase saved once",
        "Download opens",
      ],
      points: [
        {
          title: "Never trust the browser",
          text: "Price and product are decided on the server, webhooks are checked by signature, and the return page asks Stripe for the status instead of reading the URL.",
        },
        {
          title: "No double purchases",
          text: "Webhook and return page can both record a sale. The Stripe session ID is unique in the database, so the second one changes nothing.",
        },
        {
          title: "Lost payments are found",
          text: "Before opening a new checkout, the server looks for paid sessions that never made it back to the site. Nobody pays twice.",
        },
        {
          title: "Refunds close access",
          text: "A full refund or a lost dispute locks the download again, while the record stays for accounting.",
        },
        {
          title: "Consent, on record",
          text: "EU buyers of digital goods can withdraw within 14 days. The waiver is asked before paying and saved with the payment.",
        },
        {
          title: "Accounts on Supabase",
          text: "Google or email sign-in. Row-level security lets people read only their own purchases, and only the server can write them.",
        },
      ],
    },
    {
      tag: "SEO",
      title: "One page for every way people search",
      text: [
        "The home page can't rank for everything. Sector pages answer searches like “travel website template”, and an Inspiration section answers people looking for hero, scroll and 3D examples, using the templates themselves as the examples.",
      ],
      image: {
        src: "/img/tm/inspiration.jpg",
        alt: "The Inspiration page about scroll animations, with videos of the templates",
      },
      points: [
        {
          title: "Two languages, both indexed",
          text: "Visitors from Italy get Italian, everyone else English, and a manual choice always wins. Crawlers are never redirected, so both versions stay on Google.",
        },
        {
          title: "Translated URLs",
          text: "English pages have English addresses, linked to the Italian ones with hreflang. Old addresses redirect permanently.",
        },
        {
          title: "Structured data",
          text: "Product and Offer on each template, plus WebSite, Organization and FAQ on the home, in JSON-LD.",
        },
        {
          title: "Made to be shared",
          text: "Each template has its own 1200 × 630 preview image, title and description for links on social and chat.",
        },
        {
          title: "A sitemap that updates itself",
          text: "It is generated from the template registry, so a new template is listed as soon as it ships. Submitted through Search Console.",
        },
        {
          title: "Pages kept fast",
          text: "Preview videos weigh 0.3 to 1.3 MB and load only when needed. Fonts are self-hosted, with no calls to Google.",
        },
      ],
    },
    {
      tag: "Analytics",
      title: "Measuring what matters, without a cookie banner",
      text: [
        "The number I care about is prompts copied, because that is the first sign the right people arrived. Vercel's free plan counts pages, not custom events. So copying a prompt opens a small thank-you window with its own address, and every copy shows up as a page view.",
      ],
      points: [
        {
          title: "The library ranks itself",
          text: "A download counts 5, a like 3 and a copied prompt 1, with the last 30 days weighing more. The score sets the order, after three spots I choose by hand.",
        },
        {
          title: "Likes without an account",
          text: "One like per browser, tied to a random code that is stored only as a hash.",
        },
        {
          title: "From post to prompt",
          text: "Campaign tags stay with the visit, so I can see which social channel led to a copied prompt. Every other parameter is stripped.",
        },
        {
          title: "Private by default",
          text: "Aggregate statistics, technical cookies only, and a privacy page that lists each one. No consent banner needed.",
        },
      ],
    },
    {
      tag: "Social",
      title: "The templates are the content",
      text: [
        "The launch is starting now, in English, on Instagram, TikTok, Threads and Reddit. The product is visual, so the plan is simple: show a template moving in the first second and talk about the viewer's client, not about me.",
      ],
      points: [
        {
          title: "Two posts to explain it",
          text: "What Templatemarket is and how it works, with a pinned carousel at the top of the Instagram profile.",
        },
        {
          title: "Formats that repeat",
          text: "Showcases, “how it's made”, free prompt against full repo, and behind the scenes with real numbers.",
        },
        {
          title: "Reddit, without selling",
          text: "Share how an effect is built, code included. The product comes up only if someone asks.",
        },
        {
          title: "Judged on prompts, not followers",
          text: "The weekly check is copied prompts, downloads and sales by channel. The formats that bring them stay, the others go.",
        },
      ],
    },
    {
      tag: "Next",
      title: "What comes after launch",
      text: [
        "The product works. Now it has to be found. The next weeks are about the first sales, new templates in the sectors people like most, and custom requests, which already have their own form and prices.",
        "The lesson so far: with AI, writing the code is the quick part. Choosing what to cut, setting the bar and handling the cases nobody demos is where the time goes.",
      ],
    },
  ],
};
