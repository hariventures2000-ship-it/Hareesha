export type Service = {
  slug: string; title: string; short: string; line: string; intro: string;
  customers: string[]; problems: { problem: string; answer: string }[];
  capabilities: { title: string; text: string }[]; features: string[]; technologies: string[];
  workflow: { step: string; text: string }[]; work: string[]; faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "web-development", title: "Website Development", short: "Websites",
    line: "Websites that load fast, read clearly and bring in enquiries.",
    intro: "Your website is often the first conversation a customer has with your business. We design and build sites that explain what you do, work well on any phone and are simple for your team to update.",
    customers: ["Businesses whose current site no longer reflects what they do", "Startups that need a credible launch site", "Organisations with many pages and several editors"],
    problems: [
      { problem: "Visitors leave before the page finishes loading.", answer: "Pages are rendered ahead of time, images are sized for each screen, and weight is checked before every release." },
      { problem: "Every small text change needs a developer.", answer: "Content lives in an editor your team can use, with previews before anything goes live." },
      { problem: "People visit but do not get in touch.", answer: "Each page has one clear purpose and a short path to the next step." },
    ],
    capabilities: [
      { title: "Company and marketing sites", text: "Clear structure, strong visual identity and copy that gets to the point." },
      { title: "Web applications", text: "Booking, quoting, calculators and portals that run in the browser." },
      { title: "Content management", text: "Editing tools matched to your team, with roles and drafts where you need them." },
      { title: "Search foundations", text: "Clean markup, metadata, structured data and sitemaps from the first release." },
    ],
    features: ["Responsive layouts", "Light and dark themes", "Multi-language content", "Forms with spam protection", "Privacy-aware analytics", "Accessible components", "Redirects from your old site", "Editor training"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Vercel"],
    workflow: [
      { step: "Map the content", text: "We list every page you need and what each one must achieve." },
      { step: "Design the key pages", text: "Two or three pages set the visual language for the rest." },
      { step: "Build and load content", text: "Pages go to a preview link as they are finished." },
      { step: "Check and release", text: "Speed, accessibility and redirects are checked before the switch." },
    ],
    work: ["saltline", "loomfolk"],
    faqs: [
      { q: "Can you redesign our site without losing search rankings?", a: "We keep useful URLs where possible, redirect the ones that change and carry metadata across. Nobody can guarantee rankings, but this removes the most common causes of a drop." },
      { q: "Will we be able to update it ourselves?", a: "Yes. We set up editing for the parts you expect to change and show your team how to use it." },
      { q: "Do you write the content?", a: "We can structure and edit it with you. Facts about your business need to come from your team." },
    ],
  },
  {
    slug: "mobile-app-development", title: "Mobile Application Development", short: "Mobile apps",
    line: "Android and iOS apps people keep on their home screen.",
    intro: "A mobile app earns its place when it does something a website cannot: work offline, use the camera, or be there the moment someone needs it. We help you decide whether you need one, then build it for both platforms.",
    customers: ["Businesses whose customers return weekly or daily", "Teams working in the field or on a shop floor", "Founders testing a mobile-first product"],
    problems: [
      { problem: "Two apps, two teams and two sets of bugs.", answer: "One shared codebase serves Android and iOS, with native code only where it matters." },
      { problem: "The app stops working when the signal drops.", answer: "Key actions are stored on the device and synchronised when the connection returns." },
      { problem: "Store submission keeps getting rejected.", answer: "Permissions, privacy declarations and review requirements are planned from the start." },
    ],
    capabilities: [
      { title: "Customer apps", text: "Ordering, booking, tracking and membership." },
      { title: "Field and staff apps", text: "Job lists, photos, signatures and scanning." },
      { title: "Offline behaviour", text: "Local storage, queued actions and clear sync status." },
      { title: "Store release", text: "Listings, test tracks, review submission and staged rollout." },
    ],
    features: ["Push notifications", "Offline mode", "Camera and scanning", "Maps and location", "Biometric unlock", "Deep links", "Crash reporting", "Staged releases"],
    technologies: ["React Native", "TypeScript", "Node.js", "REST", "PostgreSQL", "Sentry"],
    workflow: [
      { step: "Choose the core loop", text: "We pin down the one thing people will open the app to do." },
      { step: "Prototype on a phone", text: "You try the flow in your hand before it is built." },
      { step: "Build and test on devices", text: "Test builds go to a small group throughout development." },
      { step: "Submit and roll out", text: "Release starts small and widens as the data looks healthy." },
    ],
    work: ["nadi"],
    faqs: [
      { q: "Do we need an app or a mobile website?", a: "If people use it rarely, or find you through search, start with the web. Frequent use, offline work and device features are good reasons for an app." },
      { q: "Can you build for Android first?", a: "Yes. The shared codebase means iOS can follow without starting again." },
      { q: "Who owns the store accounts?", a: "You do. The apps are published under accounts registered to your business." },
    ],
  },
  {
    slug: "custom-software", title: "Custom Software Development", short: "Custom software",
    line: "Software shaped around the way your business works.",
    intro: "When work is spread across spreadsheets, chat messages and memory, things get missed. We build internal systems that bring the whole workflow into one place and fit the way your team already operates.",
    customers: ["Operations teams that have outgrown spreadsheets", "Companies paying for several tools that do not talk to each other", "Specialist businesses that off-the-shelf products do not fit"],
    problems: [
      { problem: "The same information is typed into three places.", answer: "One source of truth feeds every screen, document and report." },
      { problem: "Only one person knows how the process works.", answer: "The rules live in the software, with a history of who changed what." },
      { problem: "Reports take days to put together.", answer: "Figures come straight from daily work and are ready when you open them." },
    ],
    capabilities: [
      { title: "Operations platforms", text: "Jobs, schedules, stock, documents and billing in one system." },
      { title: "Workflow automation", text: "Approvals, reminders and handovers that happen on their own." },
      { title: "Reporting", text: "Live figures with the detail behind every number." },
      { title: "Legacy replacement", text: "Gradual migration that keeps the business running." },
    ],
    features: ["Roles and permissions", "Audit history", "Document generation", "Import and export", "Scheduled jobs", "Notifications", "Search across records", "Automated backups"],
    technologies: ["React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "AWS"],
    workflow: [
      { step: "Follow the work", text: "We trace one real job from start to finish and note every handover." },
      { step: "Model the data", text: "Agreeing what things are called prevents most later confusion." },
      { step: "Replace one step at a time", text: "Each release takes over a single part of the old process." },
      { step: "Move over and train", text: "Data is migrated, checked with your team and signed off." },
    ],
    work: ["torque", "pocket-ledger"],
    faqs: [
      { q: "Is custom software worth it for a small company?", a: "Only when an existing product would force you to work badly. If a ready-made tool fits, we will say so." },
      { q: "Can it connect to software we already use?", a: "Usually, if that product has an API or a reliable export. We check this during discovery." },
      { q: "Who owns the code?", a: "Ownership terms are set out in your contract. Our default position is that code written for you belongs to you once it is paid for." },
    ],
  },
  {
    slug: "ecommerce", title: "E-commerce Development", short: "E-commerce",
    line: "Online stores that make buying feel effortless.",
    intro: "Good stores remove doubt. We build storefronts where customers can find the right product, trust what they see and pay in the way they prefer, with the stock and order handling to support it.",
    customers: ["Retailers moving online", "Brands selling direct to customers", "Wholesalers that want online ordering"],
    problems: [
      { problem: "Shoppers add to cart, then disappear.", answer: "Costs are shown early, checkout is short and nobody is forced to register." },
      { problem: "Online stock never matches the shelf.", answer: "Inventory updates from one source, with reservations during checkout." },
      { problem: "Each order means manual copying.", answer: "Orders flow into packing, shipping and accounts automatically." },
    ],
    capabilities: [
      { title: "Storefront design", text: "Browsing, filtering and product pages built around your range." },
      { title: "Checkout and payments", text: "Integration with established payment providers, including UPI and cards." },
      { title: "Catalogue and stock", text: "Variants, bundles, pricing rules and low-stock alerts." },
      { title: "Order operations", text: "Shipping labels, returns, invoices and customer updates." },
    ],
    features: ["Search and filters", "Variants and bundles", "Guest checkout", "Discount rules", "Tax-ready invoices", "Multi-currency prices", "Order tracking", "Returns handling"],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Webhooks"],
    workflow: [
      { step: "Study the range", text: "How people choose your product decides how the store is organised." },
      { step: "Choose the platform", text: "We compare hosted and custom options against your real needs." },
      { step: "Build the buying path", text: "Product, cart and checkout come before everything else." },
      { step: "Connect and release", text: "Payments, shipping and stock are tested with real orders." },
    ],
    work: ["loomfolk"],
    faqs: [
      { q: "Should we use Shopify or something custom?", a: "A hosted platform suits many stores. Custom makes sense when your pricing, catalogue or fulfilment does not fit one." },
      { q: "Do you store card details?", a: "No. Payment is handled by the payment provider, so card numbers never reach your server." },
      { q: "Can you move our existing products and customers?", a: "Yes. We map the data, run a trial import and check it with you before switching." },
    ],
  },
  {
    slug: "ui-ux-design", title: "UI/UX and Product Design", short: "Product design",
    line: "Interfaces people understand the first time.",
    intro: "Design decides whether a product feels obvious or exhausting. We work from how people think about a task, test ideas early and hand over designs that developers can build exactly.",
    customers: ["Founders who need to show an idea clearly", "Teams with a capable product that is hard to use", "Companies whose screens have drifted apart over time"],
    problems: [
      { problem: "New users need a phone call to get started.", answer: "Screens follow the order of the task and explain themselves in plain words." },
      { problem: "Every screen looks like a different product.", answer: "A shared component library keeps behaviour and appearance consistent." },
      { problem: "Design opinions go round in circles.", answer: "Short tests with real users replace debate with evidence." },
    ],
    capabilities: [
      { title: "Research and testing", text: "Interviews, task analysis and prototype sessions." },
      { title: "Product design", text: "Flows, wireframes and finished interfaces for every state." },
      { title: "Design systems", text: "Tokens, components and guidance shared by design and code." },
      { title: "Motion and interaction", text: "Movement that explains what changed and where to look." },
    ],
    features: ["User journeys", "Wireframes", "Clickable prototypes", "Light and dark themes", "Accessible colour", "Interface copy", "Developer handover", "Design review of existing products"],
    technologies: ["Figma", "React", "Tailwind CSS", "Motion", "GSAP"],
    workflow: [
      { step: "Watch the task", text: "We look at how people do it now, including the workarounds." },
      { step: "Shape the flow", text: "Low-detail wireframes make structure easy to change." },
      { step: "Design and test", text: "Finished screens go into a prototype for real users." },
      { step: "Document and hand over", text: "Every state is specified, including errors and empty screens." },
    ],
    work: ["pocket-ledger", "nadi"],
    faqs: [
      { q: "Can you work with our developers?", a: "Yes. We hand over components and specifications, and stay available while your team builds." },
      { q: "Do you do design without development?", a: "Yes. Design can be a complete project of its own." },
      { q: "How many people do you test with?", a: "Small rounds of around five people per group usually reveal the main problems. We would rather run several small rounds than one large one." },
    ],
  },
  {
    slug: "cloud-integration", title: "Cloud and API Integration", short: "Cloud and APIs",
    line: "Systems that share data without anyone copying it.",
    intro: "Most businesses run on several good tools that ignore each other. We connect them, and set up cloud infrastructure that is secure, observable and sized to what you use.",
    customers: ["Companies joining up sales, accounts and operations", "Products that need to offer an API to partners", "Teams moving from a single server to the cloud"],
    problems: [
      { problem: "An integration fails and nobody notices for days.", answer: "Every transfer is logged, retried and raises an alert when it needs a person." },
      { problem: "Hosting costs rise and no one knows why.", answer: "Resources are labelled, measured and matched to real demand." },
      { problem: "Releases happen by hand late at night.", answer: "Automated pipelines test, release and roll back the same way every time." },
    ],
    capabilities: [
      { title: "API design", text: "Documented, versioned interfaces for your products and partners." },
      { title: "Third-party integration", text: "Payments, messaging, maps, CRM and accounting systems." },
      { title: "Cloud setup", text: "Environments, networking, access control and backups." },
      { title: "Delivery pipelines", text: "Automated testing and release, with preview environments." },
    ],
    features: ["Webhooks and queues", "Retry and recovery", "Access control", "Secret management", "Monitoring and alerts", "Backup and restore tests", "API documentation", "Cost reporting"],
    technologies: ["Node.js", "Python", "REST", "GraphQL", "Docker", "AWS", "GitHub Actions"],
    workflow: [
      { step: "Draw the current system", text: "We map what exists, who owns it and where data goes." },
      { step: "Agree the contract", text: "Formats, limits and failure behaviour are written down first." },
      { step: "Connect in a test environment", text: "Sample data proves the flow, including what happens when it fails." },
      { step: "Switch on and watch", text: "Live traffic starts small with monitoring in place." },
    ],
    work: ["torque"],
    faqs: [
      { q: "What if a system has no API?", a: "Scheduled file exchange or database access can work. We will explain the trade-offs before choosing either." },
      { q: "Which cloud provider do you recommend?", a: "The one that suits your team, region and budget. Many projects need far less infrastructure than people expect." },
      { q: "Will our data stay in India?", a: "Major providers offer Indian regions. Tell us your data requirements during discovery and we will design for them." },
    ],
  },
  {
    slug: "maintenance", title: "Maintenance and Optimization", short: "Maintenance",
    line: "Keep what you have secure, fast and improving.",
    intro: "Software ages even when nobody touches it. We look after existing products, whether or not we built them: security updates, performance work, fixes and steady improvement.",
    customers: ["Businesses whose original developer has moved on", "Products that have become slow or fragile", "Teams that need dependable technical cover"],
    problems: [
      { problem: "Nobody wants to touch the old code.", answer: "We begin with a review, add tests around critical paths and then change things safely." },
      { problem: "You hear about problems from customers.", answer: "Uptime, errors and speed are monitored, so issues surface early." },
      { problem: "Updates are always postponed.", answer: "Small, regular updates replace the large and risky one." },
    ],
    capabilities: [
      { title: "Technical review", text: "A written assessment of security, performance and code health." },
      { title: "Ongoing care", text: "Updates, backups, fixes and an agreed way to report issues." },
      { title: "Performance work", text: "Faster pages, leaner queries and lower hosting load." },
      { title: "Continuous improvement", text: "A planned share of time for new features and refinements." },
    ],
    features: ["Dependency updates", "Security patches", "Uptime monitoring", "Error tracking", "Backup checks", "Speed audits", "Accessibility fixes", "Written summaries"],
    technologies: ["Sentry", "GitHub Actions", "Docker", "PostgreSQL", "Next.js"],
    workflow: [
      { step: "Review", text: "We read the code, check access and list risks by severity." },
      { step: "Stabilise", text: "Backups, monitoring and urgent fixes come first." },
      { step: "Maintain", text: "Updates follow a regular rhythm you can plan around." },
      { step: "Improve", text: "Time is set aside for changes that make the product better." },
    ],
    work: ["torque", "saltline"],
    faqs: [
      { q: "Will you take on a product someone else built?", a: "Yes, after a technical review. It tells both sides what the product needs." },
      { q: "How quickly do you respond to problems?", a: "Response times are agreed in writing for each client, based on how critical the system is." },
      { q: "Is there a minimum commitment?", a: "Terms are set per engagement. The initial review can stand on its own." },
    ],
  },
];
export const getService = (slug: string) => services.find((s) => s.slug === slug);
