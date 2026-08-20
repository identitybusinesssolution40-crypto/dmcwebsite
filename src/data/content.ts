/* ------------------------------------------------------------------ */
/*  OUTLOUD® — site content model                                      */
/* ------------------------------------------------------------------ */

export type Stat = { value: number; prefix?: string; suffix?: string; label: string };

export type Deliverable = { title: string; desc: string };

export type Service = {
  slug: string;
  num: string;
  title: string;
  short: string;
  tagline: string;
  intro: string;
  image: string;
  alt: string;
  deliverables: Deliverable[];
  process: { title: string; desc: string }[];
  stats: Stat[];
  caseStudy: {
    client: string;
    sector: string;
    quote: string;
    author: string;
    results: Stat[];
  };
};

export type Work = {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  image: string;
  services: string[];
  summary: string;
  metrics: Stat[];
  featured?: boolean;
};

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Contact", to: "/contact" },
];

export const CLIENTS = [
  "NovaBank",
  "LoopFit",
  "Atlas Air",
  "Brewly",
  "Marrow",
  "Hexa Studios",
  "Kite & Co",
  "Vantage Labs",
  "Orbitel",
  "Ferrocity",
  "Pollen",
  "Bright Harbour",
];

export const AGENCY_STATS: Stat[] = [
  { value: 240, suffix: "+", label: "Projects shipped since 2016" },
  { value: 120, prefix: "$", suffix: "M", label: "Ad spend under management" },
  { value: 312, suffix: "%", label: "Average ROI lift per client" },
  { value: 18, label: "Industry awards & mentions" },
];

export const SERVICES: Service[] = [
  {
    slug: "development",
    num: "01",
    title: "Development",
    short: "Web & Product",
    tagline: "Websites, stores and products engineered to convert.",
    intro:
      "A beautiful campaign is worthless if the landing page buckles under traffic. Our engineering squad builds blazing-fast websites, e-commerce platforms and web products on modern stacks — scored green on Core Web Vitals, wired for analytics, and tuned so every visit has a path to revenue.",
    image:
      "https://image.qwenlm.ai/generated-images/03d62011-ed61-4454-9873-61d4c7abd5e9/_result.png",
    alt: "Abstract 3D modular blocks forming a circuit structure in cobalt and orange",
    deliverables: [
      { title: "Marketing websites", desc: "Design-led builds in React / Next.js with headless CMS, i18n and pixel-perfect motion." },
      { title: "E-commerce builds", desc: "Shopify Hydrogen, headless commerce and checkout flows engineered for conversion." },
      { title: "Web apps & MVPs", desc: "Product-grade dashboards, portals and MVPs shipped in tight, demo-able sprints." },
      { title: "Performance engineering", desc: "Sub-second loads, 90+ Lighthouse scores and Core Web Vitals that protect your ad quality scores." },
      { title: "Analytics & tracking", desc: "Server-side tagging, GA4, pixel hygiene and event schemas your data team will love." },
      { title: "Care & growth retainers", desc: "Ongoing iteration, A/B test deployment and uptime care after launch." },
    ],
    process: [
      { title: "Audit & scope", desc: "We tear down the current experience and map every drop-off point." },
      { title: "Prototype", desc: "Clickable, data-informed prototypes before a single line of production code." },
      { title: "Build in sprints", desc: "Weekly demos, staging previews and continuous deployment from day one." },
      { title: "Launch & iterate", desc: "We stay on after go-live, running experiments that compound." },
    ],
    stats: [
      { value: 140, suffix: "+", label: "Builds launched" },
      { value: 96, label: "Median Lighthouse score" },
      { value: 2.1, suffix: "×", label: "Avg. conversion uplift" },
    ],
    caseStudy: {
      client: "LoopFit",
      sector: "Fitness tech",
      quote:
        "Outloud rebuilt our app and site in nine weeks. Sign-ups tripled and the funnel finally makes sense. They think like marketers, not just engineers.",
      author: "Maya Reyes — CMO, LoopFit",
      results: [
        { value: 3.2, suffix: "×", label: "Sign-up conversion" },
        { value: 68, suffix: "%", label: "Faster page loads" },
        { value: 9, label: "Weeks to launch" },
      ],
    },
  },
  {
    slug: "seo",
    num: "02",
    title: "SEO",
    short: "Search & Organic",
    tagline: "Own the results page — not just a spot on it.",
    intro:
      "Paid buys you visits; organic buys you trust. We run technical, content and digital-PR programs that turn search into your most profitable channel — compounding month over month while your competitors keep feeding the auction.",
    image:
      "https://image.qwenlm.ai/generated-images/ffd2a4c1-eae7-4711-8650-c52fd275f63e/_result.png",
    alt: "Abstract 3D growth bars with a refracting magnifier sphere in cobalt and orange",
    deliverables: [
      { title: "Technical SEO", desc: "Crawl architecture, indexation control, structured data and render-path fixes." },
      { title: "Keyword & intent mapping", desc: "Revenue-first keyword models tied to margin, not vanity volume." },
      { title: "Content engines", desc: "Editorial systems that ship briefs, drafts and refreshes on autopilot." },
      { title: "Digital PR & links", desc: "Data-led campaigns that earn links from publications your buyers read." },
      { title: "Local & international SEO", desc: "Multi-market hreflang rollouts and local packs that actually convert." },
      { title: "Reporting that reads like a P&L", desc: "Rankings translated into pipeline, revenue and forecast." },
    ],
    process: [
      { title: "Forensic audit", desc: "300+ point crawl, log analysis and competitor gap mapping." },
      { title: "Roadmap", desc: "A prioritised 12-month plan ranked by revenue impact per engineering hour." },
      { title: "Execute in squads", desc: "Technical fixes, content and PR running in parallel tracks." },
      { title: "Compound", desc: "Monthly experiment cycles that stack gains quarter on quarter." },
    ],
    stats: [
      { value: 480, suffix: "%", label: "Avg. organic traffic growth, yr 1" },
      { value: 12, suffix: "K+", label: "Keywords ranked top-3" },
      { value: 38, label: "Markets optimised" },
    ],
    caseStudy: {
      client: "NovaBank",
      sector: "Fintech",
      quote:
        "We went from invisible to owning the category keywords in eight months. Organic is now our cheapest acquisition channel by a mile.",
      author: "Daniel Okafor — Head of Growth, NovaBank",
      results: [
        { value: 412, suffix: "%", label: "Organic growth in 8 months" },
        { value: 57, suffix: "%", label: "Lower cost per acquisition" },
        { value: 210, suffix: "+", label: "Top-3 keywords owned" },
      ],
    },
  },
  {
    slug: "digital-marketing",
    num: "03",
    title: "Digital Marketing",
    short: "Paid & Lifecycle",
    tagline: "Full-funnel campaigns measured in revenue, not reach.",
    intro:
      "We plan, buy and optimise across paid search, paid social, programmatic, email and CRO as one connected system. Creative is tested like a science, budgets move weekly toward what works, and every dollar reports back to the board pack.",
    image:
      "https://image.qwenlm.ai/generated-images/95dd687e-80a3-4b80-be06-6ce80e6d6a0f/_result.png",
    alt: "Abstract 3D megaphone radiating concentric waves in cobalt and orange",
    deliverables: [
      { title: "Paid search & shopping", desc: "Google & Bing accounts rebuilt around margin-aware bidding strategies." },
      { title: "Paid social", desc: "Meta, TikTok and LinkedIn programs with a 30-day creative testing cadence." },
      { title: "Email & lifecycle", desc: "Flows, campaigns and SMS that turn one-time buyers into cohorts." },
      { title: "CRO & experimentation", desc: "Landing pages, pricing tests and UX experiments with statistical honesty." },
      { title: "Attribution & MMM", desc: "Server-side tracking and models that survive a cookieless world." },
      { title: "Creative strategy", desc: "Hooks, angles and UGC pipelines fed straight into the media plan." },
    ],
    process: [
      { title: "Growth audit", desc: "Accounts, tracking, funnel and unit economics dissected in week one." },
      { title: "90-day plan", desc: "Channel mix, budget allocation and a creative testing matrix." },
      { title: "Always-on optimisation", desc: "Weekly budget moves, bid strategy tuning and creative refreshes." },
      { title: "Scale what works", desc: "Winners get budget; losers get autopsies. Compounding, monthly." },
    ],
    stats: [
      { value: 120, prefix: "$", suffix: "M", label: "Ad spend managed" },
      { value: 4.6, suffix: "×", label: "Blended ROAS achieved" },
      { value: 312, suffix: "%", label: "Avg. ROI lift" },
    ],
    caseStudy: {
      client: "Brewly",
      sector: "D2C coffee",
      quote:
        "They rebuilt our paid program from the creative up. ROAS doubled in one quarter and email now prints 30% of revenue on autopilot.",
      author: "Sofia Lindqvist — Founder, Brewly",
      results: [
        { value: 2.4, suffix: "×", label: "ROAS improvement" },
        { value: 30, suffix: "%", label: "Revenue from lifecycle" },
        { value: 41, suffix: "%", label: "Cheaper acquisition" },
      ],
    },
  },
  {
    slug: "video-creatives",
    num: "04",
    title: "Video & Creatives",
    short: "Film & Motion",
    tagline: "Content people finish watching — and remember.",
    intro:
      "Attention is the currency; creative is how you mint it. From brand films and motion identity to always-on social cutdowns, our in-house studio produces work with a point of view — built for the feed, the billboard and everything between.",
    image:
      "https://image.qwenlm.ai/generated-images/eca9d5e3-dbbb-4ba4-a64f-28a3dcd2d557/_result.png",
    alt: "Abstract 3D camera lens prism with floating film frames in cobalt and orange",
    deliverables: [
      { title: "Brand films", desc: "Launch films, manifestos and docs with real direction and real craft." },
      { title: "Performance creative", desc: "Hook-first ad formats, UGC systems and statics built to be tested." },
      { title: "Motion identity", desc: "Logo behaviour, transitions and motion languages that carry across touchpoints." },
      { title: "Social-first content", desc: "9:16 systems, templates and edit cadences for always-on channels." },
      { title: "3D & CGI", desc: "Product renders and impossible shots that stop thumbs mid-scroll." },
      { title: "Post & sound", desc: "Edit, grade, mix and master — delivered in every ratio and locale." },
    ],
    process: [
      { title: "Creative strategy", desc: "Territories, hooks and formats chosen from data, not taste alone." },
      { title: "Pre-production", desc: "Scripts, boards, casting and shot lists locked before the clock starts." },
      { title: "Production", desc: "In-house studio plus a vetted director and crew network worldwide." },
      { title: "Post & flight", desc: "Versioned, ratio-adapted and shipped straight into your media plan." },
    ],
    stats: [
      { value: 850, suffix: "+", label: "Assets produced per year" },
      { value: 62, suffix: "M", label: "Organic views generated" },
      { value: 3.8, suffix: "×", label: "Avg. hook-rate lift" },
    ],
    caseStudy: {
      client: "Hexa Studios",
      sector: "Entertainment",
      quote:
        "The launch film broke their channel record in 48 hours. Outloud is the only agency that brought both the cinema and the metrics.",
      author: "Jonas Keller — Brand Director, Hexa",
      results: [
        { value: 14, suffix: "M", label: "Views in 30 days" },
        { value: 48, suffix: "h", label: "To channel record" },
        { value: 9.2, suffix: "%", label: "Engagement rate" },
      ],
    },
  },
];

export const WORKS: Work[] = [
  {
    id: "loopfit",
    title: "Rebuilding the movement",
    client: "LoopFit",
    category: "development",
    year: "2025",
    image:
      "https://image.qwenlm.ai/generated-images/3823b146-7078-45a9-a1f2-0ce8aef75c9e/_result.png",
    services: ["Development", "CRO", "Analytics"],
    summary:
      "A full product and marketing-site rebuild for a fitness-tech challenger — from design system to deploy pipeline.",
    metrics: [
      { value: 3.2, suffix: "×", label: "Sign-up conversion" },
      { value: 68, suffix: "%", label: "Faster loads" },
    ],
    featured: true,
  },
  {
    id: "novabank",
    title: "Owning the category query",
    client: "NovaBank",
    category: "seo",
    year: "2025",
    image:
      "https://image.qwenlm.ai/generated-images/8feff609-37a8-41ce-b8da-c8db38e965a1/_result.png",
    services: ["SEO", "Content", "Digital PR"],
    summary:
      "An eight-month organic program that took a fintech startup from page five to owning its category.",
    metrics: [
      { value: 412, suffix: "%", label: "Organic growth" },
      { value: 210, suffix: "+", label: "Top-3 keywords" },
    ],
  },
  {
    id: "brewly",
    title: "Turning up the heat",
    client: "Brewly",
    category: "digital-marketing",
    year: "2024",
    image:
      "https://image.qwenlm.ai/generated-images/3d025cc0-460f-479a-a9d2-a824f0db627a/_result.png",
    services: ["Paid Social", "Lifecycle", "Creative"],
    summary:
      "A full-funnel overhaul for a D2C coffee brand — creative engine, media mix and lifecycle in one system.",
    metrics: [
      { value: 2.4, suffix: "×", label: "ROAS" },
      { value: 41, suffix: "%", label: "Cheaper CAC" },
    ],
  },
  {
    id: "atlas",
    title: "Search at 30,000 feet",
    client: "Atlas Air",
    category: "seo",
    year: "2024",
    image:
      "https://image.qwenlm.ai/generated-images/29a67910-583d-436a-bec4-00b48a39921e/_result.png",
    services: ["SEO", "International", "Content"],
    summary:
      "Multi-market SEO across 14 locales for a regional airline — hreflang, local intent and route-level pages.",
    metrics: [
      { value: 289, suffix: "%", label: "Booking traffic" },
      { value: 14, label: "Locales live" },
    ],
  },
  {
    id: "marrow",
    title: "Dressing the feed",
    client: "Marrow",
    category: "development",
    year: "2023",
    image:
      "https://image.qwenlm.ai/generated-images/ab2d79e5-56b7-4fb4-8e49-92b9649d5f50/_result.png",
    services: ["E-commerce", "Art direction", "CRO"],
    summary:
      "A headless fashion storefront with editorial drops, size-fit tooling and a 0.9s time-to-interactive.",
    metrics: [
      { value: 2.7, suffix: "×", label: "Add-to-cart rate" },
      { value: 0.9, suffix: "s", label: "Time to interactive" },
    ],
  },
  {
    id: "hexa",
    title: "A film that broke the channel",
    client: "Hexa Studios",
    category: "video-creatives",
    year: "2025",
    image:
      "https://image.qwenlm.ai/generated-images/7a63e555-000c-495b-b68b-10fdfb469bb4/_result.png",
    services: ["Brand film", "Motion ID", "Social cutdowns"],
    summary:
      "Launch film and motion identity for an entertainment studio — 60s hero plus 22 platform-native cutdowns.",
    metrics: [
      { value: 14, suffix: "M", label: "Views in 30 days" },
      { value: 9.2, suffix: "%", label: "Engagement" },
    ],
  },
];

export const WORK_FILTERS = [
  { label: "All work", value: "all" },
  { label: "Development", value: "development" },
  { label: "SEO", value: "seo" },
  { label: "Digital Marketing", value: "digital-marketing" },
  { label: "Video & Creatives", value: "video-creatives" },
];

export const PROCESS = [
  {
    num: "01",
    title: "Discover",
    desc: "We interrogate your data, market and margins before we touch a keyboard. Workshops, analytics teardown and a competitor autopsy define where the real leverage lives.",
  },
  {
    num: "02",
    title: "Define",
    desc: "A sharp strategy with a point of view: positioning, channel mix, budgets and the two or three bets that will actually move the number that matters.",
  },
  {
    num: "03",
    title: "Build",
    desc: "Design, code, creative and campaigns produced under one roof — so nothing gets lost between the strategy deck and the thing that ships.",
  },
  {
    num: "04",
    title: "Scale",
    desc: "Always-on optimisation: weekly budget moves, creative refreshes, experiment backlogs and reporting that reads like a P&L, not a vanity dashboard.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Outloud is the first agency that talked to us about margin before impressions. Eighteen months in, organic is our cheapest channel and paid finally makes sense.",
    name: "Daniel Okafor",
    role: "Head of Growth, NovaBank",
  },
  {
    quote:
      "They rebuilt our entire funnel — site, ads, email — as one system. The compounding effect showed up in the board deck by month three.",
    name: "Sofia Lindqvist",
    role: "Founder, Brewly",
  },
  {
    quote:
      "Rare mix: real engineering muscle plus genuine creative taste. Our launch film broke the channel record and the site didn't flinch under the traffic.",
    name: "Jonas Keller",
    role: "Brand Director, Hexa Studios",
  },
  {
    quote:
      "Weekly demos, honest reporting, zero fluff. It feels less like hiring an agency and more like adding a senior growth team.",
    name: "Maya Reyes",
    role: "CMO, LoopFit",
  },
];

export const VALUES = [
  {
    icon: "asterisk",
    title: "Loud on purpose",
    desc: "Attention without strategy is noise. Every decibel we add is aimed at a business outcome — we'd rather be unforgettable to 10,000 buyers than vaguely visible to a million.",
    span: "lg:col-span-5",
  },
  {
    icon: "code",
    title: "Built, not assembled",
    desc: "Strategy, creative and engineering live under one roof. No hand-offs, no telephone game, no 'that's not our department'. The people who plan it are the people who ship it.",
    span: "lg:col-span-7",
  },
  {
    icon: "search",
    title: "Numbers or it didn't happen",
    desc: "We report against revenue, not reach. If a channel can't defend its budget in a spreadsheet, it doesn't keep it — sentiment included.",
    span: "lg:col-span-7",
  },
  {
    icon: "megaphone",
    title: "Speed is a weapon",
    desc: "Weekly creative cadences, daily bid moves, same-week experiment deploys. Markets reward the fast — so we built the team to be fast without being sloppy.",
    span: "lg:col-span-5",
  },
];

export const TEAM = [
  { name: "Lena Vogel", role: "Founder / CEO", initials: "LV", fact: "Ex-agency-of-the-year planner. Allergic to vanity metrics." },
  { name: "Marcus Adeyemi", role: "Head of Engineering", initials: "MA", fact: "Ships on Fridays. Zero regrets, 96 Lighthouse." },
  { name: "Priya Nair", role: "SEO Director", initials: "PN", fact: "Reads crawl logs like tarot cards." },
  { name: "Tomás Ferreira", role: "Paid Media Lead", initials: "TF", fact: "Moves budgets before your coffee cools." },
  { name: "Aoife Byrne", role: "Creative Director", initials: "AB", fact: "Storyboarding since before she could walk, allegedly." },
  { name: "Kenji Watanabe", role: "Head of Film", initials: "KW", fact: "Owns more lenses than furniture." },
];

export const TIMELINE = [
  { year: "2016", title: "Three desks, one espresso machine", desc: "Outloud starts as two strategists and a developer doing SEO audits from a Rotterdam co-working space." },
  { year: "2018", title: "First $1M quarter in ad spend", desc: "The paid media practice spins up after three clients ask the same question: 'can you run this too?'" },
  { year: "2021", title: "The studio opens", desc: "An in-house film & motion unit joins — strategy, build and production finally under one roof." },
  { year: "2023", title: "28 people, 38 markets", desc: "International SEO and multi-locale campaigns become half the roster." },
  { year: "2026", title: "Loud and compounding", desc: "240+ projects shipped, $120M managed, and a waitlist we're quietly proud of." },
];

export const AWARDS = [
  { year: "2025", award: "Awwwards — Site of the Day", project: "Marrow storefront" },
  { year: "2025", award: "European Search Awards — Best SEO Campaign", project: "NovaBank" },
  { year: "2024", award: "Webby Nominee — Best Visual Design", project: "LoopFit" },
  { year: "2024", award: "Dutch Digital Awards — Gold", project: "Brewly full-funnel" },
  { year: "2023", award: "Cannes Lions — Shortlist, Film Craft", project: "Hexa Studios launch" },
  { year: "2022", award: "CSS Design Awards — Website of the Year", project: "Outloud.agency" },
];

export const FAQS = [
  {
    q: "How do engagements usually start?",
    a: "With a paid discovery sprint — one to two weeks where we audit your analytics, channels and funnel, then present a prioritised roadmap. You own the roadmap whether or not we end up executing it together.",
  },
  {
    q: "Do you work with in-house teams?",
    a: "Constantly. Roughly half our roster is embedded with internal marketing or product teams — we plug in where the gap is, from overflow engineering to running the whole media plan.",
  },
  {
    q: "What does a typical retainer cost?",
    a: "Growth retainers start at €8K/month for a single discipline and scale with scope. Media budgets are always billed at cost with zero hidden margins — our fee is our fee.",
  },
  {
    q: "How fast can we launch?",
    a: "A landing page system can be live in two weeks; a full site rebuild typically runs six to ten. Paid programs go live inside the first 14 days of engagement, testing from day one.",
  },
  {
    q: "Do you guarantee results?",
    a: "No honest agency guarantees outcomes — markets move. What we do guarantee is cadence, transparency and a team that treats your budget like its own. Our retention rate (92%) is the closest thing to a guarantee we offer.",
  },
  {
    q: "Which industries do you know best?",
    a: "E-commerce, fintech, SaaS, travel and health-tech make up most of the roster — but the discipline transfers. We've also shipped for a brewery, a festival and one very demanding chess club.",
  },
];

export const ENGAGEMENTS = [
  {
    name: "Project",
    best: "Websites, films, one-off builds",
    from: "from €25K",
    includes: ["Fixed scope & timeline", "Dedicated squad", "Weekly demos", "30-day post-launch support"],
  },
  {
    name: "Retainer",
    best: "SEO, paid media, content engines",
    from: "from €8K/mo",
    includes: ["Always-on optimisation", "Monthly strategy reviews", "Slack-level access", "Quarterly deep dives"],
  },
  {
    name: "Growth Partner",
    best: "Full-funnel, embedded team",
    from: "from €20K/mo",
    includes: ["Multi-discipline squad", "Shared KPI targets", "Media at cost, zero margin", "Executive reporting cadence"],
  },
];

export const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X / Twitter", href: "https://x.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
];

export const CONTACT = {
  email: "hello@outloud.agency",
  phone: "+31 10 555 0182",
  address: "Keilestraat 9F, 3029 BP Rotterdam, NL",
  hours: "Mon–Fri, 09:00–18:00 CET",
};

export const BUDGETS = ["< €10K", "€10–25K", "€25–50K", "€50K+", "Not sure yet"];

export function getService(slug: string | undefined) {
  return SERVICES.find((s) => s.slug === slug);
}

export function serviceByCategory(category: string) {
  return getService(category);
}
