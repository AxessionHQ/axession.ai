/**
 * Homepage copy, one object per section, in the order rendered (positioning: BUSINESS-CONTEXT.md). The hero
 * states the mission ("We teach machines real work"), the capabilities are generic (capture, simulate, train,
 * supervise, not logistics-only), and "Where we work" names the two spotlight sectors (hospitality, warehouse &
 * logistics) plus an open "other use cases" list.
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
  // Previous eyebrow (data-first positioning, replaced 2026-11-30 by the hybrid positioning decision):
  // eyebrow: "Real-world data for physical AI",
  eyebrow: "The expert workforce for robot learning",
  headline: "We teach machines real work.",
  // Previous underline (capability-first, replaced 2026-11-30 by the hybrid positioning decision):
  // underline:
  //   "Capture, simulate, train and supervise robots on real work, done by skilled people in service and supply chain operations.",
  underline:
    "Demonstrations, evaluations and remote operation for your robots, by skilled hospitality and warehouse professionals, delivered as training-ready data.",
  primaryCta: { label: "Talk to us", href: "#contact" },
  secondaryCta: { label: "What we do ↓", href: "#capabilities" },
};

/**
 * What we do: four capabilities. "extras" are
 * "Also available" lines, tagged "Exploring" by CapabilityExtras so the page never claims unproven work.
 */
export const pillars = {
  eyebrow: "What we do",
  // Previous (replaced 2026-11-30, hybrid positioning): heading: "Capture. Simulate. Train. Supervise.",
  // Previous (replaced 2026-11-30, hybrid positioning): sub: "Start with one. Each one runs on the same real work.",
  heading: "Skilled people at every step of your robot's learning.",
  sub: "Hospitality and warehouse professionals, working in real sites. Start with one; each step builds on the same work.",
  items: [
    {
      figure: "capture",
      // Previous (replaced 2026-11-30, hybrid positioning): title: "Capture",
      // Previous (replaced 2026-11-30, hybrid positioning): line: "Real work recorded with consent by skilled people: first-person video and hand tracking, including the mistakes and recoveries, labelled in your format.",
      title: "Demonstrate",
      line: "Our professionals do the real task while we record it, with consent: first-person video and hand tracking, mistakes and recoveries included, labelled in your format.",
      status: "pilot" as Status,
      statusLabel: "Pilot with partners",
      href: "/partners",
      extras: [] as string[],
    },
    {
      figure: "simulate",
      title: "Simulate",
      // Previous (replaced 2026-11-30, hybrid positioning): line: "Sim-ready scans of real rooms, floors and stations, so you can train on the place you'll deploy to.",
      line: "Sim-ready scans of the real rooms, floors and stations where our people work, so you train on the place you'll deploy to.",
      status: "partnering" as Status,
      statusLabel: "Exploring",
      extras: [] as string[],
    },
    {
      figure: "train",
      // Previous (replaced 2026-11-30, hybrid positioning): title: "Train",
      // Previous (replaced 2026-11-30, hybrid positioning): line: "Teleoperated demonstrations and scored test runs on real tasks, by trained operators, human and robot in the same scene.",
      title: "Evaluate",
      line: "Our people run and score your robot on real tasks (success, failure, recovery) next to how a professional does it, in the same scene.",
      status: "partnering" as Status,
      statusLabel: "Partnering",
      href: "/partners",
      // Previous (replaced 2026-11-30, hybrid positioning): extras: ["Scored evaluation runs on real tasks (success, failure, recovery)."], (now in the card line)
      extras: [] as string[],
    },
    {
      figure: "supervise",
      // Previous (replaced 2026-11-30, hybrid positioning): title: "Supervise",
      // Previous (replaced 2026-11-30, hybrid positioning): line: "Remote operators who step in when your robot gets stuck, and log every fix so the next one is automatic.",
      title: "Operate",
      line: "Trained operators step in remotely when your robot gets stuck, and log every fix so the next one is automatic.",
      status: "partnering" as Status,
      statusLabel: "Exploring",
      extras: [] as string[],
    },
  ],
};

/** Where we work: the two spotlight sectors, plus other use cases we're open to. */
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
 * Physical-AI thesis, sector-neutral.
 */
export const thesis = {
  heading: "Robots learn in labs. Real work happens everywhere else.",
  body: "Most physical-AI data comes from labs and staged tasks. The work robots will have to do, like turning a hotel room, picking a mixed order or loading a truck, happens in busy, real places, done by skilled people. That's where robots still fail.",
};

/** Why Axession: four differentiators. */
export const why = {
  eyebrow: "Why Axession",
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

/** Partner with us: sites and training centres. */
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
      title: "Build at home",
      line: "Automation built and serviced here, with the robot makers we work with.",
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

/** Contact section copy by request type (/partners, /warehouses, /hospitality). */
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

/**
 * FAQ: one shared list. Sector pages and /partners pick their questions by exact text (`faqQuestions` in each page's
 * content file), and lib/schema.ts turns the visible subset into FAQPage structured data. Answers are written to be
 * quoted on their own by search and answer engines, so each one names Axession and stands without context.
 */
export const faq: { question: string; answer: string }[] = [
  {
    question: "What is Axession?",
    answer:
      "Axession teaches machines real work. It captures real tasks done by skilled people, with consent, and turns them into data, simulation-ready scans, teleoperated demonstrations and remote supervision for robotics and AI teams, starting with hospitality, warehouses and logistics in the Philippines. Its long-term aim is to build automation at home for the industries it serves.",
  },
  {
    question: "Who is Axession for?",
    answer:
      "Axession works with robotics and AI teams that need real-world data, demonstrations, test runs or remote supervision for their robots. It also partners with hotels, warehouses, plants and training centres whose skilled teams do the work, and who earn a share of the revenue from it.",
  },
  {
    question: "What kind of work does Axession capture?",
    answer:
      "Axession starts with hospitality (bed-making, room turnover, linen folding, table setting) and warehouse and logistics work (mixed-order picking, palletising, truck loading, cold storage). It is open to other use cases, including household and care, maritime, cold chain, food processing, post-harvest agriculture and electronics assembly.",
  },
  {
    question: "How is the data captured?",
    answer:
      "Skilled people wear first-person cameras and hand tracking while they do real tasks in working sites. Axession records the mistakes and recoveries as well as the clean runs, then labels and delivers the data in the format the robotics team asks for.",
  },
  {
    question: "What is available today?",
    answer:
      "Capture of real work is running in pilots with partners. Simulation-ready scans, teleoperated training and remote supervision are being built with partners and are not yet generally available. Talk to Axession about what you need.",
  },
  {
    question: "Does a site need new hardware or software?",
    answer:
      "No. Axession brings the capture equipment a project needs and works around the site's normal operations. Nothing has to be installed in the site's own systems.",
  },
  {
    question: "What about workers' privacy and consent?",
    answer:
      "Every worker opts in in writing, and taking part is voluntary. Faces and trade secrets are masked, every clip has a chain-of-custody record, and Axession follows the Philippine Data Privacy Act. Workers are paid for their work, and the site shares in the data revenue.",
  },
  {
    question: "How does a partner site earn?",
    answer:
      "A partner site earns a share of the revenue from data captured there, set out in a written site agreement before any capture. Sites also get first access to the robots and automation that come out of the work.",
  },
  {
    question: "How is the data licensed?",
    answer:
      "Most Axession data is available on a non-exclusive library licence. Robotics teams that want an edge can commission a time-limited exclusive capture: theirs alone for an agreed period, then back in the library. Every licence limits use to training and running robots and AI systems and forbids re-identifying anyone. Prices are agreed directly, not published.",
  },
  {
    question: "Does Axession use AI?",
    answer:
      "Yes. Axession uses AI models to help label, check and organise the data, and people review uncertain results. The work itself is done, and consented to, by real people.",
  },
  {
    question: "Does Axession work outside the Philippines?",
    answer:
      "Axession starts in the Philippines and works with robotics and AI teams anywhere. Talk to us about sites in other countries.",
  },
];
