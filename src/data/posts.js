// Static articles. Block types: p (paragraph), h2 (section heading),
// ul (bulleted list), quote (pull quote).

export const posts = [
  {
    slug: "website-web-app-or-mobile-app",
    title: "Website, web app or mobile app: choosing the right starting point",
    category: "Strategy",
    date: "2026-12-09",
    excerpt:
      "Three different products solve three different problems. A short guide to deciding which one your idea needs first.",
    body: [
      {
        t: "p",
        x: "Most software projects begin with a format before they begin with a problem. “We need an app” is a common opening line, but the right answer is sometimes a website, and sometimes the right answer is both, in a particular order.",
      },
      { t: "h2", x: "Start with the job to be done" },
      {
        t: "p",
        x: "Describe what a person should be able to do after using your product. If the answer is “understand who we are and contact us”, you are describing a website. If it is “manage my orders, my team or my data”, you are describing an application. The format follows from the job.",
      },
      { t: "h2", x: "When a website is enough" },
      {
        t: "p",
        x: "A website is the right first step when the goal is to present a business, publish information or collect enquiries. It is the fastest format to ship, the easiest to find through search and the simplest to maintain.",
      },
      { t: "h2", x: "When you need a web application" },
      {
        t: "p",
        x: "A web application adds accounts, stored data and workflows: dashboards, booking systems, internal tools, marketplaces. It runs in any browser, so users install nothing and you update everyone at once.",
      },
      { t: "h2", x: "When a mobile app earns its place" },
      {
        t: "p",
        x: "A mobile app is worth the extra cost when your product depends on the device itself, or on people returning daily.",
      },
      {
        t: "ul",
        x: [
          "Push notifications that are central to the experience",
          "Camera, location or offline access",
          "Frequent, short, repeat interactions",
        ],
      },
      { t: "h2", x: "A practical way to decide" },
      {
        t: "p",
        x: "Build the smallest thing that proves the idea works, in the format your users already have in front of them. For many products that is a responsive web application first, with a mobile app added once real usage shows what people need on their phones.",
      },
      {
        t: "quote",
        x: "The right format is the one that gets a real user to a real outcome soonest.",
      },
    ],
  },
  {
    slug: "react-native-or-fully-native",
    title: "React Native or fully native: how to decide",
    category: "Mobile",
    date: "2026-12-02",
    excerpt:
      "Cross-platform frameworks are a strong default for most business apps. Here is where they stop being the best choice.",
    body: [
      {
        t: "p",
        x: "Building separately for iOS and Android doubles much of the work. Cross-platform frameworks such as React Native exist to remove that duplication, and for most business applications they do it well.",
      },
      { t: "h2", x: "What cross-platform gets you" },
      {
        t: "ul",
        x: [
          "One team and one main codebase for both platforms",
          "Shared logic with your web application when you use TypeScript on both",
          "Faster iteration, because a change is made once",
          "Expo, which simplifies builds, updates and device APIs",
        ],
      },
      { t: "h2", x: "Where native still wins" },
      {
        t: "p",
        x: "Native development remains the better choice when an app pushes the platform hard: intensive graphics, advanced camera or audio processing, or deep integration with a new operating system feature on launch day.",
      },
      { t: "h2", x: "Questions worth asking" },
      {
        t: "ul",
        x: [
          "Is the app mostly screens, forms, lists and data? Cross-platform fits.",
          "Does it rely on specialised hardware or real-time media? Consider native.",
          "Will the same team also maintain the web product? Shared TypeScript is a real advantage.",
          "How soon must it reach both stores?",
        ],
      },
      { t: "h2", x: "Our default" },
      {
        t: "p",
        x: "For most client products we start with React Native and Expo, and move individual features to native code only when a specific need demands it. That keeps the common case simple while leaving room for the exceptions.",
      },
    ],
  },
  {
    slug: "what-to-prepare-before-you-brief-a-software-team",
    title: "What to prepare before you brief a software team",
    category: "Planning",
    date: "2026-11-25",
    excerpt:
      "You do not need a specification. You do need answers to a handful of questions. Here is the list.",
    body: [
      {
        t: "p",
        x: "A good brief is short. It does not need technical language or a finished design. It needs to make four things clear, and a team that understands them can usually tell you quickly whether the project is feasible and what it would take.",
      },
      { t: "h2", x: "1. The problem and who has it" },
      {
        t: "p",
        x: "Say who will use the product and what is difficult for them today. “Clinic staff lose time rebooking patients by phone” is more useful than “a booking system”.",
      },
      { t: "h2", x: "2. What success looks like" },
      {
        t: "p",
        x: "Choose one or two outcomes you can recognise: fewer manual steps, a launch before a specific event, a certain number of active users. This lets everyone make trade-offs against the same goal.",
      },
      { t: "h2", x: "3. Constraints" },
      {
        t: "ul",
        x: [
          "A deadline and the reason for it",
          "A budget range, even a rough one",
          "Systems the product must work with",
          "Languages, regions or regulations that apply",
        ],
      },
      { t: "h2", x: "4. What already exists" },
      {
        t: "p",
        x: "Share any designs, documents, competitor examples or current software. An example of what you like, or dislike, saves hours of discussion.",
      },
      { t: "h2", x: "What you can leave out" },
      {
        t: "p",
        x: "Technology choices, screen layouts and feature lists can all be worked out together. Bring the problem; the plan is a shared job.",
      },
    ],
  },
  {
    slug: "performance-is-a-feature",
    title: "Performance is a feature: a practical budget for web projects",
    category: "Engineering",
    date: "2026-11-18",
    excerpt:
      "Speed is easier to protect than to recover. Set a budget at the start and treat it like any other requirement.",
    body: [
      {
        t: "p",
        x: "Slow sites rarely start slow. They get there one image, one script and one tracking tag at a time. A performance budget is a simple agreement, made early, about how much each of those is allowed to cost.",
      },
      { t: "h2", x: "Measure what users feel" },
      {
        t: "p",
        x: "Google's Core Web Vitals describe the experience in three numbers. Aim for the “good” range on each:",
      },
      {
        t: "ul",
        x: [
          "Largest Contentful Paint (loading): 2.5 seconds or less",
          "Interaction to Next Paint (responsiveness): 200 milliseconds or less",
          "Cumulative Layout Shift (visual stability): 0.1 or less",
        ],
      },
      { t: "h2", x: "Set limits on the things you control" },
      {
        t: "ul",
        x: [
          "A ceiling for JavaScript sent on first load",
          "Image dimensions and formats chosen per screen size",
          "A short list of approved third-party scripts",
          "Fonts limited to the families and weights actually used",
        ],
      },
      { t: "h2", x: "Check it on every change" },
      {
        t: "p",
        x: "A budget only works if it is checked. Run automated audits in your build process so a regression is caught the day it is introduced, not the quarter after.",
      },
      { t: "h2", x: "Test on realistic devices" },
      {
        t: "p",
        x: "A fast laptop on office Wi-Fi hides problems. Test on a mid-range phone over a slower connection, because that is closer to what many of your users have.",
      },
      {
        t: "quote",
        x: "Fast sites are decided in the first week, not rescued in the last.",
      },
    ],
  },
  {
    slug: "the-case-for-boring-technology",
    title: "The case for boring technology",
    category: "Engineering",
    date: "2026-11-11",
    excerpt:
      "New tools are exciting. Proven ones are reliable. For most products, reliability is the better trade.",
    body: [
      {
        t: "p",
        x: "Every project has a limited budget for novelty. Spend it on the part of the product that makes it different, not on the database, the web framework and the deployment pipeline.",
      },
      { t: "h2", x: "What boring buys you" },
      {
        t: "ul",
        x: [
          "Well-understood failure modes, so problems are solved faster",
          "Documentation, answers and tooling that already exist",
          "A larger pool of engineers who can pick the work up later",
          "Fewer surprises in production",
        ],
      },
      { t: "h2", x: "When new is worth it" },
      {
        t: "p",
        x: "A newer tool earns its place when it solves a problem the established options genuinely cannot, and when you are willing to carry the risk. That is a deliberate decision, not a default.",
      },
      { t: "h2", x: "How we choose" },
      {
        t: "p",
        x: "We ask three questions of any technology: does it solve a real problem here, will the team that inherits it be able to maintain it, and what happens if it is abandoned? If the answers are clear, we use it. If they are vague, we pick the proven option.",
      },
      {
        t: "p",
        x: "This is why a typical Khawman project is built on React, TypeScript, Node.js and PostgreSQL. They are not fashionable choices. They are reliable ones.",
      },
    ],
  },
  {
    slug: "handover-software-your-team-can-run",
    title: "Handover: building software your own team can run",
    category: "Process",
    date: "2026-11-04",
    excerpt:
      "The end of a project should not be the start of a dependency. What a good handover contains.",
    body: [
      {
        t: "p",
        x: "Software is only finished when the people who depend on it can operate it. A handover is the work that makes this true, and it is easiest when it is planned from the first week rather than the last.",
      },
      { t: "h2", x: "Code that explains itself" },
      {
        t: "p",
        x: "Consistent structure, clear naming and small, focused components make a codebase readable by someone who did not write it. Comments should explain why a decision was made; the code itself shows what it does.",
      },
      { t: "h2", x: "Documentation that is actually used" },
      {
        t: "ul",
        x: [
          "How to run the project locally, step by step",
          "How it is deployed and where configuration lives",
          "A short overview of the architecture and its main decisions",
          "Where to find accounts, services and environment settings",
        ],
      },
      { t: "h2", x: "Access and ownership" },
      {
        t: "p",
        x: "Repositories, hosting accounts, domains and third-party services should be in your name, with the right people given access. Arrangements like this are simple at the start of a project and awkward at the end.",
      },
      { t: "h2", x: "A period of support" },
      {
        t: "p",
        x: "The first weeks after launch surface questions nobody anticipated. Planned support during that window, and an option for ongoing maintenance after it, turns a handover into a smooth transition.",
      },
    ],
  },
  {
    slug: "designing-for-multiple-languages-and-rtl",
    title: "Designing for multiple languages, including right-to-left",
    category: "Design",
    date: "2026-10-28",
    excerpt:
      "If your product may ever serve readers of Arabic, Urdu or Hebrew, build for it from the start. It is far cheaper than retrofitting.",
    body: [
      {
        t: "p",
        x: "Supporting more than one language is mostly an engineering decision made early. Layouts that assume English text length and left-to-right reading break in surprising ways when the content changes.",
      },
      { t: "h2", x: "Plan for text to change length" },
      {
        t: "p",
        x: "Translated text can be noticeably longer or shorter than the original. Buttons, menus and cards should grow with their content rather than being sized to a particular word.",
      },
      { t: "h2", x: "Use logical, not physical, CSS" },
      {
        t: "p",
        x: "Properties such as margin-inline-start and padding-inline-end follow the reading direction, so one stylesheet serves both left-to-right and right-to-left layouts. Setting the direction on the page is then a single attribute.",
      },
      { t: "h2", x: "Be careful with icons and imagery" },
      {
        t: "ul",
        x: [
          "Mirror icons that imply direction, such as arrows and back buttons",
          "Do not mirror logos, clocks or icons for universal objects",
          "Check charts and progress indicators, which should follow reading order",
        ],
      },
      { t: "h2", x: "Choose fonts that support the script" },
      {
        t: "p",
        x: "A typeface that looks excellent in Latin text may have no Arabic glyphs at all. Choose a pairing that was designed for the scripts you need, and test real content, not placeholder text.",
      },
      { t: "h2", x: "Keep content separate from code" },
      {
        t: "p",
        x: "Store every visible string in language files from the first day. It makes translation straightforward and keeps the interface consistent when new languages are added.",
      },
    ],
  },
];

export const postCategories = [...new Set(posts.map((p) => p.category))];

export const getPost = (slug) => posts.find((p) => p.slug === slug);

export const readingTime = (post) => {
  const words = post.body
    .map((b) => (Array.isArray(b.x) ? b.x.join(" ") : b.x))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
};

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
