/**
 * Copy for /partners (robotics and AI teams): capture, simulation, training and supervision, aligned to the four
 * homepage capabilities (technical-specs/59-landing-page-v2 task 14 §1, §3; task 07, design §2, §9). "Channel
 * partners" (CCTV installers, brokers) is dropped: it belonged to the Plant Desk era and doesn't fit robotics buyers.
 */
import type { Status } from "./home";

export const hero = {
  eyebrow: "For robotics and AI teams",
  headline: "Real work, ready for your robots.",
  underline:
    "Rancada captures, simulates, trains and supervises robots on real work done by skilled people in the Philippines, starting with hospitality, warehouses and logistics.",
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

/** Licensing (task 14 §3.9 R7): names the two tiers without prices. */
export const licensing = {
  heading: "Licensing, without the exclusivity trap.",
  body: "Most data is available on a non-exclusive library licence. For an edge your competitors don't have, we also offer time-limited exclusive captures: yours alone for an agreed period, then back in the library. Talk to us about terms.",
};

/** Consent and rights paragraph (design §8 wording rules: never frame robotics as replacing workers). */
export const consent = {
  heading: "Consent and rights, before anything is captured.",
  body: "Every worker opts in, faces and trade secrets are masked, and the site shares in any data revenue. We never frame this as replacing workers — the aim is safer, better work, with consent at every step. A written agreement covers rights and use before capture begins.",
};
