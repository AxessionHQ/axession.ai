/**
 * Copy for /hospitality: the Hospitality sector page. Same template as /warehouses, so the two sector pages read as one family.
 */

export const hero = {
  eyebrow: "Where we work: hospitality",
  headline: "Trained hospitality professionals, teaching machines real work.",
  // Previous underline (capability-first, replaced 2026-11-30 by the hybrid positioning decision):
  // underline:
  //   "Axession captures, simulates, trains and supervises robots on the work your team already does, with consent and a share of the revenue for your site.",
  underline:
    "Your trained team demonstrates the work robots need to learn and helps evaluate them, with consent and a share of the revenue for your site.",
};

export const examples = {
  eyebrow: "What this looks like",
  heading: "Real tasks, real stations.",
  items: [
    { title: "Bed-making & room turnover", body: "First-person and hand-tracking video of a full room turnover, including the checks and recoveries, labelled to a robotics team's spec." },
    { title: "Linen & laundry", body: "Folding, sorting and handling tasks captured at a working laundry station." },
    { title: "Food & table service", body: "Table setting, tray handling and food-service tasks, captured with guest and staff consent." },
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
