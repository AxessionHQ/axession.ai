/**
 * Copy for /terms and /privacy, rendered by components/legal/LegalPage.tsx.
 *
 * Written for the current business (BUSINESS-CONTEXT.md): capture, simulate, train and supervise robots on real work
 * done by skilled people, with consent, at partner sites in the Philippines. Not legal advice: both documents need a
 * review by Philippine counsel before launch, and the registered name and address must be filled in once the
 * Philippine entity is registered (search for ENTITY_PLACEHOLDER).
 *
 * Copy rules still apply here: no prices, no certification claims, and never frame robots as replacing workers.
 */

/** A paragraph: plain text, or a bold lead-in label followed by text. */
export type LegalPara = string | { label: string; text: string };
/** A block in a section: a paragraph, or a bulleted list of paragraphs. */
export type LegalBlock = LegalPara | { list: LegalPara[] };
export type LegalSection = { id: string; title: string; body: LegalBlock[] };
export type LegalDoc = {
  title: string;
  description: string;
  intro: string;
  sections: LegalSection[];
};

/** Shown until the Philippine entity is registered. Replace in both documents when it is. */
export const ENTITY_PLACEHOLDER = "[Registered company name and address to be added on registration]";

export const LEGAL_EMAIL = "legal@axession.ai";
export const PRIVACY_EMAIL = "privacy@axession.ai";
export const SUPPORT_EMAIL = "support@axession.ai";

export const terms: LegalDoc = {
  title: "Terms of Use",
  description:
    "The terms for using the Axession website and contacting us, and how our work with robotics teams, partner sites and workers is agreed.",
  intro:
    "These terms cover your use of axession.ai and anything you send us through it. Work with Axession itself, whether you are a robotics or AI team, a partner site or a worker taking part in a capture, is always set out in a separate written agreement.",
  sections: [
    {
      id: "who-we-are",
      title: "1. Who we are",
      body: [
        "Axession (\"Axession\", \"we\", \"us\") teaches machines real work. We capture real tasks done by skilled people, with consent, and turn them into data, simulation-ready scans, teleoperated demonstrations and remote supervision for robotics and AI teams, starting with hospitality, warehouses and logistics in the Philippines.",
        "Axession is being registered as a Philippine company. Until registration is complete, the registered name and address below are placeholders.",
        ENTITY_PLACEHOLDER,
      ],
    },
    {
      id: "accepting",
      title: "2. Accepting these terms",
      body: [
        "By using this website, you agree to these terms and to our Privacy Policy. If you don't agree, please don't use the site.",
        "If you use the site on behalf of a company, you confirm that you are allowed to accept these terms for it.",
      ],
    },
    {
      id: "what-we-do",
      title: "3. What we do",
      body: [
        "The website describes four capabilities:",
        {
          list: [
            { label: "Capture:", text: "real work recorded with consent by skilled people, including first-person video and hand tracking, labelled in the format a buyer asks for." },
            { label: "Simulate:", text: "simulation-ready scans of real rooms, floors and stations." },
            { label: "Train:", text: "teleoperated demonstrations and scored test runs on real tasks, by trained operators." },
            { label: "Supervise:", text: "remote operators who step in when a robot gets stuck, and log every fix." },
          ],
        },
        "Each capability on the site carries a status (for example \"Pilot with partners\", \"Partnering\" or \"Exploring\"). The status shows how far along it is. Nothing on the site is an offer to provide a service, and nothing marked as a pilot, partnership or exploration is promised as available or by any date.",
      ],
    },
    {
      id: "agreements",
      title: "4. Our work is agreed in writing",
      body: [
        "We only start work under a written agreement, and that agreement takes priority over these terms:",
        {
          list: [
            { label: "Robotics and AI teams:", text: "a project agreement and a data licence set out the scope, specification, delivery, acceptance, fees, and how the data may be used." },
            { label: "Partner sites (hotels, warehouses, plants, docks, training centres):", text: "a site agreement sets out what may be captured and where, how the site's process information is protected, and the site's share of data revenue." },
            { label: "Workers and operators:", text: "each person who takes part gives their own informed, written consent before any capture, and is paid as agreed. Taking part is voluntary." },
          ],
        },
      ],
    },
    {
      id: "consent-and-rights",
      title: "5. Consent and rights",
      body: [
        "These principles apply to all of our capture work and are written into our agreements:",
        {
          list: [
            "No capture without a signed site agreement and the opt-in of every worker who appears.",
            "Faces, and anything that identifies a person or a site's trade secrets, are masked before data leaves our control.",
            "Every clip has a chain-of-custody record: where and when it was captured, under which consents, and who has received it.",
            "Partner sites share in the revenue from data captured at their site.",
            "Our work is meant to make work safer and better, and to pay the people who teach machines fairly for what they teach.",
          ],
        },
        "How workers' personal data is handled is set out in our Privacy Policy.",
      ],
    },
    {
      id: "licensing",
      title: "6. Data licensing",
      body: [
        "Unless an agreement says otherwise, Axession owns the datasets it produces, subject to the consents and site agreements behind them. We license them in two main ways:",
        {
          list: [
            { label: "Library licence:", text: "non-exclusive use of existing data." },
            { label: "Time-limited exclusive capture:", text: "data captured to a buyer's specification, for that buyer's use alone for an agreed period, after which it may return to our library." },
          ],
        },
        "Every licence limits use to training, evaluating and operating robots and AI systems, and forbids any attempt to re-identify the people shown.",
      ],
    },
    {
      id: "fees",
      title: "7. Fees",
      body: [
        "We don't publish prices. Fees, payment terms and any revenue share are agreed in writing before work starts.",
      ],
    },
    {
      id: "using-the-site",
      title: "8. Using the website",
      body: [
        "You may use the site for lawful purposes only. You must not:",
        {
          list: [
            "try to break, overload or gain unauthorised access to the site or the systems behind it;",
            "send spam, malware, or false or misleading information through our forms;",
            "copy the site's content for commercial use, or scrape it in bulk, without our written permission.",
          ],
        },
        "Please don't send confidential information through the contact form. If we need it, we will agree a non-disclosure agreement first.",
      ],
    },
    {
      id: "ai",
      title: "9. Automated tools",
      body: [
        "We use AI models to help read, match, label and draft our work. People check uncertain results, and our clients and partners approve what is sent on their behalf.",
      ],
    },
    {
      id: "ip",
      title: "10. Intellectual property",
      body: [
        "The website, its text, design, illustrations and the Axession name and logo belong to Axession or its licensors. Using the site doesn't give you any right to them.",
        "Ownership of data, scans and recordings made in our work is set out in the agreement for that work.",
      ],
    },
    {
      id: "disclaimers",
      title: "11. Disclaimers",
      body: [
        "The website is provided \"as is\". We try to keep it accurate and available, but we don't guarantee that it is complete, current or free of errors, or that it will always be available.",
        "Nothing on the site is a promise about how any robot or AI system will perform. Any commitment about our work is made only in a written agreement.",
      ],
    },
    {
      id: "liability",
      title: "12. Limitation of liability",
      body: [
        "To the extent the law allows, Axession is not liable for any indirect or consequential loss, or for any loss of profit, business or data, arising from your use of the website. Nothing in these terms limits liability that cannot be limited under Philippine law.",
        "Liability for our work is set out in the agreement for that work.",
      ],
    },
    {
      id: "links",
      title: "13. Links to other sites",
      body: [
        "The site may link to other websites, such as sources for figures we quote or our LinkedIn page. We don't control them and aren't responsible for their content or privacy practices.",
      ],
    },
    {
      id: "law",
      title: "14. Governing law",
      body: [
        "These terms are governed by the laws of the Republic of the Philippines. Any dispute about them will be heard by the competent courts of the Philippines.",
      ],
    },
    {
      id: "changes",
      title: "15. Changes to these terms",
      body: [
        "We may update these terms as our work develops. The date at the top shows the latest version. Changes apply from the day they are posted; written agreements change only as they themselves allow.",
      ],
    },
    {
      id: "contact",
      title: "16. Contact",
      body: [
        { label: "Legal questions:", text: LEGAL_EMAIL },
        { label: "Everything else:", text: SUPPORT_EMAIL },
        ENTITY_PLACEHOLDER,
      ],
    },
  ],
};

export const privacy: LegalDoc = {
  title: "Privacy Policy",
  description:
    "How Axession collects, uses and protects personal data: website visitors, people who contact us or apply to work with us, partner sites, and workers who take part in captures.",
  intro:
    "Axession teaches machines real work, which means recording real people doing real tasks. That makes privacy and consent central to everything we do. This policy explains what personal data we collect, why, who receives it, and the rights you have under the Philippine Data Privacy Act of 2012 (Republic Act No. 10173).",
  sections: [
    {
      id: "who-we-are",
      title: "1. Who we are and who this covers",
      body: [
        "Axession (\"Axession\", \"we\", \"us\") is the personal information controller for the data described here. Axession is being registered as a Philippine company; the registered name and address will be added on registration.",
        ENTITY_PLACEHOLDER,
        "This policy covers:",
        {
          list: [
            "visitors to axession.ai;",
            "people who contact us, including staff of robotics and AI teams, partner sites and training centres;",
            "people who apply to work with us through our application page (axession.ai/operators);",
            "workers and operators who take part in captures, demonstrations, test runs or remote supervision;",
            "other people who may appear in a recording at a partner site, such as co-workers or guests.",
          ],
        },
      ],
    },
    {
      id: "what-we-collect",
      title: "2. What we collect",
      body: [
        { label: "When you contact us:", text: "your name, work email, company, and, if you give them, your role, phone number, message and who you are (for example a robotics team or a hotel). Partner enquiries can also include the type of site, number of sites, region and whether the site has CCTV. We record the page the form was sent from." },
        { label: "When you apply to work with us:", text: "your name, email, mobile number and city; the roles you're interested in; your current or most recent job; your background, experience and a short written answer in English; your internet set-up, shift availability and languages; whether you could take part in self-paced learning and get an NBI clearance; how you heard about us and who referred you; and the post or channel your link came from. We don't ask for IDs, photos, your birthday or salary history." },
        { label: "When you visit the site:", text: "usage data collected through Google Analytics (pages viewed, device and browser type, approximate location) and the signals Google reCAPTCHA uses to tell people from bots." },
        { label: "When you take part in a capture (workers and operators):", text: "your consent record; your name, contact details and payment details so we can pay you; and the recordings themselves, which can include first-person video, hand and body movement (hand tracking), images of your face and body before masking, your voice, and labels describing the task. For test runs and remote supervision, we also record operator actions and session logs. We may record training and skill information, such as quality scores against the standards you are trained on." },
        { label: "At partner sites:", text: "scans and recordings of rooms, floors and stations, which may incidentally show other people. We work to avoid recording anyone who hasn't agreed, and mask anyone who appears." },
        { label: "From partner sites and buyers:", text: "business contact details of the people we work with, and the details needed to run our agreements." },
        "We don't ask for sensitive personal information (such as health, religion or government ID numbers) unless the law requires it for payment or tax purposes.",
      ],
    },
    {
      id: "why",
      title: "3. Why we use it, and our legal basis",
      body: [
        {
          list: [
            { label: "To reply to you and follow up on your enquiry:", text: "our legitimate interest in responding to people who contact us." },
            { label: "To consider you for paid work, and contact you about it, when you apply:", text: "your consent, given on the application form. Only the hiring team can see applications." },
            { label: "To record, label and de-identify captures, and to license the de-identified data to robotics and AI teams for training, evaluating and operating robots and AI systems:", text: "the written consent of each worker who takes part, and our agreements with partner sites." },
            { label: "To pay workers and partner sites:", text: "our agreements with them, and our legal obligations for tax and accounting." },
            { label: "To run test runs and remote supervision sessions:", text: "our agreements with buyers and sites, and the consent of the operators involved." },
            { label: "To keep the site secure and understand how it is used:", text: "our legitimate interest in a working, secure website." },
            { label: "To meet legal obligations and defend legal claims:", text: "the requirements of law." },
          ],
        },
        "We don't use personal data for decisions that have legal or similarly significant effects on you based solely on automated processing.",
      ],
    },
    {
      id: "consent",
      title: "4. Consent and capture",
      body: [
        "Before anything is recorded at a site:",
        {
          list: [
            "the site signs an agreement with us that sets out what may be recorded, where and when;",
            "each worker is told, in plain language, what will be recorded, how it will be used, who may receive it, and how they are paid, and then gives written consent;",
            "taking part is voluntary. Our site agreements require that saying no, or later withdrawing, does not affect anyone's job;",
            "only adults (18 and over) take part.",
          ],
        },
        "In guest-facing places such as hotel rooms and restaurants, we record only with the consent of the staff and any guest who could appear, or when no guests are present.",
        { label: "Masking:", text: "faces, and anything that identifies a person or a site's trade secrets, are masked before data leaves our control. Unmasked recordings are kept only by Axession, for as long as needed to label and check the data." },
        { label: "Chain of custody:", text: "every clip is logged with where and when it was captured, the consents behind it, and every party that has received it." },
        { label: "Withdrawing consent:", text: "you can withdraw your consent at any time by contacting us. We will stop any further capture and remove your recordings from our library and from future licences. Data already delivered to a buyer before you withdrew may remain with that buyer under its licence, which forbids any attempt to identify you." },
      ],
    },
    {
      id: "sharing",
      title: "5. Who receives your data",
      body: [
        {
          list: [
            { label: "Robotics and AI teams:", text: "receive de-identified capture data under a written licence that limits its use to training, evaluating and operating robots and AI systems, and forbids re-identification. Licensing this data is the core of our business, and it happens only under the consents above." },
            { label: "Partner sites:", text: "may receive recordings made at their own site, under their site agreement." },
            { label: "Service providers:", text: "companies that host, store and process data for us under contract, including Google (email, the spreadsheet behind our contact and application forms, Analytics and reCAPTCHA), cloud storage and computing providers, labelling tools, and AI model providers that process data on our instructions." },
            { label: "Authorities:", text: "where the law requires it." },
            { label: "A buyer of our business:", text: "if Axession is sold or merged, under the same protections." },
          ],
        },
        "We don't sell contact details or other personal data for marketing.",
      ],
    },
    {
      id: "transfers",
      title: "6. International transfers",
      body: [
        "Many robotics and AI teams, and some of our service providers, are outside the Philippines. When personal data, including de-identified capture data, goes abroad, we stay accountable for it as the Data Privacy Act requires and protect it with contracts that give it the same level of protection as this policy.",
      ],
    },
    {
      id: "security",
      title: "7. Security",
      body: [
        "We protect personal data with encryption in transit and at rest, access limited to the people who need it, separate storage for unmasked recordings, and chain-of-custody logs for capture data. We do not currently hold any third-party security certification or audit report, and we will say so here when we do.",
        "No system is completely secure. If a breach affects your personal data, we will notify you and the National Privacy Commission as the law requires.",
      ],
    },
    {
      id: "retention",
      title: "8. How long we keep it",
      body: [
        {
          list: [
            { label: "Enquiries:", text: "for up to two years after our last contact with you, unless they lead to an agreement, or until you ask us to delete them." },
            { label: "Applications:", text: "deleted within 6 months if you're not selected. If you join our candidate pool, we keep your application while you're in it, until you ask us to delete it." },
            { label: "Unmasked recordings:", text: "only as long as needed to label, mask and check the data, and no longer than the site agreement allows." },
            { label: "De-identified capture data:", text: "for as long as it is in our library or under licence, unless consent is withdrawn (section 4)." },
            { label: "Consent and chain-of-custody records:", text: "for as long as we hold or license any data they cover, and afterwards for as long as needed to show that consent was given." },
            { label: "Payment and tax records:", text: "for the periods Philippine law requires." },
          ],
        },
        "When we no longer need personal data, we delete it or make it anonymous.",
      ],
    },
    {
      id: "rights",
      title: "9. Your rights",
      body: [
        "Under the Data Privacy Act, you have the right to:",
        {
          list: [
            "be informed about how your personal data is processed;",
            "access your personal data;",
            "object to processing, and withdraw consent at any time;",
            "have inaccurate data corrected;",
            "have your data erased or blocked;",
            "receive your data in a portable format;",
            "be compensated for damages caused by inaccurate, unlawfully obtained or unauthorised use of your data;",
            "complain to the National Privacy Commission (privacy.gov.ph).",
          ],
        },
        `To use any of these rights, email ${PRIVACY_EMAIL}. We reply within 30 days, and may ask you to confirm who you are first.`,
      ],
    },
    {
      id: "cookies",
      title: "10. Cookies",
      body: [
        "The site has no accounts or logins. It uses:",
        {
          list: [
            { label: "Google Analytics cookies,", text: "to count visits and see which pages are used;" },
            { label: "Google reCAPTCHA,", text: "on the contact form, to keep out spam. Google's privacy policy and terms apply to it." },
          ],
        },
        "You can block or delete cookies in your browser settings. The site still works without them, though the contact form needs reCAPTCHA to send.",
      ],
    },
    {
      id: "children",
      title: "11. Children",
      body: [
        "The site isn't meant for anyone under 18, and only adults take part in our captures. If a child appears in a recording by accident, they are masked or the recording is deleted. If you think we hold a child's data, please contact us and we will delete it.",
      ],
    },
    {
      id: "changes",
      title: "12. Changes to this policy",
      body: [
        "We may update this policy as our work develops. The date at the top shows the latest version. If a change affects how we use data that people have consented to, we will ask for new consent where the law requires it.",
      ],
    },
    {
      id: "contact",
      title: "13. Contact and data protection officer",
      body: [
        `Until a data protection officer is appointed, our founder handles all privacy questions and requests. Email ${PRIVACY_EMAIL}.`,
        { label: "Other questions:", text: SUPPORT_EMAIL },
        ENTITY_PLACEHOLDER,
      ],
    },
  ],
};
