/**
 * Copy for /warehouses: the Warehouse & logistics sector page (technical-specs/59-landing-page-v2 task 14 §3, R2).
 * Repurposed from the Plant Desk / Floor Truth Check wedge page (task 07) to a sector page under the new mission:
 * capture, simulate, train and supervise robots on real warehouse and logistics work. The Floor Truth Check offer
 * is dropped (it doesn't fit "we teach machines real work"); the partner-site offer is now the lead.
 */

export const hero = {
  eyebrow: "Where we work: warehouses & logistics",
  headline: "Picking, packing, loading and cold rooms — real work, ready to teach machines.",
  underline:
    "Rancada captures, simulates, trains and supervises robots on the work your floor already does, with consent and a share of the revenue for your site.",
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
  "What is Rancada?",
  "Do we need new hardware or software?",
  "What about our workers' privacy?",
  "Is it AI?",
];
