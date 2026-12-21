/**
 * Copy for /operators: the application page for the people who teach, test and run robots with us.
 *
 * Source: the operator apply page spec (re-scoped 2026-12-21) and the candidate pool kit, §2. Three roles open now;
 * remote operators come later. Light theme; the form sits right under the page header. The form posts to the same
 * Apps Script as the contact form, as request type "apply", and lands on its own tab ("Applicants"). Payload keys in components/operators/ApplyForm.tsx match the script.
 *
 * Copy rules: no pay amounts (the site shows no prices), no "job opening" promises, never frame robots as
 * replacing workers.
 */

export const hero = {
  eyebrow: "Join the team · Manila",
  headline: "Join the Proving Ground",
  underline:
    "Apply to work with us in Manila as a demonstrator, a student or our operations lead. Remote robot operator roles come later. It takes about five minutes, and no CV, IDs or photos are needed.",
  note: "We're early. This is a candidate pool, not a job opening today. We review applications weekly and will contact you about the next step.",
};

/** Roles in the form's "Which roles interest you?" question. Each value is what the sheet stores. */
export const roles = [
  "Proving Ground and Operations Lead",
  "Demonstrator (housekeeping or laundry)",
  "Student (mechatronics, ECE or CS)",
  "Remote robot operator (later)",
];

/** Options for the application form (candidate pool kit, §2, plus the 12-21 addendum). */
export const form = {
  background: [
    "BPO monitoring, NOC or dispatch",
    "Tech support",
    "Mechatronics, ECE or CS student or graduate",
    "TESDA NC II",
    "Drone pilot",
    "Hotel, housekeeping or laundry work",
    "Warehouse work",
    "Gamer",
    "Other",
  ],
  shifts: [
    "Day PH (Asia-Pacific hours: Japan, Korea, Singapore, Australia)",
    "Night PH (US hours)",
    "Weekends",
  ],
  languages: ["Japanese", "Korean", "Mandarin", "None of these"],
  consent:
    "I agree that Axession keeps my answers to consider me for paid work, that only the hiring team can see them, and that they are deleted within 6 months if I'm not selected.",
  button: "Send application",
  success: "Thanks for applying. We review applications weekly and will email you about the next step.",
};
