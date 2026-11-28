/**
 * Homepage copy, one object per section, in the order rendered. Rewritten for the mission/vision direction
 * (decided 2026-11-28; technical-specs/59-landing-page-v2/tasks/14-mission-and-sectors-revision.md): the hero
 * states the mission ("We teach machines real work"), the capabilities are generic (capture, simulate, train,
 * supervise, not logistics-only), and "Where we work" names the two spotlight sectors (hospitality, warehouse &
 * logistics) plus an open "other use cases" list. Replaces task 12's "training ground for autonomous logistics"
 * narrative and the earlier Plant Desk / Floor Truth Check offer (dropped, task 14 §2 R2).
 *
 * No prices on the site. The homepage contact form is the short "I'm a…" form (simpleContact); sector pages and
 * /partners use the two-option form (partner, call) in finalCta.
 * Rendered by components/homepage/* and read by lib/schema.ts, so the FAQ and the steps in the markup and in the
 * structured data can't drift apart.
 */

export type Status = "available" | "pilot" | "partnering";

export const STATUS_LABEL: Record<Status, string> = {
  available: "Available",
  pilot: "Pilot with partners",
  partnering: "Partnering",
};

export const hero = {
  eyebrow: "Real-world data for physical AI",
  headline: "We teach machines real work.",
  underline:
    "Capture, simulate, train and supervise robots on real work, done by skilled people in service and supply chain operations.",
  primaryCta: { label: "Talk to us", href: "#contact" },
  secondaryCta: { label: "What we do ↓", href: "#capabilities" },
};

/**
 * What we do (task 14 §3.3): four capabilities, not three. "Simulate" and "supervise" are new; "train" replaces
 * "test" (On-site robot testing) and folds in the teleoperated-demonstration extra. "extras" are task-12-style
 * "Also available" lines, tagged "Exploring" by CapabilityExtras so the page never claims unproven work.
 */
export const pillars = {
  eyebrow: "What we do",
  heading: "Capture. Simulate. Train. Supervise.",
  sub: "Start with one. Each one runs on the same real work.",
  items: [
    {
      figure: "capture",
      title: "Capture",
      line: "Real work recorded with consent by skilled people: first-person video and hand tracking, including the mistakes and recoveries, labelled in your format.",
      status: "pilot" as Status,
      statusLabel: "Pilot with partners",
      href: "/partners",
      extras: [] as string[],
    },
    {
      figure: "simulate",
      title: "Simulate",
      line: "Sim-ready scans of real rooms, floors and stations, so you can train on the place you'll deploy to.",
      status: "partnering" as Status,
      statusLabel: "Exploring",
      extras: [] as string[],
    },
    {
      figure: "train",
      title: "Train",
      line: "Teleoperated demonstrations and scored test runs on real tasks, by trained operators, human and robot in the same scene.",
      status: "partnering" as Status,
      statusLabel: "Partnering",
      href: "/partners",
      extras: ["Scored evaluation runs on real tasks (success, failure, recovery)."],
    },
    {
      figure: "supervise",
      title: "Supervise",
      line: "Remote operators who step in when your robot gets stuck, and log every fix so the next one is automatic.",
      status: "partnering" as Status,
      statusLabel: "Exploring",
      extras: [] as string[],
    },
  ],
};

/** Where we work (new, task 14 §3.4): the two spotlight sectors, plus other use cases we're open to. */
export const sectors = {
  eyebrow: "Where we work",
  heading: "Starting where skilled hands do the work.",
  spotlight: [
    {
      icon: "box",
      title: "Warehouse & logistics",
      line: "Picking, packing, loading and cold rooms, in working warehouses, plants and docks.",
      examples: "Mixed-order picking · palletising · truck loading · cold storage",
      href: "/warehouses",
    },
    {
      icon: "concierge",
      title: "Hospitality",
      line: "Rooms, laundry and food service, done by trained hospitality professionals in working hotels and training facilities.",
      examples: "Bed-making · room turnover · linen folding · table setting",
      href: "/hospitality",
    },
  ],
  otherUseCases: ["Household & care", "Maritime", "Cold chain", "Food processing", "Post-harvest agriculture", "Electronics assembly"],
  otherLine: "Something else? Tell us what your robots need to learn.",
  otherHref: "#contact?as=robotics",
};

/**
 * Physical-AI thesis (replaces the task-12 "Robots learn in labs. Work happens on floors." logistics-only framing
 * with a sector-neutral version, task 14 §3.2).
 */
export const thesis = {
  heading: "Robots learn in labs. Real work happens everywhere else.",
  body: "Most physical-AI data comes from labs and staged tasks. The work robots will have to do, like turning a hotel room, picking a mixed order or loading a truck, happens in busy, real places, done by skilled people. That's where robots still fail.",
};

/** Why Rancada (task 14 §3.5): "Skilled people" replaces "Same scene, human and robot" (now folded into Train). */
export const why = {
  eyebrow: "Why Rancada",
  heading: "Built on real work, done by skilled people.",
  items: [
    {
      image: "/images/why/why-skilled.png",
      title: "Skilled people, not gig footage.",
      line: "Work done by trained professionals, scored against the standards they're trained on, so your models learn the right way to do it.",
    },
    {
      image: "/images/why/why-scenes.png",
      title: "Real places, not labs.",
      line: "Hotel rooms, docks, cold rooms and mixed-stock aisles across many sites. Scene variety helps a model work where it hasn't been before.",
    },
    {
      image: "/images/why/why-recovery.png",
      title: "The mistakes, not just the clean runs.",
      line: "Fumbles, re-grips, dropped cartons and recoveries are labelled in detail and delivered in your format, so your models learn what to do when the work goes wrong.",
    },
    {
      image: "/images/why/why-consent.png",
      title: "Consent you can trace.",
      line: "A signed agreement with every site, opt-in from every worker, faces masked, and a chain-of-custody log for every clip.",
    },
  ],
};

/** Partner with us (task 14 §3.6): sites and training centres, not only "warehouse or plant". */
export const operators = {
  eyebrow: "Partner with us",
  heading: "Run a hotel, warehouse or training centre?",
  line: "Earn from the work your team already does, with consent and a share of the revenue, and be first in line when automation arrives.",
  formHref: "#contact",
  siteLinks: [
    { label: "Warehouses & logistics →", href: "/warehouses" },
    { label: "Hospitality →", href: "/hospitality" },
  ],
};

/** Vision band (Now / Next / Future): the mission's own arc, from today's work to our own automation. */
export const horizons = {
  heading: "Emerging nations, building the automated world.",
  sub: "People should spend their lives on work worthy of them. We're building that future here, not just buying it.",
  tiles: [
    {
      icon: "hand",
      title: "Teach",
      line: "Capture, simulate, train and supervise robots for the teams building them.",
      status: "pilot" as Status,
      label: "Now",
    },
    {
      icon: "robot",
      title: "Run",
      line: "Robots working in partner sites, with our operators alongside.",
      status: "partnering" as Status,
      label: "Next",
    },
    {
      icon: "box",
      title: "Build our own",
      line: "Automation made at home, for the industries we serve.",
      status: "partnering" as Status,
      label: "Future",
    },
  ],
};

/** Homepage contact (short form): one form, "I'm a…" instead of request types. */
export const simpleContact = {
  heading: "What should your robots learn?",
  body: "Tell us who you are and the work you have in mind. We reply within one business day.",
  messagePlaceholder: "The work you want robots to learn, or how you'd like to partner.",
  button: "Send",
  success: "Thanks. We'll reply within one business day.",
  audiences: [
    "Robotics or AI team",
    "Hotel or hospitality business",
    "Warehouse or logistics operator",
    "Training centre or agency",
    "Investor",
    "Something else",
  ],
  /** `?as=` presets for the "I'm a…" select. */
  presets: {
    robotics: "Robotics or AI team",
    hospitality: "Hotel or hospitality business",
    warehouse: "Warehouse or logistics operator",
  } as Record<string, string>,
};

/** Contact section copy by request type (/partners, /warehouses, /hospitality). Front end and backend in task 06. */
export const finalCta = {
  byType: {
    partner: {
      heading: "Partner with us",
      body: "A site, a robotics or AI team, or a training centre? Tell us what you're building.",
      button: "Contact partnerships",
      success: "Thanks. We'll reply within one business day.",
    },
    call: {
      heading: "Talk to us",
      body: "A 20-minute call about the work you want robots to learn.",
      button: "Request a call",
      success: "Thanks. We'll reply within one business day with times.",
    },
  },
};

export const faq: { question: string; answer: string }[] = [
  {
    question: "What is Rancada?",
    answer:
      "Rancada teaches machines real work. It captures real tasks done by skilled people, with consent, and turns them into data, simulation-ready scans, teleoperated demonstrations and remote supervision for robotics and AI teams, starting with hospitality, warehouses and logistics in the Philippines. Its long-term aim is to build automation at home for the industries it serves.",
  },
  {
    question: "Do we need new hardware or software?",
    answer:
      "No, to start. We work with what a site already has (phones, existing CCTV) and your current records. Capture rigs are brought in when a project calls for them.",
  },
  {
    question: "What about our workers' privacy?",
    answer:
      "Workers opt in, faces and trade secrets are masked, and we follow the Philippine Data Privacy Act. The site shares in any data revenue.",
  },
  {
    question: "Is it AI?",
    answer:
      "Yes. AI models help read, match and draft the work; people check uncertain results and your team approves what is sent.",
  },
  {
    question: "Do you work outside the Philippines?",
    answer: "We start in the Philippines. Talk to us about other sites.",
  },
  {
    question: "What happens to our data if we stop?",
    answer: "You can export your data, access is revoked, and it is deleted under the agreement.",
  },
];
