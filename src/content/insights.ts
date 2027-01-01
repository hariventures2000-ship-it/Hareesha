export const topics = ["Web", "Mobile", "Software", "UI/UX", "AI", "Cloud", "Business technology"] as const;
export type Topic = (typeof topics)[number];
export type Section = { heading: string; paragraphs: string[]; list?: string[] };
export type Article = {
  slug: string; title: string; topic: Topic; summary: string; published: string;
  /** Replace with the named author once one has reviewed the piece. */
  author: { name: string; about: string };
  intro: string; sections: Section[]; related: string[];
};

const studio = {
  name: "HAREESHA",
  about: "Written by the studio as general guidance. It describes common practice and does not report on a specific client project.",
};
const published = "2027-01-01";

export const articles: Article[] = [
  {
    slug: "website-speed-what-to-measure", topic: "Web", author: studio, published,
    title: "Website speed: three numbers worth watching",
    summary: "Core Web Vitals in plain language, and where to look first when one of them is poor.",
    intro: "“The site feels slow” is hard to act on. Google's Core Web Vitals break the feeling into three measurements, each with a published threshold. You do not need to be technical to use them in a conversation with your developer.",
    sections: [
      { heading: "Loading: Largest Contentful Paint", paragraphs: ["LCP records when the largest item in the first view appears, usually a headline or main image. Google's guidance is 2.5 seconds or less.", "When it is poor, check the main image first. It may be larger than any screen needs, or the browser may be finding out about it too late."] },
      { heading: "Responsiveness: Interaction to Next Paint", paragraphs: ["INP measures how long the page takes to react visibly when someone taps or types. The target is 200 milliseconds or less.", "Poor scores usually come from too much JavaScript running at once. Chat widgets, trackers and tag managers are common contributors, and removing one can help more than weeks of tuning."] },
      { heading: "Stability: Cumulative Layout Shift", paragraphs: ["CLS scores how much content jumps around while loading. Aim for 0.1 or less. Images without dimensions and banners that push the page down are typical causes."] },
      { heading: "Measure real visits", paragraphs: ["A test on an office laptop is not what your customers experience. The thresholds apply to the 75th percentile of real visits, so look at field data. PageSpeed Insights and Search Console both show it when a site has enough traffic."] },
    ],
    related: ["app-or-mobile-website", "designing-forms-people-finish"],
  },
  {
    slug: "app-or-mobile-website", topic: "Mobile", author: studio, published,
    title: "Do you need an app, or a better mobile website?",
    summary: "Four questions that usually settle the matter before any money is spent.",
    intro: "An app is a commitment: two stores, regular updates and the work of persuading people to install it. Sometimes that is clearly worthwhile. These questions help you find out.",
    sections: [
      { heading: "How often will people use it?", paragraphs: ["Something used daily deserves a place on the home screen. Something used twice a year will be deleted to make room for photos."] },
      { heading: "How will people find it?", paragraphs: ["If customers arrive through search, links or a QR code, a website lets them start at once. Every extra step before the first useful moment loses some of them."] },
      { heading: "What does it need from the phone?", paragraphs: ["Browsers can now handle cameras, location and, with some conditions, notifications. Apps are still stronger for dependable offline work, background activity, Bluetooth accessories and heavy graphics."] },
      { heading: "Can you keep it going?", paragraphs: ["Operating systems change every year and stores update their rules. Budget for maintenance from the beginning."] },
      { heading: "A sensible middle path", paragraphs: ["Many products start on the web, learn what people return for, and then build an app around that one thing. If the web version uses a clean API, much of the work carries over."] },
    ],
    related: ["website-speed-what-to-measure", "writing-a-useful-project-brief"],
  },
  {
    slug: "when-spreadsheets-stop-working", topic: "Software", author: studio, published,
    title: "How to tell when a spreadsheet has become a system",
    summary: "Spreadsheets are excellent until they quietly start running the company.",
    intro: "There is nothing wrong with running a process in a spreadsheet. It is cheap, flexible and everyone understands it. The trouble starts when it becomes a system that nobody designed.",
    sections: [
      { heading: "Signs to look for", paragraphs: ["One of these is normal. Several together suggest it is time for a change."], list: ["People ask which copy is the latest one.", "One person is afraid to go on holiday.", "The same details are typed into more than one file.", "A wrong formula has reached a customer.", "Everyone can see information that only some people should."] },
      { heading: "Write down the process first", paragraphs: ["Before choosing software, describe one job from beginning to end. Note who touches it, what they need to know and where it waits. This often reveals steps that exist only because of the spreadsheet."] },
      { heading: "Look at ready-made tools", paragraphs: ["If a product covers most of what you need and the gaps are tolerable, buy it. Custom software earns its cost when the part that does not fit is the part that makes your business different."] },
      { heading: "Replace one piece at a time", paragraphs: ["Move a single step, run it beside the old method for a short period, then retire the old one. Small moves are easier to check and easier to reverse."] },
    ],
    related: ["writing-a-useful-project-brief", "integrations-that-fail-well"],
  },
  {
    slug: "designing-forms-people-finish", topic: "UI/UX", author: studio, published,
    title: "Designing forms that people finish",
    summary: "Small decisions about labels, errors and order make a visible difference.",
    intro: "Forms are where interest becomes action: an order, a booking, an enquiry. They are also where many people give up. The fixes are rarely dramatic.",
    sections: [
      { heading: "Ask for less", paragraphs: ["For each field, name the person who uses the answer and what they do with it. If nobody can, remove the field. If it can wait until later, let it wait."] },
      { heading: "Keep labels visible", paragraphs: ["Placeholder text disappears as soon as someone types, taking the question with it. A label above the field stays put, works with screen readers and makes checking easier."] },
      { heading: "Write errors that help", paragraphs: ["“Invalid input” tells people they failed. “Enter a date after today” tells them what to do. Put the message beside the field, and keep everything they have already typed."] },
      { heading: "Let the phone help", paragraphs: ["The right input type brings up the right keyboard. Autocomplete attributes let browsers fill in names, emails and addresses. Both take minutes to add."] },
      { heading: "Break up long forms with care", paragraphs: ["Steps work when each one covers a single subject and people can see how many remain. Always allow going back without losing answers, and show a summary before the final button."] },
    ],
    related: ["website-speed-what-to-measure", "app-or-mobile-website"],
  },
  {
    slug: "where-ai-fits-in-a-product", topic: "AI", author: studio, published,
    title: "Where AI fits in a product, and where it does not",
    summary: "A practical filter for deciding whether a feature should use a language model.",
    intro: "Language models are good at working with messy text: summarising, sorting, drafting and extracting. They can also be confidently wrong. Good product decisions take both facts seriously.",
    sections: [
      { heading: "Start with the cost of a mistake", paragraphs: ["If a wrong answer is easy to spot and quick to fix, such as a draft reply or a suggested category, a model can save real time. If a wrong answer is expensive or invisible, a person needs to approve it, or ordinary code should do the job."] },
      { heading: "Use rules where rules exist", paragraphs: ["Tax calculations, stock counts and access permissions have exact answers. Conventional software gets these right every time, costs less to run and can be tested completely."] },
      { heading: "Show where answers come from", paragraphs: ["When a feature answers questions from your documents, link to the passage it used. People can then check it, and trust grows for the right reasons."] },
      { heading: "Test it like any other feature", paragraphs: ["Collect real examples with the answers you expect, and run them whenever the prompt or model changes. Without this, you will not know whether an update made things better."] },
      { heading: "Decide what data may leave", paragraphs: ["Agree early which information can be sent to an outside provider, how long it is kept there and what your customers have been told."] },
    ],
    related: ["when-spreadsheets-stop-working", "integrations-that-fail-well"],
  },
  {
    slug: "integrations-that-fail-well", topic: "Cloud", author: studio, published,
    title: "Building integrations that fail well",
    summary: "Connections between systems will break. Design for that moment from the start.",
    intro: "An integration demo shows data moving from one system to another. The harder question is what happens when the other system is down, slow, or sends the same message twice.",
    sections: [
      { heading: "Put a queue in between", paragraphs: ["If an order must reach the accounting system immediately, a fault in accounting stops you taking orders. A queue accepts the work now and delivers it when the other side is ready."] },
      { heading: "Make repeats harmless", paragraphs: ["Most systems deliver messages at least once, which means sometimes twice. Give each one a unique reference and ignore any you have already handled. This is called idempotency, and it prevents duplicate invoices."] },
      { heading: "Retry patiently", paragraphs: ["Wait a little longer between each attempt, and add some randomness so that everything does not retry at the same instant. After a set number of attempts, put the item aside for a person."] },
      { heading: "Tell someone", paragraphs: ["A failed item nobody sees is lost data. Send an alert that says what failed, how many items are affected and how to run them again."] },
    ],
    related: ["when-spreadsheets-stop-working", "where-ai-fits-in-a-product"],
  },
  {
    slug: "writing-a-useful-project-brief", topic: "Business technology", author: studio, published,
    title: "How to write a project brief that gets useful answers",
    summary: "One page is enough, if it contains the right things.",
    intro: "A brief helps developers understand the problem well enough to suggest a good solution and a realistic cost. It does not need technical language.",
    sections: [
      { heading: "Describe the problem, then the idea", paragraphs: ["“We lose bookings because nobody answers the phone after six” is more useful than “we need an app”. It leaves room for a simpler answer."] },
      { heading: "Say who it is for", paragraphs: ["Name the main group of users and the device they will probably hold. A delivery driver and an accountant need very different screens."] },
      { heading: "Separate must from later", paragraphs: ["List what the first release cannot do without. Put everything else under “later”. This single step does more to control cost than any negotiation."] },
      { heading: "Be open about limits", paragraphs: ["Share a budget range and any fixed dates, with the reason for them. A range helps a studio propose something that fits."] },
      { heading: "Include what you already have", paragraphs: ["Mention existing systems, brand guidelines and who will make decisions. Links to two or three products you like, with a note on why, save a lot of guessing."] },
    ],
    related: ["when-spreadsheets-stop-working", "app-or-mobile-website"],
  },
];
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const readingMinutes = (a: Article) =>
  Math.max(1, Math.round([a.intro, ...a.sections.flatMap((s) => [...s.paragraphs, ...(s.list ?? [])])].join(" ").split(/\s+/).length / 200));
