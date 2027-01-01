export type Category = "Web" | "Mobile" | "E-commerce" | "Custom software" | "UI/UX";
export const categories: Category[] = ["Web", "Mobile", "E-commerce", "Custom software", "UI/UX"];

export type Project = {
  slug: string; title: string; category: Category; kind: "concept" | "client";
  summary: string; sector: string; overview: string; problem: string; solution: string;
  features: { title: string; text: string }[]; technologies: string[];
  decisions: string[];
  /** Only fill this in with results the client has confirmed in writing. */
  outcomes: { label: string; value: string }[] | null;
  service: string;
};

/**
 * Every entry below is a studio concept with an imaginary business behind it.
 * For real work, set kind: "client" and add verified outcomes.
 */
export const projects: Project[] = [
  {
    slug: "torque", title: "Torque", category: "Custom software", kind: "concept", sector: "Vehicle repair",
    summary: "A single job board for a busy repair workshop.",
    overview: "Torque imagines a repair workshop that runs on a paper diary, phone notes and a parts spreadsheet. It brings bookings, bays, parts and billing into one screen. It is also the product you see taking shape on our homepage.",
    problem: "The front desk, the mechanics and the parts shelf each hold a different version of the day. A customer calls to ask about their car and three people have to stop work to answer.",
    solution: "One live schedule that everybody reads from. Booking a job reserves the bay, checks the parts and opens the invoice, so the answer to a customer's question is already on screen.",
    features: [
      { title: "Bay schedule", text: "Jobs sit on a timeline by bay, and gaps are easy to spot." },
      { title: "Parts check", text: "Low stock appears when a job is booked, before the car arrives." },
      { title: "Running invoice", text: "Labour and parts are added as the work happens." },
      { title: "Owner updates", text: "Customers receive a message when the job status changes." },
    ],
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    decisions: ["The schedule takes most of the screen because it answers most questions.", "Only one button is highlighted at any time: new booking.", "Mechanics get a phone view with today's jobs only."],
    outcomes: null, service: "custom-software",
  },
  {
    slug: "loomfolk", title: "Loomfolk", category: "E-commerce", kind: "concept", sector: "Handloom textiles",
    summary: "A store where every cloth is shown by its weave.",
    overview: "Loomfolk is a concept store for handwoven throws, towels and yardage. Cloth is hard to buy on a screen, so the whole store is organised around pattern, weight and use.",
    problem: "Textile stores often show small lifestyle photographs. Shoppers cannot judge the scale of a pattern, the weight of the cloth or whether two pieces go together.",
    solution: "Each product leads with its weave at full size, followed by weight and dimensions in plain terms. Customers can compare cloth side by side and check out as a guest.",
    features: [
      { title: "Weave-first catalogue", text: "Patterns fill the page so detail is easy to judge." },
      { title: "Use-based filters", text: "Browse by what the cloth is for, as well as by type." },
      { title: "Side-by-side view", text: "See two pieces together before choosing." },
      { title: "Short checkout", text: "Delivery cost is visible in the cart, and no account is needed." },
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Webhooks"],
    decisions: ["Patterns are drawn from thread counts, so they stay sharp at any size.", "Price and delivery are shown together from the first screen.", "The interface uses very little colour so that the cloth can carry it."],
    outcomes: null, service: "ecommerce",
  },
  {
    slug: "nadi", title: "Nadi", category: "Mobile", kind: "concept", sector: "Healthcare",
    summary: "A clinic queue you can wait in from anywhere.",
    overview: "Nadi is a concept app for neighbourhood clinics that see patients by token. It shows a live place in the queue and tells people when to set off.",
    problem: "Token systems mean sitting in a crowded room without knowing how long is left. Leaving for ten minutes can mean losing your turn.",
    solution: "Patients take a token on their phone and watch the queue move. The app estimates when to leave based on the pace of the clinic that day.",
    features: [
      { title: "Live token", text: "Your number and the current number, readable at a glance." },
      { title: "Leave-now alert", text: "A notification when it is time to set off." },
      { title: "Family profiles", text: "Hold a place for a parent or child." },
      { title: "Works on weak signal", text: "The last known position stays visible offline." },
    ],
    technologies: ["React Native", "TypeScript", "Node.js", "Supabase"],
    decisions: ["The number is the interface, and everything else supports it.", "Waiting time is given as a range because clinics are unpredictable.", "Text is large by default for older patients."],
    outcomes: null, service: "mobile-app-development",
  },
  {
    slug: "saltline", title: "Saltline", category: "Web", kind: "concept", sector: "Hospitality",
    summary: "A coastal guesthouse site that sells the quiet.",
    overview: "Saltline is a concept website for a six-room guesthouse by the sea. It replaces the usual wall of room photos with a slow walk through a day at the house.",
    problem: "Small guesthouses depend on listing sites, where every property looks the same and commission takes a share of each booking.",
    solution: "A direct booking site with a point of view. The page follows the day from sunrise to evening, and availability stays within reach the whole way down.",
    features: [
      { title: "Day-long story", text: "Colour and content shift from morning to night as you scroll." },
      { title: "Always-on booking bar", text: "Dates and guests can be changed from any point on the page." },
      { title: "Tide and light", text: "Useful local details for planning a stay." },
      { title: "Light on data", text: "Illustration replaces heavy photography on slow connections." },
    ],
    technologies: ["Next.js", "GSAP", "Tailwind CSS", "Vercel"],
    decisions: ["Rooms are described by what you wake up to.", "The booking bar is the only fixed element.", "All scenery is drawn in code and weighs very little."],
    outcomes: null, service: "web-development",
  },
  {
    slug: "pocket-ledger", title: "Pocket Ledger", category: "UI/UX", kind: "concept", sector: "Small retail",
    summary: "Bookkeeping redesigned around the shopkeeper's notebook.",
    overview: "Pocket Ledger is a design study. It asks what bookkeeping software would look like if it began with the credit notebook that many small shops already keep.",
    problem: "Accounting apps speak in debits, ledgers and vouchers. A shopkeeper thinks about who owes money, who needs paying and what is left at the end of the day.",
    solution: "Two large actions, money in and money out, and a page for each person. Formal accounts are produced in the background for the accountant.",
    features: [
      { title: "Two-button entry", text: "Recording a sale takes an amount and a name." },
      { title: "A page per person", text: "Balances read like the notebook they replace." },
      { title: "End-of-day close", text: "A short check that cash in hand matches the record." },
      { title: "Accountant export", text: "Standard reports without learning the vocabulary." },
    ],
    technologies: ["Figma", "React", "Tailwind CSS"],
    decisions: ["Accounting terms never appear on the main screens.", "Amounts are the largest text on every page.", "In and out differ by position, sign and wording as well as colour."],
    outcomes: null, service: "ui-ux-design",
  },
];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
