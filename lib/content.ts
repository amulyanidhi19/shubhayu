// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for all site copy.
// Edit text here; components read from these exports.
// Sourced from Shubhayu Sengupta's CV + "Talent Consulting" business plan deck.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: "Shubhayu Sengupta",
  brand: "Talent Advisory",
  role: "Chief People Officer · Talent Advisor",
  email: "shubhayus@gmail.com",
  linkedin: "https://www.linkedin.com/in/shubhayu-sengupta-6b44887/",
  location: "Bengaluru, India · Working globally",
  // Optional booking link — leave empty to hide the button.
  calendly: "",
  tagline: "A practitioner-led partner across the full people agenda.",
  metaDescription:
    "Shubhayu Sengupta — Chief People Officer with 27+ years across consulting, banking, healthcare and tech. Practitioner-led talent advisory: org transformation, total rewards, talent analytics, culture, fractional CHRO, and HR capability.",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Practice", href: "#practice" },
  { label: "Track record", href: "#track-record" },
  { label: "How I work", href: "#how-i-work" },
  { label: "Who I work with", href: "#clients" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Practitioner-led people advisory",
  // Rendered word-by-word; keep as an array of lines.
  headlineLines: [
    "Building people-first",
    "organizations that",
    "actually perform.",
  ],
  sub:
    "Nearly three decades of consulting and practitioner experience — delivering pragmatic, financially smart, business-relevant people solutions across the full employee lifecycle.",
  primaryCta: { label: "Start a conversation", href: "#contact" },
  secondaryCta: { label: "Explore the practice", href: "#practice" },
};

export const stats = [
  { value: 27, suffix: "+", label: "Years in Human Resources" },
  { value: 14000, suffix: "+", label: "People led at scale" },
  { value: 5, suffix: "", label: "Countries operated across" },
  { value: 6, suffix: "", label: "Integrated practice areas" },
];

// Credibility line — organizations he has built and led people functions for.
export const pedigree = [
  "Zeta",
  "Wells Fargo",
  "EY",
  "PwC",
  "Swiss Re",
  "Sagility",
  "Hinduja Global Solutions",
  "XLRI Jamshedpur",
];

export const about = {
  eyebrow: "The through-line",
  title: "I don’t advise from the sidelines. I’ve built the thing.",
  paragraphs: [
    "More than 27 years of deep Human Resources experience across both line HR and consulting in global corporations — spanning multiple geographies and domains. Big 4 professional services, global financial institutions out of the US and Europe, healthcare BPM, and most recently the People function of a founder-driven banking-technology company transforming payments and credit globally.",
    "I have helped build entire organizations — translating enterprise vision and values into local context, inculcating culture, building the employer brand, designing the right HR policies and processes, establishing the right HR team, and formulating and running the whole employee capability strategy, in highly matrixed organizations with many stakeholders.",
    "My depth runs across competency design and talent management, compensation and benefits, performance management, right-sizing people practices, and the tenets of culture that become the engagement glue of an organization — offering a distinctive employee value proposition in a high-performing, innovative environment.",
  ],
  signature: "— Shubhayu Sengupta",
};

// ── The six areas of engagement — the core of the site, shown in full detail ──
export type Engagement = {
  id: string;
  number: string;
  title: string;
  icon: string; // key mapped to an SVG in components/icons
  problem: string;
  engagements: string[];
  clients: string[];
};

export const engagements: Engagement[] = [
  {
    id: "org-transformation",
    number: "01",
    title: "Strategic People & Org Transformation Advisory",
    icon: "org",
    problem:
      "Organizations struggle to find the right org design for their business maturity or life-cycle stage — needing role and job re-design, pyramid optimization, and people & platform functions redesigned accordingly.",
    engagements: [
      "Org design during scale or restructuring",
      "Leadership team effectiveness",
      "Workforce cost optimization — pyramid shaping, span-of-control redesign, talent supply-chain model",
      "HR transformation (COE – HRBP – Shared Services model)",
      "AI-led HR operating models",
      "Competency-based talent mapping and succession planning",
    ],
    clients: [
      "Tech / SaaS",
      "Mid-sized GCCs",
      "New-age consumer brands",
      "Fintech",
      "Founder-led businesses professionalising people practices",
    ],
  },
  {
    id: "total-rewards",
    number: "02",
    title: "Total Rewards",
    icon: "rewards",
    problem:
      "A relevant, intentional Employee Value Proposition matters for every stakeholder — employees, candidates, vendors, clients. A transparent, fair, uniform approach to Total Rewards is key to talent density and segmentation.",
    engagements: [
      "Designing and rolling out a compelling EVP",
      "Compensation structures aligned to statutory requirements — incl. Code on Wages",
      "Designing an overall Total Rewards philosophy",
      "Pay ranges aligned to career levels",
      "Performance-linked reward frameworks — salary increase and variable payout grids aligned to budgets and comparator market",
    ],
    clients: [
      "SMEs professionalising reward practices",
      "Series C+ startups",
      "PE portfolio companies",
      "Mid-sized and new GCCs",
    ],
  },
  {
    id: "talent-analytics",
    number: "03",
    title: "Talent Financials & Analytics",
    icon: "analytics",
    problem:
      "Running efficient people functions in line with business revenue is an organization-wide challenge. Creating data insights across the employee lifecycle, and evaluating People-function effectiveness, remains unsolved.",
    engagements: [
      "Designing optimal people budgets based on the business revenue model, with fixed vs. variable cost modelling",
      "HR analytics maturity assessment and redesign",
    ],
    clients: [
      "Mid-sized IT companies",
      "Manufacturing companies optimizing operating costs",
      "Mid-sized and new GCCs",
    ],
  },
  {
    id: "culture-values",
    number: "04",
    title: "Culture & Values",
    icon: "culture",
    problem:
      "A lack of clearly defined ‘core culture’ — with articulated behaviours and ways of working — creates organizational stress and anxiety in a time of relentless change.",
    engagements: [
      "Designing the values and culture map of an organization — following the “Right” model",
      "Assessing and aligning people practices to culture archetypes",
      "Building a compelling EVP for new and existing employees",
    ],
    clients: [
      "Mid-sized IT companies",
      "Founder-led businesses and SMEs",
      "Series C+ startups",
      "Any org pivoting its identity, business model, or ways of working",
    ],
  },
  {
    id: "fractional-chro",
    number: "05",
    title: "Fractional CHRO",
    icon: "chro",
    problem:
      "Some start-ups and SMEs need a fractional CHRO to set up their people function — structure, teams, practices and processes — without a full-time hire.",
    engagements: [
      "Acting CHRO to set up the entire function, processes and systems — then hiring and transitioning to a permanent HR leader",
      "Continuing as fractional CHRO on a retainer basis",
    ],
    clients: ["New GCCs", "SMEs", "Founder-led businesses"],
  },
  {
    id: "hr-capability",
    number: "06",
    title: "Building HR Capability",
    icon: "capability",
    problem:
      "With rapid demands for business alignment and AI adoption, mid-level HR professionals need to build functional capability depth at pace.",
    engagements: [
      "Talent and performance management",
      "Compensation and benefit design",
      "Creation of the Employee Value Proposition",
      "Organization design and talent supply-chain model",
      "People data reporting and analytics",
    ],
    clients: [
      "Delivered via structured learning interventions, workshops and applied capability-building programs for mid-level HR professionals across organizations.",
    ],
  },
];

// ── Track record / career timeline ──
export type Role = {
  company: string;
  title: string;
  period: string;
  location?: string;
  highlights: string[];
};

export const timeline: Role[] = [
  {
    company: "Zeta",
    title: "Chief People Officer",
    period: "Sep 2024 – July 2026",
    location: "India",
    highlights: [
      "Leads Talent Acquisition, People Success, Real Estate & Workplace, and Procurement / Workplace IT for a founder-driven banking-technology company transforming payments and credit globally.",
    ],
  },
  {
    company: "Gloplax Solutions",
    title: "CHRO",
    period: "Jun 2023 – Aug 2024",
    location: "Bengaluru, India",
    highlights: [
      "Owned HR strategy end-to-end — succession planning, talent management, change management, total rewards, and organizational & performance management — extending to policy strategy for Gloplax and its clients.",
    ],
  },
  {
    company: "Sagility (formerly HGS Healthcare)",
    title: "SVP & HR Head — India & Philippines, Global OD Leader",
    period: "Jan 2022 – May 2023",
    highlights: [
      "Led HR for a US$450M global healthcare business — 13,000+ employees across India and the Philippines.",
      "Carved out new legal entities from the Hinduja Group and transitioned 14,000+ employees with a smooth handover of business and people.",
      "Built the 5-year talent strategy and co-created the new brand, values and ways of working of a tech-enabled healthcare leader; drove ESG, D&I and CSR.",
    ],
  },
  {
    company: "EY GBS",
    title: "Director — Talent Leader, GDN",
    period: "Aug 2014 – Jun 2016",
    location: "India, Philippines, Poland, Argentina, China",
    highlights: [
      "Owned the Talent / HR function across five countries for EY’s global back-office.",
      "Designed and implemented the talent strategy for accelerated growth; set up operations in Poland and the Philippines.",
      "Created a global leadership pipeline program as part of the talent ‘Build’ strategy.",
    ],
  },
  {
    company: "Wells Fargo",
    title: "Sr. VP HR — Head HR, India & Philippines",
    period: "Nov 2007 – Aug 2014",
    highlights: [
      "Built and led HR for 5,000+ people across India and the Philippines — all facets from acquisition to total rewards and service delivery.",
      "Served on the India Operating Committee; orchestrated transformative HR initiatives and a strong employer brand.",
      "Helped the offshore centre be recognised by Aon Hewitt as a Best Employer.",
    ],
  },
  {
    company: "Swiss Re Shared Services India",
    title: "GM Corporate & Head HR",
    period: "Nov 2001 – Sep 2007",
    highlights: [
      "Part of the founding leadership team that established the global reinsurer’s capability centre in India.",
      "Led Finance and HR, growing the centre from 20 to 350+ employees across reinsurance accounting and actuarial support.",
    ],
  },
  {
    company: "PwC",
    title: "Principal Consultant — Organization Change & Strategy",
    period: "Jun 1998 – Oct 2001",
    highlights: [
      "Consulted across industries on organization restructuring & design, performance management, compensation & benefits, and OD & learning.",
    ],
  },
];

export const education = [
  { school: "XLRI Jamshedpur", detail: "PMIR · 1996–1998" },
  { school: "Jadavpur University", detail: "B.E., Electrical Engineering · 1988–1992" },
];

// ── How I work ──
export const models = [
  {
    title: "Advisory",
    kicker: "Strategic retainer",
    body:
      "An ongoing advisory relationship — a trusted thinking partner to the CEO, board or people team on the big people bets: org design, rewards philosophy, culture, and talent strategy.",
  },
  {
    title: "Project",
    kicker: "Defined outcomes",
    body:
      "A scoped engagement with a clear deliverable — from an EVP and total-rewards framework to an HR-transformation blueprint or people-analytics redesign, delivered to a timeline.",
  },
  {
    title: "Fractional CHRO",
    kicker: "Embedded leadership",
    body:
      "Acting CHRO to stand up the entire people function — structure, teams, systems and processes — then hire and transition to a permanent leader, or continue on a retainer basis.",
  },
];

// Balanced spread — no single segment leads.
export const clients = [
  "Fintech",
  "Tech / SaaS",
  "New-age consumer brands",
  "PE portfolio companies",
  "Series C+ startups",
  "Mid-sized IT",
  "Manufacturing",
  "Founder-led SMEs",
  "Global Capability Centres",
];

export const contact = {
  eyebrow: "Let’s talk",
  title: "Let’s build the integrated people solution, together.",
  sub:
    "From org design to rewards, analytics, culture and fractional leadership — one practitioner-led partner across the full people agenda. Tell me what you’re building.",
};
