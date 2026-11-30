/**
 * Copy for /warehouses: the Warehouse & logistics sector page. Capture, simulate, train and supervise robots on
 * real warehouse and logistics work; the partner-site offer is the lead.
 */

export const hero = {
  eyebrow: "Where we work: warehouses & logistics",
  headline: "Skilled warehouse teams, teaching machines real work.",
  // Previous underline (capability-first, replaced 2026-11-30 by the hybrid positioning decision):
  // underline:
  //   "Axession captures, simulates, trains and supervises robots on the work your floor already does, with consent and a share of the revenue for your site.",
  underline:
    "Your skilled floor team demonstrates the work robots need to learn and helps evaluate them, with consent and a share of the revenue for your site.",
};

export const examples = {
  eyebrow: "What this looks like",
  heading: "Real tasks, real stations.",
  items: [
    { title: "Mixed-order picking", body: "First-person and hand-tracking video of pickers working a mixed-SKU aisle, including the fumbles and recoveries." },
    { title: "Palletising and loading", body: "A packing or dock station, captured to a robotics team's spec, with room for their robot to follow." },
    { title: "Cold storage", body: "Cold-room tasks, where real conditions (racking, packaging, handling in the cold) are hard to find anywhere else." },
  ],
};

/** FAQ subset for this page, matched by question text against content/home.ts's `faq`. */
export const faqQuestions = [
  "What is Axession?",
  "Does a site need new hardware or software?",
  "What about workers' privacy and consent?",
  "How does a partner site earn?",
  "Does Axession use AI?",
];
