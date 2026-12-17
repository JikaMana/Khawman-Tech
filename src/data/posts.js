// Static articles. Block types: p (paragraph), h2 (section heading),
// ul (bulleted list), quote (pull quote).

export const posts = [
  {
    slug: "how-to-scope-a-software-mvp-for-a-useful-first-release",
    title: "How to scope a software MVP for a useful first release",
    category: "Strategy",
    date: "2026-12-17",
    excerpt:
      "An effective MVP is not a rushed product or a stripped-down prototype. It is a deliberately small release that proves a real workflow with real users.",
    body: [
      {
        t: "p",
        x: "The term minimum viable product is often misunderstood. It can sound like an instruction to build as little as possible, ship an unfinished interface and call the result a learning exercise. In practice, a useful MVP does the opposite: it removes everything that does not help a specific group of users complete a specific outcome successfully.",
      },
      {
        t: "p",
        x: "That distinction matters because software has to do more than demonstrate an idea. It has to handle real account setup, imperfect data, permissions, network failures and support requests. A first release can be modest in scope, but it still needs a coherent experience. The goal is to learn whether the central promise is valuable, usable and repeatable without paying to build the entire roadmap.",
      },
      { t: "h2", x: "Begin with the outcome, not a feature list" },
      {
        t: "p",
        x: "Scope starts with a precise statement of value. Describe the user, the situation that triggers the need, and the outcome they expect. For example, a broader statement such as “we need a recruitment platform” becomes much more testable when written as “hiring managers should be able to publish a role, receive applications and move candidates through three clear stages.”",
      },
      {
        t: "p",
        x: "This statement is more useful than a list of pages because it identifies a complete workflow. A team can now examine every proposed feature and ask whether it is essential to that workflow or merely a plausible enhancement. The discipline does not eliminate ambition; it creates an explicit sequence for delivering it.",
      },
      { t: "h2", x: "Separate the core journey from supporting work" },
      {
        t: "p",
        x: "Map the shortest journey that allows a user to achieve the promised outcome. Include the moments that happen before and after the main interaction: registration, verification, onboarding, administration and follow-up. These moments can be handled manually during an early pilot if the focus is on validating demand, but they should not be accidentally omitted from the plan.",
      },
      {
        t: "ul",
        x: [
          "Core journey: the steps a user must complete to receive value",
          "Operational journey: the steps your team uses to monitor, support or correct the experience",
          "Trust requirements: security, privacy, consent and reliability controls needed for real use",
          "Deferred possibilities: additional roles, integrations or convenience features for later releases",
        ],
      },
      {
        t: "p",
        x: "A feature can be essential even if it is simple. Search, for instance, may be unnecessary for a list of twenty items but critical for a catalogue containing thousands. Similarly, reports may be low priority at launch until the first users can demonstrate that the underlying workflow is useful.",
      },
      { t: "h2", x: "Use risks to decide what to build first" },
      {
        t: "p",
        x: "Every product has several kinds of risk. Customer risk asks whether people genuinely have the problem and will use the solution. Value risk asks whether the solution produces a meaningful benefit. Usability risk asks whether people can understand and operate it. Technical risk asks whether the proposed approach can work within the required constraints.",
      },
      {
        t: "p",
        x: "The MVP should address the highest unresolved risk before it adds scope to the roadmap. If nobody has confirmed that a user will change an existing behaviour, a polished dashboard is not the quickest route to learning. A focused prototype or concierge service may answer that question with less cost. If the problem is established but the interaction is complex, a functional prototype can reveal where users hesitate.",
      },
      { t: "h2", x: "Choose constraints deliberately" },
      {
        t: "p",
        x: "Constraints improve first-release decisions only when they are explicit. Define the target audience, the first supported environment, the initial geography and the volume the system needs to handle. These boundaries help the team make sensible choices and prevent an MVP from becoming a universal platform before there is evidence to justify it.",
      },
      {
        t: "ul",
        x: [
          "Launch to one named user group rather than every conceivable customer",
          "Support one critical device or browser combination for the first cohort",
          "Integrate with the highest-value system first; design later integrations as configuration",
          "Measure one or two adoption indicators instead of a large analytics catalogue",
          "Set a fixed review date to assess evidence and decide the next phase",
        ],
      },
      { t: "h2", x: "Plan for launch operations" },
      {
        t: "p",
        x: "A useful MVP must be observable after it goes live. The team needs to know whether users complete the workflow, where errors occur and whether the service is available. This usually requires basic monitoring, structured logs, account recovery, backups and a clear support route. It does not require enterprise-scale infrastructure, but it does require enough operational confidence to run the pilot responsibly.",
      },
      {
        t: "p",
        x: "Launch should also have an owner for every common exception. Who responds when an account is locked? How is bad data corrected? What happens if a payment or integration fails? Answering these questions prevents the team from discovering that the product is technically shipped but operationally incomplete.",
      },
      { t: "h2", x: "Avoid fake simplicity" },
      {
        t: "p",
        x: "It is tempting to reduce scope by ignoring quality requirements. Omitting testing, accessibility, data protection or audit history may create a short-term estimate, but it often delays the release or makes it unsuitable for real customers. The better approach is to simplify the feature set while maintaining the quality level required for the target users.",
      },
      {
        t: "p",
        x: "For example, a first version may offer one standard role rather than a configurable permission system. It may support one payment method rather than multiple providers. It may show a concise set of reports rather than a custom report builder. These are real boundaries, not hidden quality compromises.",
      },
      { t: "h2", x: "A practical scoping workshop" },
      {
        t: "p",
        x: "Bring the product owner, lead designer or engineer and a representative user or client stakeholder into a short working session. Start with the outcome statement, map the journey and mark each step as essential, conditional or deferred. Continue until the team can explain each essential item in terms of a user need or launch risk.",
      },
      {
        t: "p",
        x: "Finish by identifying what the release must prove. This may be faster processing, higher customer adoption, better information quality or a lower operational cost. Agree on a small set of measures and a review period. A first release is successful when it produces credible evidence, even when that evidence leads the team to stop or change direction.",
      },
      {
        t: "quote",
        x: "The smallest valuable release is not the smallest build. It is the smallest complete experience that can teach you something reliable.",
      },
    ],
  },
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
      { t: "h2", x: "Write down the expected next step" },
      {
        t: "p",
        x: "A format decision should include a hypothesis, not only a preference. Write it as a short statement: “We expect users to complete this task through a browser, so we will validate a responsive web application before investing in native distribution.” This gives the team a clear reason to revisit the decision after launch.",
      },
      {
        t: "p",
        x: "Evidence to gather may include returning usage, task completion, acquisition cost, installation friction and the time required to support users. If the evidence shows that a dedicated app provides a benefit people can feel, the extra development cost becomes easier to defend.",
      },
      { t: "h2", x: "Avoid combining formats too early" },
      {
        t: "p",
        x: "Launching every possible interface at once creates too many places for the product experience to diverge. It also multiplies login, notification, analytics and support requirements before the team knows which workflows are valuable. Choose the surface where the product can learn fastest, establish that experience and then extend it when there is a clear need.",
      },
      {
        t: "p",
        x: "A sensible roadmap might begin with a website that validates demand, move to a web application for core operations and add a mobile app once frequent use justifies deeper device integration. The order is not a rule for every business, but it reflects a useful principle: build the evidence and the product at the same pace.",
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
      { t: "h2", x: "Look beyond the initial build" },
      {
        t: "p",
        x: "The purchase price of a framework is not the only cost. A practical decision also considers store releases, upgrade cycles, security fixes, specialist maintenance and the number of people who can make a change in future. Cross-platform is attractive when that ongoing cost is lower, but it is not free.",
      },
      {
        t: "p",
        x: "Ask what your team needs to support for the first two years. Will users require regular updates? Does the product depend on APIs that change quickly? Are all affected engineers comfortable with React and native platform concepts? Honest answers are more useful than popularity charts.",
      },
      { t: "h2", x: "Keep platform differences visible" },
      {
        t: "p",
        x: "Even cross-platform apps are not identical on iOS and Android. Navigation expectations, permission prompts, date pickers, accessibility settings and device behaviour differ. A strong implementation does not hide those differences; it provides a consistent product concept while respecting each platform.",
      },
      {
        t: "p",
        x: "Plan platform review as part of every significant feature. Test the same workflow on a representative device for each operating system, and document decisions that intentionally differ. This prevents a “shared code” shortcut from becoming a poor experience on both platforms.",
      },
      { t: "h2", x: "Prototype before making an irreversible choice" },
      {
        t: "p",
        x: "If the decision is uncertain, build the riskiest interaction rather than a full screen. Test a camera flow, background location, real-time data, complex animation or offline behaviour. A small proof can reveal whether the framework, the native SDK or the team’s assumptions are the real constraint.",
      },
      {
        t: "p",
        x: "The final recommendation should be framed around evidence: features, team skills, timeline, lifecycle cost and user behaviour. React Native is a strong default, but it should remain a decision rather than a habit.",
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
      { t: "h2", x: "Make the brief easy to challenge" },
      {
        t: "p",
        x: "A useful brief should invite questions. Include anything that is uncertain and explain why it matters. If a stakeholder expects an integration, say which service, data and process are involved. If a deadline is fixed, state whether it is a target or a genuine dependency, such as a public event or regulatory date.",
      },
      {
        t: "p",
        x: "Clear uncertainty is safer than confident assumptions. A team can assess a known unknown, propose a way to verify it and include a sensible contingency. Unknown assumptions hidden inside a polished specification are much harder to address.",
      },
      { t: "h2", x: "Prepare your decision-makers" },
      {
        t: "p",
        x: "Identify who can approve scope, budget and go-live decisions. A project slows down when a delivery team produces options but cannot tell who is authorised to choose. Name the sponsor, the main product stakeholder and the people responsible for content, operations and technical approval.",
      },
      {
        t: "p",
        x: "Agree on how feedback will be collected. Centralising decisions through one route is not the same as excluding affected teams. It means working with those teams while preserving one clear source of requirements and one predictable schedule for review.",
      },
      { t: "h2", x: "Give the team room to recommend" },
      {
        t: "p",
        x: "The strongest briefs combine clear outcomes with decision boundaries. They do not prescribe an interface or technology when that choice is the team’s area of expertise. Instead, they explain the problem, limits and evidence needed to make an informed recommendation.",
      },
      {
        t: "p",
        x: "After the initial discovery meeting, expect to review assumptions, delivery options and trade-offs. The aim is not for the proposal to match the first idea exactly. It is for all parties to agree on a plan that has the best chance of achieving the intended outcome.",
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
      { t: "h2", x: "Write the budget in outcomes and limits" },
      {
        t: "p",
        x: "A useful budget combines user-facing thresholds with technical limits. It might require a contentful paint below 2.5 seconds on a test device, a maximum JavaScript transfer of 170 kilobytes, and no third-party script in the primary checkout journey. The exact numbers should reflect the product and its users.",
      },
      {
        t: "p",
        x: "Record a measurement method beside each limit. Performance targets are difficult to interpret if every team tests a different page or connection. Use consistent URLs, representative content and a defined device profile.",
      },
      { t: "h2", x: "Make trade-offs visible" },
      {
        t: "p",
        x: "A feature or campaign may improve marketing while increasing page weight. A performance budget gives stakeholders a basis for choosing. The team can estimate the cost, explain the competing requirement and agree on an exception rather than discovering the regression after launch.",
      },
      {
        t: "p",
        x: "Exceptions should be temporary, documented and owned. They should have an expiration date or a follow-up action. Otherwise every exception becomes precedent, and the original budget quietly disappears.",
      },
      { t: "h2", x: "Optimise the critical journey" },
      {
        t: "p",
        x: "Start with the route that creates value: finding a service, completing a lead form, checking out or using a dashboard. Make that journey fast before polishing secondary pages. Prioritise server response time, image delivery, initial JavaScript and stable layout because those elements affect first impressions.",
      },
      {
        t: "p",
        x: "After the critical journey is stable, measure larger site flows. Editors should be able to publish, campaigns should remain compliant with the budget and administrators should receive useful visibility when a threshold is breached.",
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
      { t: "h2", x: "Reliability is also a team choice" },
      {
        t: "p",
        x: "A technology is not boring in isolation. It may be new to the team responsible for the product. Mature tools still introduce risk if nobody understands their deployment model, operational trade-offs or version policy.",
      },
      {
        t: "p",
        x: "The team should consider who owns the service at 2 a.m., how failures will be diagnosed and whether the project can be maintained without a single specialist. A familiar stack used consistently is usually less risky than a collection of impressive tools.",
      },
      { t: "h2", x: "Treat innovation as an investment" },
      {
        t: "p",
        x: "A new database, framework or cloud service may provide a genuine advantage. To justify it, document the problem it solves, the alternative that was rejected and the cost of learning, operating and replacing it.",
      },
      {
        t: "p",
        x: "Where possible, isolate the experiment behind a small boundary. Avoid making an unproven technology the foundation of every part of the product until a real use case shows that the investment is worthwhile.",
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
      { t: "h2", x: "Test the handover before completion" },
      {
        t: "p",
        x: "A handover should be demonstrated, not merely declared complete. Ask a member of the receiving team to clone the repository, configure the local environment and complete a routine deployment in a separate test environment. Record every missing instruction or unclear dependency.",
      },
      {
        t: "p",
        x: "The same exercise should cover support: who receives an alert, how issues are prioritised and how a rollback is initiated. If these activities only work when the original developers are present, the handover has more work to do.",
      },
      { t: "h2", x: "Document decisions with their context" },
      {
        t: "p",
        x: "Lists of technologies and diagrammed components are useful, but the future team will also need to understand why they were chosen. Keep a short architecture record for significant decisions, including the alternatives considered and the constraints at the time.",
      },
      {
        t: "p",
        x: "Review this documentation regularly. When a decision is reversed, preserve the original context and explain what changed. A future maintainer should be able to distinguish a deliberate constraint from an accidental pattern.",
      },
      { t: "h2", x: "Leave a maintenance plan" },
      {
        t: "p",
        x: "Define how dependencies are reviewed, how backups are verified and how security updates are handled. Include the owner and expected response for each item. Small, scheduled maintenance tasks are easier to sustain than an emergency upgrade created by a neglected system.",
      },
      {
        t: "p",
        x: "Finally, agree on what happens when the product needs change. A clear route to estimates, new work and incident support protects both the organisation and the software. Independence means the team has control and support, not that every future decision has to be made alone.",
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
      { t: "h2", x: "Test complete user journeys" },
      {
        t: "p",
        x: "Inspecting a single translated heading is not enough. Walk through registration, errors, notifications, receipts and administrative screens in every supported language. Text that fits on a desktop page may overlap controls on a narrow device or change the meaning of a warning.",
      },
      {
        t: "p",
        x: "Include native readers in testing where possible. Automated checks can identify missing keys and layout overflow, but they cannot judge tone, cultural appropriateness or whether a translated term reflects the product’s actual meaning.",
      },
      { t: "h2", x: "Plan for names and external data" },
      {
        t: "p",
        x: "User names, addresses, phone numbers and dates do not follow one international pattern. Avoid splitting a single name field into assumptions about first and last names, and do not use locale-specific formats unless the interface clearly expects them.",
      },
      {
        t: "p",
        x: "Define the storage format separately from the display format. Dates, currencies and numbers should be converted at the presentation boundary, with the original meaning retained in the system.",
      },
      { t: "h2", x: "Make the locale part of the product model" },
      {
        t: "p",
        x: "Locale affects language, direction, formats and sometimes availability. Represent these settings consistently and determine which one is explicit, inherited and user-controlled. This avoids a broken state where an account has Arabic content but an English number format or the wrong reading direction.",
      },
      {
        t: "p",
        x: "Internationalisation is a foundation rather than a final content task. Built into the data model, design system and release process, it allows a product to enter a new language market with a controlled change rather than a large rewrite.",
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
