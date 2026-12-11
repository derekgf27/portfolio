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
  /** More screens, shown under the main screenshot on the case study page */
  gallery?: ProjectScreenshot[];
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
      alt: "27Outs dashboard with the biggest concern, team batting and pitching stats, players to watch, and recent results from tracked Mets games",
      src: "/projects/27outs-dashboard-light.webp",
    },
    gallery: [
      {
        label: "Game review",
        alt: "27Outs game review for the Mets at the Braves on July 5, 2026, with the line score, winning and losing pitchers, and batting and pitching lines",
        src: "/projects/27outs-game-review.webp",
      },
      {
        label: "Coach pitch tracker",
        alt: "27Outs pitch tracker for coaches, with the opposing lineup, the pitcher's rates, the current at-bat count, and buttons for each pitch type",
        src: "/projects/27outs-pitch-tracker.webp",
      },
    ],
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
      alt: "Antesala dashboard in Spanish with reservation totals, recent bookings, and upcoming events, using sample data",
      src: "/projects/antesala-dashboard.webp",
    },
    gallery: [
      {
        label: "All reservations (sample data)",
        alt: "Antesala reservation cards with date, room, guests, deposit status, amount paid, and balance, using sample data",
        src: "/projects/antesala-reservations.webp",
      },
      {
        label: "Calendar (sample data)",
        alt: "Antesala monthly calendar with sample events and their rooms",
        src: "/projects/antesala-calendar.webp",
      },
    ],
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
      alt: "Leones de Ponce home page with the team name over a Ponce skyline and the official store box",
      src: "/projects/leones-home.webp",
    },
    gallery: [
      {
        label: "Roster",
        alt: "Leones de Ponce roster page with player photos, numbers, and names",
        src: "/projects/leones-roster.webp",
      },
      {
        label: "2026 results",
        alt: "Leones de Ponce 2026 results with each game's date, opponent, score, and a link to its box score",
        src: "/projects/leones-results.webp",
      },
    ],
  },
  {
    slug: "ponce-floor",
    title: "Ponce Floor",
    subtitle: "Floor Care Business Website",
    tagline: "Website for a floor care and cleaning company in Ponce",
    description:
      "The website for Ponce Floors & Cleaning Services, a Puerto Rico company that restores and polishes floors for homes and businesses. Visitors see the work and ask for a free quote by form or WhatsApp.",
    longDescription:
      "Ponce Floors & Cleaning Services has more than 30 years of experience polishing, restoring, and sealing floors across the island. The site is in Spanish. It explains the services, tells the owner's story, and shows photos of finished jobs and reviews from clients. Every section leads to a free quote.",
    tech: ["HTML", "CSS", "JavaScript", "Formspree", "Font Awesome", "Vercel"],
    accomplishments: [
      "Built and launched the business's site at poncefloor.com",
      "Quote requests arrive by email through Formspree, or open a WhatsApp chat in one tap",
      "Added a photo gallery, the owner's story, and client reviews",
      "Works on phones, with a WhatsApp button that stays on screen",
    ],
    liveUrl: "https://www.poncefloor.com/",
    liveLabel: "Visit Site",
    githubUrl: "https://github.com/derekgf27/PonceFloor",
    accent: "#F97316",
    problem:
      "The business got its customers through word of mouth and social media, without a website. People looking for floor care had nowhere to see its services or past jobs, or to ask for a quote.",
    solution:
      "A simple, fast site in Spanish that shows the services and the results, with a free-quote button and WhatsApp always within reach.",
    keyFeatures: [
      "Free-quote and WhatsApp buttons at the top of the page",
      "Mission, vision, and the owner's story",
      "Floor care and commercial cleaning services",
      "Gallery of photos and videos from finished jobs",
      "Reviews from local business clients",
      "Quote form that asks for the type of service",
      "WhatsApp button that stays on screen on phones",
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
    tagline: "Personal brand site for a business consultant",
    description:
      "The website for RIR Elevate Group, where consultant Rafael Irizarry presents his work in operational excellence, business transformation, and industrial management, in English and Spanish.",
    longDescription:
      "Rafael Irizarry has more than 20 years of experience helping companies improve how they operate. The site introduces him and his specialties, explains his ELEVATE method, and shows client testimonials, media appearances, and answers to common questions. Visitors can switch between English and Spanish and request a consultation from a form.",
    tech: ["HTML", "CSS", "JavaScript", "EmailJS", "Vercel"],
    accomplishments: [
      "Built and launched the consultant's site at rirelevategroup.com",
      "Added an English and Spanish switch that changes every section of the page",
      "Consultation requests reach the consultant by email through EmailJS",
      "Put services, method, testimonials, media, and FAQ on one page",
    ],
    liveUrl: "https://www.rirelevategroup.com/",
    liveLabel: "Visit Site",
    githubUrl: "https://github.com/derekgf27/RIR-Elevate-Group",
    accent: "#EAB308",
    problem:
      "A consultant with more than 20 years of experience needed a site that showed his credibility, explained what he offers, and made it easy for companies to request a consultation.",
    solution:
      "A dark, polished site built around his personal brand. It explains the ELEVATE method and sends visitors to LinkedIn, his social channels, or a consultation form.",
    keyFeatures: [
      "Buttons to request a consultation or see the services, at the top of the page",
      "His background, credentials, and the industries he has worked in",
      "Cards for his specialties and consulting services",
      "The three-step ELEVATE method",
      "Testimonial carousel and media section",
      "FAQ and an English and Spanish switch",
      "Consultation form sent with EmailJS",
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
