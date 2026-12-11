export type ProjectScreenshot = {
  label: string;
  alt: string;
  /** Product screenshot under /public */
  src: string;
};

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  longDescription: string;
  tech: string[];
  accomplishments: string[];
  liveUrl?: string;
  /** Button text for liveUrl; client sites are live products, not demos */
  liveLabel?: string;
  /** Short note shown under the buttons on the case study page */
  liveNote?: string;
  githubUrl?: string;
  accent: string;
  metrics?: { value: string; label: string }[];
  problem: string;
  solution: string;
  keyFeatures: string[];
  /** Deep-dive sections are optional so smaller projects can stay short */
  architecture?: string;
  databaseDesign?: string;
  technicalChallenges?: string[];
  lessonsLearned?: string[];
  futureImprovements?: string[];
  screenshot: ProjectScreenshot;
};

export const projects: ProjectCaseStudy[] = [
  {
    slug: "27outs",
    title: "27Outs",
    subtitle: "Baseball Analytics Platform",
    tagline: "Pitch-by-pitch scorekeeping, scouting, and stats for semi-pro baseball",
    description:
      "A baseball analytics app with two portals: analysts score games pitch by pitch, and coaches get lineups, matchups, and a live pitch tracker in the dugout.",
    longDescription:
      "27Outs turns a scorekeeper's input into the numbers a coaching staff uses. Analysts record every plate appearance and pitch. The app derives batting and pitching stats, splits, spray charts, and scouting reports from those events, and coaches follow along on a tablet in the dugout. The data in the demo comes from New York Mets games I tracked myself. The project is not affiliated with MLB or any team.",
    tech: ["React", "Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
    accomplishments: [
      "Derives 40+ batting and pitching stats, including wOBA, FIP, and whiff rate, from raw game events",
      "Syncs the scorekeeper's screen with the coach's pitch tracker live during games",
      "Generates pre-game, post-game, and player reports as PDFs",
    ],
    liveUrl: "https://baseball-analytics-a4jt.vercel.app/",
    liveNote: "The demo is read-only and needs no account.",
    githubUrl: "https://github.com/derekgf27/BaseballAnalytics",
    accent: "#3b82f6",
    metrics: [
      { value: "40+", label: "Batting and pitching stats" },
      { value: "3", label: "Roles: analyst, coach, admin" },
      { value: "49", label: "Unit tests on stats and helpers" },
    ],
    problem:
      "A box score says what happened, not why. Questions like how a hitter does against lefties, with runners in scoring position, or behind in the count need pitch-level data, and that usually means spreadsheets after the game is over.",
    solution:
      "Record the game once, at the pitch level, and derive everything else. Analysts get full data entry, charts, and player comparisons. Coaches get their own portal with today's lineup, matchups, and hot and cold trends.",
    keyFeatures: [
      "Pitch-by-pitch game recording with count, base state, and pitch type",
      "Live pitch tracker for the dugout tablet",
      "Splits by handedness, venue, runners on base, and final count",
      "Spray charts, player comparison, and opponent scouting",
      "PDF reports for pre-game, post-game, players, and team trends",
      "Role-based sign-in with an admin area for managing accounts",
      "Installable as a Progressive Web App",
    ],
    architecture:
      "A Next.js App Router application backed by Supabase (Postgres, Auth, and Realtime). Server components load the data and hand it to client components. All stat math lives in pure functions with no React or database code, which keeps it easy to unit test. GitHub Actions runs the type check, lint, tests, and build on every push to main and every pull request.",
    databaseDesign:
      "The schema is event-first: plate appearances, pitches, and baserunning events are stored, and season totals never are. Every stat is computed from events, so correcting one plate appearance corrects every number that depends on it. When sign-in is turned on, role-based row-level security controls who can read and write each table.",
    technicalChallenges: [
      "Saving a plate appearance and its pitch log together. A dropped connection could leave one without the other, so both go through a single Postgres function in one transaction.",
      "Supabase caps each request at 1,000 rows by default, with no warning. Season queries page through results and split long ID lists so totals are never quietly wrong.",
      "Keeping two screens in step during a live game. The recorder and the coach's tracker subscribe to the same tables through Supabase Realtime.",
    ],
    lessonsLearned: [
      "Storing events instead of totals makes corrections simple and new stats cheap to add",
      "Analysts and coaches need different screens, not the same screen with different permissions",
      "Keeping the stat math separate from the interface is what makes it testable",
    ],
    futureImprovements: ["Pitch velocity, location, and spin rate tracking"],
    screenshot: {
      label: "27Outs (Mets games I tracked)",
      alt: "27Outs analyst dashboard with season record, team batting and pitching stats, insights, and players to watch, from tracked Mets games",
      src: "/projects/27outs-dashboard.webp",
    },
  },
  {
    slug: "antesala",
    title: "Antesala Reservations",
    subtitle: "Restaurant Event Reservation Platform",
    tagline: "Quotes, bookings, and payments for a restaurant's private events",
    description:
      "The internal reservation system for La Antesala, a restaurant in Puerto Rico that hosts private events of up to 500 guests. Staff build a quote, book the room, and track payments in one place.",
    longDescription:
      "Antesala Reservations handles an event from first quote to final payment. Staff pick the room, menu, drinks, and services, and the price updates as they go. The booking then appears on the shared calendar, and the invoice exports as a PDF. The interface is in Spanish, for the people who use it.",
    tech: ["JavaScript", "HTML", "CSS", "Firebase", "Firestore", "jsPDF", "Vercel"],
    accomplishments: [
      "Prices food, drinks, services, taxes, tip, and deposit as staff build the quote",
      "Warns staff when a booking overlaps another in the same room",
      "Tracks deposits and payments, and exports invoices as PDFs",
    ],
    liveUrl: "https://antesala-reservations-demo.vercel.app/",
    githubUrl: "https://github.com/derekgf27/Antesala-Reservations",
    accent: "#10b981",
    metrics: [
      { value: "500", label: "Guests per event, maximum" },
      { value: "3", label: "Event rooms on one calendar" },
    ],
    problem:
      "A private event quote combines per-person buffets, flat-rate drinks, extra services, several taxes, a tip, and a deposit. Working that out by hand is slow, and a mistake ends up on the customer's bill.",
    solution:
      "One form covers the whole event and recalculates the price on every change. Saved reservations feed the dashboard, calendar, and payment history, and Firestore keeps every device up to date.",
    keyFeatures: [
      "Live pricing with taxes, tip, and percentage or custom deposits",
      "Buffet, breakfast, dessert, beverage, and appetizer menus",
      "Room conflict warnings and a monthly calendar",
      "Deposit and payment history for each reservation",
      "PDF invoices with sequential numbering",
      "Analytics for revenue, pending deposits, and room use",
      "Separate demo that never touches the restaurant's data",
    ],
    architecture:
      "A single-page app in plain JavaScript with no framework or build step. Firestore stores the data and pushes changes to every open device, and security rules limit access to signed-in staff. If a save to the cloud fails, the change stays on the device and staff see a notice.",
    databaseDesign:
      "Each reservation is one Firestore document holding the client details, menu selections, price breakdown, and payment history. Custom menu items are shared across devices. Invoice numbers come from a counter document.",
    technicalChallenges: [
      "Modeling prices that mix per-person, flat-rate, and percentage charges, where the tip is based on the pre-tax subtotal.",
      "Giving every invoice a unique number when two people might export at once. A Firestore transaction hands out the next one.",
      "Letting the public try the app safely. The demo is a separate deployment with Firebase turned off, and it stores data only in the visitor's browser.",
    ],
    lessonsLearned: [
      "Pricing rules belong in one place, not spread across the forms that use them",
      "When bookings overlap, staff need a warning they can override, not a hard block",
      "Business software needs a safe public demo",
    ],
    futureImprovements: [
      "Customer self-service booking",
      "Online deposit payments",
      "Email reminders and Google or Outlook calendar sync",
    ],
    screenshot: {
      label: "Antesala Reservations (sample data)",
      alt: "Antesala dashboard in Spanish showing reservation totals, recent bookings, and upcoming events with sample data",
      src: "/projects/antesala-homepage.webp",
    },
  },
  {
    slug: "leones-de-ponce",
    title: "Leones de Ponce",
    subtitle: "Pro Basketball Team Website",
    tagline: "New official site and staff panel for a 14-time BSN champion",
    description:
      "The new official website for the Leones de Ponce, a professional basketball team in Puerto Rico's BSN league: news, roster, schedule, live stats from the league, and a panel where staff publish without a developer.",
    longDescription:
      "The Leones de Ponce have won the BSN 14 times since 1946. Their old WordPress site sent visitors to a 2021 roster, an empty ticket calendar, and about 40 leftover theme demo pages. The new site is in Spanish with an English version. Scores, box scores, standings, and player stats come from the league's website, and staff publish news, roster changes, and sponsors from their own panel. It is ready at leonesponcebsn.com and opens to the public at launch.",
    tech: ["Next.js", "React", "TypeScript", "Sanity", "Tailwind CSS", "GitHub Actions", "Nginx"],
    accomplishments: [
      "Pulls the schedule, scores, box scores, standings, and player stats from the BSN league site, cached hourly, with the staff's own numbers as a fallback",
      "Built a staff panel with its own accounts, roles, and activity log, so the team publishes news, roster, and sponsors without a developer",
      "Moved the old WordPress site's 163 news articles and their images to the new site",
      "Deploys to the team's server automatically on every push to main, backed by 144 unit tests",
    ],
    liveNote: "Launching soon at leonesponcebsn.com.",
    accent: "#C8102E",
    problem:
      "The team's WordPress site had fallen behind. The Players menu opened a 2021 roster of six players, Tickets opened an empty calendar, the store link in the footer showed news, and about 40 demo pages from the theme were still public. Every update meant working around a commercial theme and a dozen plugins.",
    solution:
      "A new site built with Next.js, with Sanity holding the content. Game data comes from the league automatically, so scores and standings stay current without anyone typing them. Staff handle everything else from a panel built for them, in Spanish, on a phone if needed.",
    keyFeatures: [
      "Home page with the next game, latest news, and sponsors, which switches to an offseason layout after the season ends",
      "Calendar with every result, box scores, the playoffs, and a button to add a game to your own calendar",
      "Roster and player pages with season stats from the BSN",
      "News section that includes the articles from the old site",
      "Team store that shows the official AC Sports catalogue with live prices and stock",
      "Sponsorship and season-ticket request forms that arrive in the staff panel",
      "Spanish and English versions of every page",
      "Pre-launch mode: visitors see a \"Muy pronto\" page while signed-in staff review the real site",
    ],
    technicalChallenges: [
      "Merging two sources of games. The league supplies dates, scores, and box scores; games entered by staff keep their tickets, broadcast, and recap. Two games less than 36 hours apart count as the same game, which absorbs time zone and typing differences.",
      "Keeping staff accounts private in a CMS whose content is public. Accounts and logs are stored as documents the public API never serves, with scrypt-hashed passwords, signed session cookies, and sign-in rate limits.",
    ],
    screenshot: {
      label: "Leones de Ponce",
      alt: "Leones de Ponce home page with the team name over a Ponce skyline, the official store box, and sponsor logos",
      src: "/projects/leones-homepage.webp",
    },
  },
  {
    slug: "ponce-floor",
    title: "Ponce Floor",
    subtitle: "Floor Cleaning Services Website",
    tagline: "Custom marketing site for a Puerto Rico cleaning business",
    description:
      "Custom Spanish-first marketing website for Ponce Floors & Cleaning Services — floor restoration, commercial cleaning, and island-wide service with WhatsApp and form-based lead capture.",
    longDescription:
      "Ponce Floor is a custom business site for a Puerto Rico floor care company with 30+ years of experience. It covers services (diamond polishing, restoration, sealing), owner story, gallery, testimonials, and free-quote CTAs via Formspree and WhatsApp.",
    tech: ["HTML", "CSS", "JavaScript", "Formspree", "Font Awesome", "Vercel"],
    accomplishments: [
      "Designed and shipped a production marketing site on poncefloor.com",
      "Built Spanish-first UX with clear CTAs for quotes and WhatsApp contact",
      "Implemented service gallery, owner story, and client testimonial sections",
      "Integrated Formspree-backed contact form for lead capture",
    ],
    liveUrl: "https://www.poncefloor.com/",
    liveLabel: "Visit Site",
    githubUrl: "https://github.com/derekgf27/PonceFloor",
    accent: "#DC143C",
    problem:
      "An established floor cleaning business relied on word-of-mouth and social media without a professional web presence. Potential commercial and residential clients had no central place to review services, see results, or request quotes.",
    solution:
      "A custom responsive website that presents the brand, services, and owner story clearly in Spanish — with prominent free-consultation and WhatsApp CTAs so visitors can reach the business in one tap.",
    keyFeatures: [
      "Hero with dual CTAs (free consultation + WhatsApp)",
      "Mission, vision, and owner biography sections",
      "Floor care and commercial cleaning service listings",
      "Photo/video gallery of completed work",
      "Client testimonials from local businesses",
      "Contact form with service-type selection and Formspree delivery",
      "Mobile-responsive layout and sticky WhatsApp float button",
    ],
    screenshot: {
      label: "Ponce Floor",
      alt: "Ponce Floor home page in Spanish",
      src: "/projects/ponce-floor-homepage.webp",
    },
  },
  {
    slug: "rir-elevate",
    title: "RIR Elevate Group",
    subtitle: "Business Consulting Website",
    tagline: "Personal brand site for a business transformation consultant",
    description:
      "Custom marketing website for RIR Elevate Group — showcasing Rafael Irizarry’s consulting services in operational excellence, business transformation, and industrial management.",
    longDescription:
      "RIR Elevate Group is a polished personal-brand site for a business consultant with 20+ years of experience. It presents specialization areas, service offerings, an ELEVATE methodology, client testimonials, media, FAQ, and a consultation request form — with bilingual EN/ES support.",
    tech: ["HTML", "CSS", "JavaScript", "EmailJS", "Vercel"],
    accomplishments: [
      "Shipped a production consulting site on rirelevategroup.com",
      "Built bilingual EN/ES content toggle for local and broader audiences",
      "Structured services, methodology, testimonials, media, and FAQ for lead conversion",
      "Integrated EmailJS consultation form with service-type selection",
    ],
    liveUrl: "https://www.rirelevategroup.com/",
    liveLabel: "Visit Site",
    githubUrl: "https://github.com/derekgf27/RIR-Elevate-Group",
    accent: "#EAB308",
    problem:
      "A business transformation consultant needed a professional web presence that communicated credibility, clarified service offerings, and made it easy for executives and organizations to request a consultation.",
    solution:
      "A custom dark-themed branding site that centers the consultant’s personal brand, explains the ELEVATE process, and funnels visitors toward LinkedIn, social channels, or an EmailJS-powered consultation form.",
    keyFeatures: [
      "Hero with dual CTAs (Consult Now / View Services)",
      "About section with credentials and cross-industry experience",
      "Specialization and consulting service cards",
      "Three-step ELEVATE methodology",
      "Testimonial carousel and media section",
      "FAQ accordion and bilingual EN/ES toggle",
      "Consultation form via EmailJS",
    ],
    screenshot: {
      label: "RIR Elevate Group",
      alt: "RIR Elevate Group home page introducing consultant Rafael Irizarry",
      src: "/projects/rir-elevate-homepage.webp",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
