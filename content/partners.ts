/**
 * Copy for /partners (robotics and AI teams): capture, simulation, training and supervision, aligned to the four
 * homepage capabilities.
 */
import type { Status } from "./home";

export const hero = {
  eyebrow: "For robotics and AI teams",
  headline: "Real work, ready for your robots.",
  underline:
    "Axession captures, simulates, trains and supervises robots on real work done by skilled people in the Philippines, starting with hospitality, warehouses and logistics.",
};

export const blocks: { icon: string; title: string; line: string; status: Status; extras?: string[] }[] = [
  {
    icon: "camera",
    title: "Capture",
    line: "First-person and hand-tracking video of real tasks, including the mistakes and recoveries, labelled and delivered in your format; consented, de-identified, rights documented.",
    status: "pilot",
    extras: [],
  },
  {
    icon: "scan",
    title: "Simulate",
    line: "Sim-ready scans of the sites we work with, so you can train in simulation on the place you'll deploy to.",
    status: "partnering",
    extras: [],
  },
  {
    icon: "robot",
    title: "Train",
    line: "Teleoperated demonstrations and scored test runs on real tasks, by trained operators, human and robot in the same scene.",
    status: "partnering",
    extras: ["Scored evaluation runs on real tasks (success, failure, recovery)."],
  },
  {
    icon: "pair",
    title: "Supervise",
    line: "Remote operators who step in when your robot gets stuck, and log every fix so the next one is automatic.",
    status: "partnering",
    extras: [],
  },
];

/** Licensing: names the two tiers without prices. */
export const licensing = {
  heading: "Licensing, without the exclusivity trap.",
  body: "Most data is available on a non-exclusive library licence. For an edge your competitors don't have, we also offer time-limited exclusive captures: yours alone for an agreed period, then back in the library. Talk to us about terms.",
};

/** Consent and rights paragraph (wording rule: never frame robotics as replacing workers). */
export const consent = {
  heading: "Consent and rights, before anything is captured.",
  body: "Every worker opts in, faces and trade secrets are masked, and the site shares in any data revenue. We never frame this as replacing workers — the aim is safer, better work, with consent at every step. A written agreement covers rights and use before capture begins.",
};

/** FAQ subset for /partners, matched by question text against content/home.ts's `faq`. */
export const faqQuestions = [
  "What is Axession?",
  "What is available today?",
  "How is the data captured?",
  "How is the data licensed?",
  "What about workers' privacy and consent?",
  "Does Axession work outside the Philippines?",
];
