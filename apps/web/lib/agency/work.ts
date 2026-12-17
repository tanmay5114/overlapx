// ============================================================================
// OverlapX portfolio data (Unit 54).
//
// Projects, clients, testimonials and team live here as typed data, read by the
// agency site and the /deck brochure alike. Adding a project = appending to
// PROJECTS; nothing else changes.
//
// If PROJECTS were ever empty, the site would render PREVIEW_SLOTS instead:
// unattributed placeholders with no client name, no metrics and no detail
// page. Never put an invented client or number in this file.
// ============================================================================

// Sections of /work, in display order. Regrouped 2026-12-17 (user request):
// "Fast Cuts" and "Others" held one video each, so they were folded into Hype
// and Motion Graphics, and three sections were added for the new work.
// Old ?style= links still resolve through LEGACY_STYLES below.
export const WORK_CATEGORIES = [
  {
    id: "motion-graphics",
    /** One piece of this style, for titles: "a motion graphics video for R8". */
    noun: "motion graphics video",
    label: "Motion Graphics",
    title: "Motion graphics",
    blurb: "Kinetic type and your real product UI in motion, for launches and announcements.",
  },
  {
    id: "ai",
    noun: "AI film",
    label: "AI Films",
    title: "AI films",
    blurb: "Cinematic AI-generated worlds, characters and product shots at a fraction of a shoot's cost.",
  },
  {
    id: "hype",
    noun: "hype video",
    label: "Hype & Teasers",
    title: "Hype videos and teasers",
    blurb: "Fast, rhythm-driven cuts that make a launch, mainnet or event feel inevitable.",
  },
  {
    id: "founder",
    noun: "founder video",
    label: "Founder Videos",
    title: "Founder videos",
    blurb: "Talking-head footage turned into a story, with captions, motion graphics and B-roll.",
  },
  {
    id: "events-docs",
    noun: "short film",
    label: "Events & Docs",
    title: "Event films and documentaries",
    blurb: "Hackathons, meetups and community stories, cut from real footage and archives.",
  },
  {
    id: "breakdowns",
    noun: "video breakdown",
    label: "Breakdowns",
    title: "Video breakdowns",
    blurb: "Presenter-led explainers with pause-and-point graphics, built to teach one idea at a time.",
  },
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number]["id"];

/** Sections that no longer exist, and where their videos went. */
const LEGACY_STYLES: Record<string, WorkCategory> = {
  "fast-cuts": "hype",
  others: "motion-graphics",
};

export type Aspect = "16:9" | "1:1" | "9:16" | "4:5";

export interface Metric {
  label: string;
  value: string;
}

/**
 * Where portfolio video files live. Defaults to /work-media (public/work-media,
 * kept out of git and synced to the server). Set NEXT_PUBLIC_WORK_MEDIA_BASE to
 * serve the same filenames from a video host instead; nothing else changes.
 */
const MEDIA_BASE = (process.env.NEXT_PUBLIC_WORK_MEDIA_BASE ?? "/work-media").replace(/\/+$/, "");

export interface ProjectVideo {
  /** Full video, played with controls on the project page. */
  src: string;
  /** Short silent loop for grids and the hero timeline. */
  preview?: string;
  /** Full-size still: the project page player and share cards. */
  poster?: string;
  /** 768px WebP of the same still, for the silent loops in grids and the hero. */
  posterSmall?: string;
}

/** Builds the media URLs for a project from its slug (see MEDIA_BASE). */
function media(slug: string): ProjectVideo {
  return {
    src: `${MEDIA_BASE}/${slug}.mp4`,
    preview: `${MEDIA_BASE}/${slug}-preview.mp4`,
    poster: `/work/posters/${slug}.jpg`,
    posterSmall: `/work/posters/sm/${slug}.webp`,
  };
}

export interface Project {
  slug: string;
  title: string;
  /** null when no client is credited (NDA, white-label, or our own piece). */
  client: string | null;
  category: WorkCategory;
  aspect: Aspect;
  year?: number;
  /**
   * When the video first went public (YYYY-MM-DD): the date of its X post,
   * read from the post id, or the day it went up here if it has no post.
   * Google needs it for video results; it is also the sitemap lastmod.
   */
  published: string;
  durationSeconds?: number;
  featured?: boolean;
  video: ProjectVideo | null;
  /** The public post the video ran in, and where. */
  post?: { url: string; platform: "X" | "LinkedIn" };
  objective?: string;
  approach?: string;
  metrics?: Metric[];
  /** When/where the public counts in `metrics` were read. */
  metricsNote?: string;
  /** Featured as the results spotlight on the home page. */
  spotlight?: boolean;
}

/** A placeholder tile shown only while PROJECTS is empty. */
export interface PreviewSlot {
  key: string;
  category: WorkCategory;
  aspect: Aspect;
}

// Order = display order, on the site and inside each /work section: the first
// six fill the hero timeline and the home grid, the first eight the brochure.
// Breakdowns come last. Each covers someone else's launch video, so the copy
// names that brand as the subject and never as a client. Metrics are the public counts on the post, read
// 2026-10-01; they are labelled with that date wherever they render in full.
const COUNTS_NOTE = "Public counts on the post, 1 Oct 2026";

export const PROJECTS: Project[] = [
  {
    slug: "outcome-sports-markets",
    title: "Sports markets go live",
    client: "Outcome",
    category: "hype",
    aspect: "16:9",
    year: 2026,
    published: "2026-09-04",
    durationSeconds: 19,
    featured: true,
    video: media("outcome-sports-markets"),
    post: { url: "https://x.com/Outcomexyz/status/2095861545435545606", platform: "X" },
    objective:
      "Announce Outcome's first sports prediction market, live on Hyperliquid, and get traders in for the Premier League season.",
    approach:
      "A 19-second hype edit that slams real match footage against Outcome's own product UI, with punchy type beats (Trade and earn, Up to $1M in rewards) and a branded sports ticker to close.",
    metrics: [
      { label: "views", value: "127K" },
      { label: "likes", value: "344" },
      { label: "reposts", value: "39" },
      { label: "replies", value: "59" },
    ],
    metricsNote: COUNTS_NOTE,
    spotlight: true,
  },
  {
    slug: "r8-pick-a-side",
    title: "Pick a side",
    client: "R8",
    category: "motion-graphics",
    aspect: "16:9",
    year: 2026,
    published: "2026-11-18",
    durationSeconds: 60,
    featured: true,
    video: media("r8-pick-a-side"),
    objective:
      "Introduce R8, perpetual opinion markets on Solana, where every coin launches with its opposite and the crowd decides which side wins.",
    approach:
      "A 60-second brand film that opens on a cinematic AI scene everyone knows, the \"as a friend\" answer, and turns it into the pitch: new coins only give you a Buy button, R8 gives you a side. Kinetic type and product UI then walk through the mechanic (love it or hate it, one shared pool, no end date, the crowd sets the price) and land on the R8 mark and Pick a side. A voiceover drives it, with the key lines on screen so it still lands on mute.",
  },
  {
    slug: "kunal-shah-story",
    title: "The Kunal Shah story",
    client: null,
    category: "ai",
    aspect: "16:9",
    year: 2026,
    published: "2026-06-26",
    durationSeconds: 123,
    featured: true,
    video: media("kunal-shah-story"),
    post: { url: "https://x.com/TanmayJain5114/status/2070354874907431014", platform: "X" },
    objective:
      "Tell a founder's whole story in two minutes, the week the headlines only covered the ending.",
    approach:
      "An AI-animated short in a warm illustrated style: from a family that went bankrupt overnight in Mumbai, through FreeCharge and CRED, to running WhatsApp. Captions carry the narrative so it works on mute.",
    metrics: [
      { label: "views", value: "110K" },
      { label: "likes", value: "461" },
      { label: "reposts", value: "49" },
      { label: "replies", value: "34" },
    ],
    metricsNote: "Public counts on the post, 2 Oct 2026",
    spotlight: true,
  },
  {
    slug: "1tap-entertainment-finance",
    title: "Entertainment finance is live",
    client: "1tap",
    category: "hype",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-17",
    durationSeconds: 45,
    featured: true,
    video: media("1tap-entertainment-finance"),
    objective:
      "Announce that 1tap is live on Solana: a price chart you can play, one tap at a time.",
    approach:
      "A 45-second launch film in three acts. A masked narrator tells traders why the usual games are stacked against them, the screen cuts to black on \"So what's left?\", and a speaker answers straight to camera with the type moving around them. Then the product takes over: tap where SOL goes next, touch it in five seconds, stake times multiplier. Captions carry every line.",
  },
  {
    slug: "nosana-gpu-rental",
    title: "Out of GPU memory",
    client: "Nosana",
    category: "ai",
    aspect: "16:9",
    year: 2026,
    published: "2026-10-26",
    durationSeconds: 50,
    featured: true,
    video: media("nosana-gpu-rental"),
    objective:
      "Show AI developers what to do when their own GPU runs out of memory mid-training: rent one on Nosana and keep going.",
    approach:
      "A 50-second AI film cut with motion-graphics UI. A late-night training run crashes out of GPU memory, the developer searches for GPU rental, picks an RTX 4090 by the hour on Nosana's marketplace, and the job runs to completion before landing on the Nosana mark.",
  },
  {
    slug: "dune-markets-one-view",
    title: "Every onchain market, one view",
    client: null,
    category: "motion-graphics",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-17",
    durationSeconds: 40,
    featured: true,
    video: media("dune-markets-one-view"),
    objective:
      "Tell the Dune Markets story in 40 seconds: one stock scattered across dozens of onchain markets, then every asset in a single view.",
    approach:
      "A monochrome motion-graphics film with no voiceover. One Palantir card splits into its tokenized versions, the camera pulls back to reveal thousands more, and they all snap together into the Dune Markets dashboard. Oversized numbers and product UI carry the proof (115 NVIDIA markets, 209 for Bitcoin) before it closes on Every onchain market, One view.",
  },
  {
    slug: "klurb-closes-the-gap",
    title: "Klurb closes the gap",
    client: "Klurb",
    category: "motion-graphics",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-17",
    durationSeconds: 29,
    featured: true,
    video: media("klurb-closes-the-gap"),
    objective:
      "Launch Klurb, a trading product that lets you copy top traders in real time or hand the job to an AI agent.",
    approach:
      "A 29-second product film set in Klurb's green gradient. It opens on the problem (every trade starts a clock, everyone else follows late), lets the logo close the gap, then shows the two ways in: live copy trading and a typed request that the Klurb AI researches, trades and keeps watching.",
  },
  {
    slug: "webacy-dd-ai",
    title: "DD AI launch",
    client: "Webacy",
    category: "motion-graphics",
    aspect: "16:9",
    year: 2026,
    published: "2026-09-21",
    durationSeconds: 24,
    featured: true,
    video: media("webacy-dd-ai"),
    post: { url: "https://x.com/mywebacy/status/2102004211043242297", platform: "X" },
    objective: "Launch DD AI, Webacy's onchain analyst that gives AI agents risk judgment, to builders on X.",
    approach:
      "Product UI in motion, a typed prompt that turns into a full risk report, and kinetic type cycling through what agents can now do, all in Webacy's dark gradient look.",
    metrics: [
      { label: "views", value: "5.7K" },
      { label: "replies", value: "13" },
      { label: "likes", value: "21" },
      { label: "reposts", value: "5" },
    ],
    metricsNote: COUNTS_NOTE,
  },
  {
    slug: "1tap-call-whats-next",
    title: "Call what's next",
    client: "1tap",
    category: "hype",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-17",
    durationSeconds: 31,
    featured: true,
    video: media("1tap-call-whats-next"),
    objective:
      "Place 1tap as the next step in how people have always watched markets.",
    approach:
      "A fast archive-footage edit that runs through market history: prices shouted on the floor, printed on tape, broadcast to millions, put in every pocket. Bold type lands on each beat, the screen goes dark on \"it only showed you the past\", and 1tap's playable chart arrives as the answer.",
  },
  {
    slug: "lasthand-fair-launch",
    title: "Bots pay you now",
    client: "Lasthand",
    category: "motion-graphics",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-17",
    durationSeconds: 31,
    featured: true,
    video: media("lasthand-fair-launch"),
    objective:
      "Explain Lasthand's fair-launch rules on Solana so a first-time visitor gets them in half a minute.",
    approach:
      "Soft 3D icons, timers and cards on a light pink gradient, one rule per beat: a 60-second hatch at one price for everyone, coins that unlock over ten minutes, higher fees for fast flips, and no one able to mint, freeze or change the coin. A voiceover and matching on-screen type keep each rule to a few words.",
  },
  {
    slug: "klurb-every-trade-starts-a-clock",
    title: "Every trade starts a clock",
    client: "Klurb",
    category: "hype",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-17",
    durationSeconds: 23,
    featured: true,
    video: media("klurb-every-trade-starts-a-clock"),
    objective:
      "Make traders feel the seconds they lose between seeing a top trader's move and acting on it.",
    approach:
      "A 23-second cinematic teaser built around a running timer. A notification lands, a hand scrambles for the laptop, the seconds climb, and by the time the order goes in the top trader has already sold. No voiceover: sound, cuts and one line of type tell it, then Klurb closes the gap.",
  },
  {
    slug: "superteam-map",
    title: "The map keeps growing",
    client: null,
    category: "hype",
    aspect: "1:1",
    year: 2026,
    published: "2026-09-20",
    durationSeconds: 9,
    featured: true,
    video: media("superteam-map"),
    post: { url: "https://x.com/Bartlugm/status/2101752592942456924", platform: "X" },
    objective: "Tease a new Superteam chapter joining the Solana ecosystem.",
    approach:
      "Nine seconds of rapid cuts across every regional Superteam mark, ending on a question-mark tile and a 'Don't blink, someone new is joining' sign-off.",
    metrics: [
      { label: "views", value: "2.7K" },
      { label: "likes", value: "91" },
      { label: "replies", value: "18" },
      { label: "reposts", value: "7" },
    ],
    metricsNote: COUNTS_NOTE,
  },
  {
    slug: "kobo-founders",
    title: "Meet KOBO",
    client: null,
    category: "founder",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-17",
    durationSeconds: 69,
    video: media("kobo-founders"),
    objective:
      "Introduce KOBO, a personal finance assistant you text, through the two founders building it for a Solana hackathon in Berlin.",
    approach:
      "Interview footage from Superteam Germany's hub, cut to the strongest lines first. Motion graphics turn each answer into a picture: bank, broker and wallet balances float beside the speaker, a chat thread shows the product working, and a split screen pairs one founder's banking background with the other's DeFi one. Captions run throughout.",
  },
  {
    slug: "frost-piece-by-piece",
    title: "Piece by piece",
    client: null,
    category: "founder",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-17",
    durationSeconds: 52,
    video: media("frost-piece-by-piece"),
    objective:
      "Tell one builder's story: from sleeping on a friend's kitchen floor to building Frost at a hackathon in Berlin.",
    approach:
      "A 52-second founder portrait for Superteam Germany's build station. It opens on the line that earns the next minute, then layers personal photos, B-roll from the hub and kinetic keywords over the interview, ending on a puzzle that completes as the journey comes together.",
  },
  {
    slug: "lasthand-founder-intro",
    title: "Fast hands pay, last hands win",
    client: "Lasthand",
    category: "founder",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-17",
    durationSeconds: 46,
    video: media("lasthand-founder-intro"),
    objective:
      "Introduce Lasthand before launch in the team's own words.",
    approach:
      "Webcam-style footage turned into a story. The problem plays out in simple graphics first, then the speaker steps in front of the Lasthand name, and the rules stack up as a checklist beside the talking head. A small diagram explains how fees flow back to holders. Word-by-word captions keep it readable on mute.",
  },
  {
    slug: "build-station-prague",
    title: "Five days, one place",
    client: null,
    category: "events-docs",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-17",
    durationSeconds: 106,
    video: media("build-station-prague"),
    objective:
      "Capture five days of Build Station in Prague, where Solana CZE brought builders together to ship.",
    approach:
      "An event film that moves like the week did: the venue, the talks and teams at their laptops, then a black-and-white stretch where single words (coding, breaking, fixing, shipping) cut through the footage in purple. Colour returns for the closing talks and the group shot.",
  },
  {
    slug: "all-in-on-zcash",
    title: "All in on Zcash",
    client: null,
    category: "events-docs",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-17",
    durationSeconds: 283,
    video: media("all-in-on-zcash"),
    objective:
      "Tell ten years of Zcash in the words of the people who stayed, for the community's 10th birthday short film festival.",
    approach:
      "A documentary built around archive talks and calls. The first half plays in black and white on an old TV screen, with a newspaper serif setting up each chapter; when the team goes all in, the frame opens up and colour comes back. Every source is credited in the closing titles.",
  },
  {
    slug: "avena-esim",
    title: "One eSIM, everywhere",
    client: "Avena",
    category: "motion-graphics",
    aspect: "16:9",
    year: 2026,
    published: "2026-10-01",
    durationSeconds: 30,
    featured: true,
    video: media("avena-esim"),
    objective: "Introduce Avena's single global eSIM and make setup feel effortless.",
    approach:
      "A product film that walks through the real app (install once, choose a destination, activate data) and ends on a journey across the map: Avena travels with you.",
  },
  {
    slug: "cashxchain-launch",
    title: "Global business accounts launch",
    client: "CashXChain",
    category: "motion-graphics",
    aspect: "16:9",
    year: 2026,
    published: "2026-10-01",
    durationSeconds: 30,
    featured: true,
    video: media("cashxchain-launch"),
    post: {
      url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7511312567861047297/",
      platform: "LinkedIn",
    },
    objective: "Launch CashXChain's business accounts: named accounts in USD, EUR, GBP and CAD, with payouts in 70+ currencies.",
    approach:
      "Kinetic type and currency stacks around the real dashboard, with burned-in captions so the whole story lands with the sound off.",
  },
  {
    slug: "build-station-georgia",
    title: "Build Station Georgia",
    client: null,
    category: "ai",
    aspect: "16:9",
    year: 2026,
    published: "2026-10-07",
    durationSeconds: 66,
    featured: true,
    video: media("build-station-georgia"),
    objective:
      "Invite builders to Build Station Georgia in Tbilisi, 5 to 13 October, where the city's character meets the world of Colosseum.",
    approach:
      "A one-minute AI film that reimagines old Tbilisi as a city of makers: an invitation changes hands, workshops fill with blueprints and prototypes, and the story cuts to the real Build Station crowd. Captions carry the narration so it works on mute.",
  },
  {
    slug: "world-teaser",
    title: "09.09.26 teaser",
    client: null,
    category: "ai",
    aspect: "1:1",
    year: 2026,
    published: "2026-09-08",
    durationSeconds: 11,
    featured: true,
    video: media("world-teaser"),
    post: { url: "https://x.com/Bartlugm/status/2097304692963385413", platform: "X" },
    objective: "Build anticipation for a World reveal on 9 September 2026.",
    approach: "A square AI teaser: iridescent orbs travelling through gaming, geopolitics and crowds, landing on the date.",
  },
  {
    slug: "breakdown-vercel-racing",
    title: "Why Vercel made a racing game",
    client: null,
    category: "breakdowns",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-09",
    durationSeconds: 153,
    video: media("breakdown-vercel-racing"),
    post: { url: "https://x.com/LaunchGalleryHQ/status/2130690270983573593", platform: "X" },
    objective:
      "Explain the thinking behind Vercel's racing trailer, where AI models drive the cars.",
    approach:
      "Two and a half minutes that start with the question everyone had and answer it one scene at a time: nobody watches training logs, everybody stops for a race. Paused frames, zoom-ins on the track signage and a phone mock-up of the feed show how the product sits inside the spectacle. Made for Launch Gallery, a hand-picked library of launch videos.",
  },
  {
    slug: "breakdown-wispr-first-15-seconds",
    title: "The first 15 seconds",
    client: null,
    category: "breakdowns",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-03",
    durationSeconds: 139,
    video: media("breakdown-wispr-first-15-seconds"),
    post: { url: "https://x.com/LaunchGalleryHQ/status/2128516861570490661", platform: "X" },
    objective:
      "Explain why an ordinary-looking launch video for Wispr Flow's Canto-2 kept millions of people watching.",
    approach:
      "A presenter-led breakdown that pauses the original on the exact frames that matter. A cut timeline shows eight cuts in seven seconds and then one long hold, labels name each trick (cold open, borrowed tension, the hold), and green keywords in the captions mark the takeaways. Made for Launch Gallery, a hand-picked library of launch videos.",
  },
  {
    slug: "breakdown-tacit-ten-second-demo",
    title: "A whole product in 10 seconds",
    client: null,
    category: "breakdowns",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-05",
    durationSeconds: 191,
    video: media("breakdown-tacit-ten-second-demo"),
    post: { url: "https://x.com/LaunchGalleryHQ/status/2129246026477486406", platform: "X" },
    objective:
      "Show founders how Tacit explained silent speech in ten seconds, with the sound off.",
    approach:
      "Part one of two. The presenter plays the opening shot, stops it and explains what each second does: the line that makes you turn the sound on, the single take that proves nothing is hidden, the old machines that frame a headset as a new chapter. Side-by-side frames and big type keep a three-minute explainer moving. Made for Launch Gallery, a hand-picked library of launch videos.",
  },
  {
    slug: "breakdown-tacit-selling-before-shipping",
    title: "Selling it a year early",
    client: null,
    category: "breakdowns",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-06",
    durationSeconds: 207,
    video: media("breakdown-tacit-selling-before-shipping"),
    post: { url: "https://x.com/LaunchGalleryHQ/status/2129575393753739617", platform: "X" },
    objective:
      "Explain how Tacit's launch film earns deposits for a product that ships in autumn 2027.",
    approach:
      "Part two of two. It tracks how the film turns a scary idea into a joke, uses rough phone footage as proof, and pays off a visual rule it taught in the first ten seconds. Product cards, frame comparisons and setup-and-payoff callbacks make each point visible as it is said. Made for Launch Gallery, a hand-picked library of launch videos.",
  },
  {
    slug: "breakdown-outset-funding-video",
    title: "A funding video worth finishing",
    client: null,
    category: "breakdowns",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-12",
    durationSeconds: 125,
    video: media("breakdown-outset-funding-video"),
    post: { url: "https://x.com/LaunchGalleryHQ/status/2131778603302183116", platform: "X" },
    objective:
      "Show how Outset turned a funding announcement into something people watch to the end.",
    approach:
      "Part one of two. The breakdown freezes the busiest shot to show the investor names hidden inside the joke, counts the cuts on a timeline, and explains how a pair of twins stands in for a digital twin without a single product screenshot. Made for Launch Gallery, a hand-picked library of launch videos.",
  },
  {
    slug: "breakdown-outset-one-accent-colour",
    title: "Pick one accent colour",
    client: null,
    category: "breakdowns",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-13",
    durationSeconds: 96,
    video: media("breakdown-outset-one-accent-colour"),
    post: { url: "https://x.com/LaunchGalleryHQ/status/2132113901211054391", platform: "X" },
    objective:
      "Teach one design rule through Outset's underwater film: spend your accent colour only on what people should remember.",
    approach:
      "Part two of two, and the shortest of the series. It explains why a real pool beats a generated one, then pulls the only two yellow captions in the film side by side so the rule is impossible to miss. Made for Launch Gallery, a hand-picked library of launch videos.",
  },
  {
    slug: "breakdown-delphi-casting-the-ai",
    title: "Casting the AI",
    client: null,
    category: "breakdowns",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-14",
    durationSeconds: 140,
    video: media("breakdown-delphi-casting-the-ai"),
    post: { url: "https://x.com/LaunchGalleryHQ/status/2132531428051304923", platform: "X" },
    objective:
      "Show AI founders a better way to picture their product than robots and code rain.",
    approach:
      "Part one of two on Delphi's launch film. It splits the post into two jobs (the caption provokes, the video makes you feel it), then circles the detail in a crowd scene that reveals how the film cast real people as the AI. Handwritten checklists sum up each lesson on screen. Made for Launch Gallery, a hand-picked library of launch videos.",
  },
  {
    slug: "breakdown-delphi-human-intelligence",
    title: "A position no one can copy",
    client: null,
    category: "breakdowns",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-16",
    durationSeconds: 174,
    video: media("breakdown-delphi-human-intelligence"),
    post: { url: "https://x.com/LaunchGalleryHQ/status/2133261641051676830", platform: "X" },
    objective:
      "Explain how Delphi took a position that larger AI companies cannot answer.",
    approach:
      "Part two of two. Two questions sit side by side to show what the film is really selling, cold and warm lighting are compared frame by frame, and the crossed-out end card becomes a lesson in positioning for any crowded category. Made for Launch Gallery, a hand-picked library of launch videos.",
  },
  {
    slug: "what-to-build-when-ai-labs-ship",
    title: "What to build when the AI labs ship",
    client: null,
    category: "breakdowns",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-15",
    durationSeconds: 176,
    video: media("what-to-build-when-ai-labs-ship"),
    post: { url: "https://x.com/LaunchGalleryHQ/status/2132903397590474807", platform: "X" },
    objective:
      "Give founders a clear answer to a common worry: what is left to build when the big AI labs can ship your feature overnight?",
    approach:
      "An opinion piece rather than a breakdown. A dot map makes a billion users feel real, a buffet and a five-dish restaurant carry the argument, and a three-step list closes it. Cuts between presenter, posts and metaphor footage keep a three-minute talk light. Made for Launch Gallery, a hand-picked library of launch videos.",
  },
  {
    slug: "breakdown-heyclicky-product-update",
    title: "A product update people watch",
    client: null,
    category: "breakdowns",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-08",
    durationSeconds: 331,
    video: media("breakdown-heyclicky-product-update"),
    post: { url: "https://x.com/LaunchGalleryHQ/status/2130338415430467757", platform: "X" },
    objective:
      "Work out why a startup's regular product update held attention when most are skipped.",
    approach:
      "A five-minute breakdown of HeyClicky's update, chaptered by moment: the opening that feels unplanned, the teased iPad app, the conversations behind the features, the faces you start to recognise. The original plays in a window beside the presenter, with named ideas such as cliffhanger and mere exposure landing as labels. Made for Launch Gallery, a hand-picked library of launch videos.",
  },
  {
    slug: "breakdown-why-a-good-video-stalls",
    title: "Why a good video stalls",
    client: null,
    category: "breakdowns",
    aspect: "16:9",
    year: 2026,
    published: "2026-12-11",
    durationSeconds: 394,
    video: media("breakdown-why-a-good-video-stalls"),
    post: { url: "https://x.com/LaunchGalleryHQ/status/2131406832287752230", platform: "X" },
    objective:
      "Give practical, frame-by-frame feedback on a launch video that looked good but did not travel.",
    approach:
      "A full edit review in six and a half minutes: the hook, the type system, the sound and the end card, each with a suggested fix shown next to the original. Before-and-after frames and short checklists turn the critique into something any team can use on its next video. Made for Launch Gallery, a hand-picked library of launch videos.",
  },
];

export const PREVIEW_SLOTS: PreviewSlot[] = [
  { key: "p1", category: "motion-graphics", aspect: "16:9" },
  { key: "p2", category: "ai", aspect: "16:9" },
  { key: "p3", category: "hype", aspect: "16:9" },
  { key: "p4", category: "founder", aspect: "16:9" },
  { key: "p5", category: "events-docs", aspect: "16:9" },
  { key: "p6", category: "ai", aspect: "16:9" },
];

export interface Client {
  name: string;
  /** Path under /public, e.g. /clients/acme.svg. Rendered as solid white. */
  logo: string;
  /** Intrinsic size, for the aspect ratio. */
  width: number;
  height: number;
  /** Optical size correction for logos with built-in padding (default 1). */
  scale?: number;
}

/**
 * What a client actually said, as the messages they sent. Text is verbatim
 * from the chat screenshots the user supplied (~/overlapx-assets/testimonials),
 * with only sentence-case capitalisation and obvious typo fixes. Never
 * paraphrase or merge. A sender who must stay private keeps `name` generic.
 */
export interface Testimonial {
  name: string;
  company: string;
  role?: string;
  messages: string[];
  source: "Telegram";
}

// Logos from each brand's own website (Nosana's from nosana.com/brand-assets;
// R8's is the mark from r8rate.com cut off its teal square).
// Avena's is cut from the video we made for them, since they have no public
// site yet; 1tap's, Klurb's and Lasthand's are cut from their end cards. FailSafe and Kenomic are clients whose videos cannot be shown, so
// they appear here and nowhere else.
export const CLIENTS: Client[] = [
  { name: "Outcome", logo: "/clients/outcome.svg", width: 152, height: 24 },
  { name: "Webacy", logo: "/clients/webacy.svg", width: 989, height: 269 },
  { name: "Avena", logo: "/clients/avena.png", width: 960, height: 240, scale: 1.2 },
  { name: "CashXChain", logo: "/clients/cashxchain.png", width: 2750, height: 400 },
  { name: "Nosana", logo: "/clients/nosana.svg", width: 166, height: 30 },
  { name: "R8", logo: "/clients/r8.png", width: 336, height: 228, scale: 1.2 },
  { name: "1tap", logo: "/clients/1tap.png", width: 823, height: 240, scale: 1.1 },
  { name: "Klurb", logo: "/clients/klurb.png", width: 811, height: 240, scale: 1.05 },
  { name: "Lasthand", logo: "/clients/lasthand.png", width: 1202, height: 240, scale: 0.85 },
  { name: "FailSafe", logo: "/clients/failsafe.svg", width: 592, height: 100 },
  { name: "Kenomic", logo: "/clients/kenomic.png", width: 1383, height: 359, scale: 1.35 },
];
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Ali",
    company: "Avena",
    messages: [
      "Amazing guys, love it.",
      "Also I will personally order one more motion video, currently preparing script and will share you guys soon.",
    ],
    source: "Telegram",
  },
  {
    name: "Private client",
    company: "Name withheld",
    messages: ["Happy that we have no revisions also.", "Exactly what I wanted."],
    source: "Telegram",
  },
  {
    name: "Maika Isogawa",
    company: "Webacy",
    messages: [
      "Thanks for the quick work!",
      "We'll have more videos coming, we'd like to have you work on them.",
      "Someone asked who I worked with on the video, so I gave them your TG handle, in case they reach out to you.",
    ],
    source: "Telegram",
  },
  {
    name: "Valentin Israel",
    company: "CashXChain",
    messages: ["Thank you so much for the video, we posted the video today."],
    source: "Telegram",
  },
];

export function categoryById(id: WorkCategory) {
  return WORK_CATEGORIES.find((c) => c.id === id)!;
}

/** The section a ?style= value names, old section ids included. */
export function resolveStyle(v: string | undefined): WorkCategory | undefined {
  if (!v) return undefined;
  return WORK_CATEGORIES.find((c) => c.id === v)?.id ?? LEGACY_STYLES[v];
}

export function featuredProjects(limit = 6): Project[] {
  const featured = PROJECTS.filter((p) => p.featured);
  return (featured.length > 0 ? featured : PROJECTS).slice(0, limit);
}

export function projectsWithMetrics(): Project[] {
  return PROJECTS.filter((p) => p.metrics && p.metrics.length > 0);
}

export function spotlightProjects(): Project[] {
  return PROJECTS.filter((p) => p.spotlight && p.metrics && p.metrics.length > 0);
}

/** Credited clients, in portfolio order, for the "worked with" strip. */
export function clientNames(): string[] {
  return [
    ...new Set(PROJECTS.map((p) => p.client).filter((c): c is string => Boolean(c))),
  ];
}

export function projectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
