/**
 * Copy for /hospitality: the Hospitality sector page (technical-specs/59-landing-page-v2 task 14 §3, R3). New page;
 * same template as /warehouses, so the two sector pages read as one family.
 */

export const hero = {
  eyebrow: "Where we work: hospitality",
  headline: "Rooms, laundry and food service — real work, ready to teach machines.",
  underline:
    "Rancada captures, simulates, trains and supervises robots on the work your team already does, with consent and a share of the revenue for your site.",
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
  "What is Rancada?",
  "Do we need new hardware or software?",
  "What about our workers' privacy?",
  "Is it AI?",
];
