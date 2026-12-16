import arkcaveImage from "@/assets/projects/arkcave.png";
import asvaImage from "@/assets/projects/asva.webp";
import bilmaScentsImage from "@/assets/projects/bilma-scents.png";
import examentorImage from "@/assets/projects/examentor.png";
import recycloAppImage from "@/assets/projects/recyclo-app.png";
import tripleRRecyclingImage from "@/assets/projects/triplerrecyclingltd.png";

export const principles = [
  {
    title: "Built to grow",
    text: "We leave room in the architecture for more users, new markets and changes of direction, so growth does not force a rewrite.",
    img: "",
  },
  {
    title: "Fast by default",
    text: "Performance is considered from the first sprint. Rendering, bundle size and database design are decided early, not rescued late.",
    img: "",
  },
  {
    title: "Chosen, not fashionable",
    text: "We adopt new tools when they solve a real problem, and keep established ones where they already do the job well.",
    img: "",
  },
];

export const process = [
  {
    title: "Discovery",
    text: "We start with your goals, your users and the technical constraints.",
    points: [
      "Goals and success measures",
      "Users and key journeys",
      "Technical risks identified early",
    ],
  },
  {
    title: "Planning and design",
    text: "Scope, structure and interface are specified before building begins.",
    points: [
      "Agreed scope and priorities",
      "Wireframes and interface design",
      "Architecture and technology choices",
    ],
  },
  {
    title: "Build and test",
    text: "Iterative development, with testing throughout rather than at the end.",
    points: [
      "Working software you can review",
      "Testing alongside development",
      "Readable, documented code",
    ],
  },
  {
    title: "Launch",
    text: "Deployment and integration into the infrastructure you already run.",
    points: [
      "Deployment and configuration",
      "Integration with existing systems",
      "A clear handover",
    ],
  },
  {
    title: "Support",
    text: "Ongoing maintenance and improvement once the product is live.",
    points: [
      "Updates and monitoring",
      "Security and performance upkeep",
      "Technical support when you need it",
    ],
  },
];

export const standards = [
  "Responsive on phones, tablets and desktops",
  "Accessible: keyboard use, contrast and clear structure",
  "Written to be read: consistent, documented code",
  "Tested before it reaches your users",
  "Secure by default, with sensible access controls",
];

export const services = [
  {
    slug: "websites",
    title: "Websites",
    text: "Fast, responsive websites and landing pages that present a business clearly.",
    detail:
      "From a single landing page to a multi-page company site, built with your branding carried through every screen and tuned to load quickly on any device.",
    points: [
      "Responsive design",
      "Landing pages and multi-page sites",
      "Custom branding",
    ],
    visual: "site",
  },
  {
    slug: "web-applications",
    title: "Web applications",
    text: "Custom platforms, dashboards and SaaS products built for real operational complexity.",
    detail:
      "Software shaped around how your organisation works: accounts and roles, dashboards, workflows and integrations, on an architecture that can keep growing.",
    points: ["Scalable architecture", "Security", "Performance optimisation"],
    visual: "app",
  },
  {
    slug: "e-commerce",
    title: "E-commerce",
    text: "Online stores with a product catalogue, cart, payment integration and an admin panel.",
    detail:
      "Storefronts that are simple to shop and simple to manage, with the catalogue, checkout and back-office tools your team needs day to day.",
    points: ["Product catalogue", "Payments", "Admin panel"],
    visual: "store",
  },
  {
    slug: "mobile-apps",
    title: "Mobile apps",
    text: "Cross-platform apps for iOS and Android, built with React Native and Expo.",
    detail:
      "One team and one approach for both platforms, with a backend and web companion where the product needs one.",
    points: ["iOS and Android", "React Native and Expo"],
    visual: "mobile",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX design",
    text: "Wireframes, high-fidelity interfaces and responsive design systems.",
    detail:
      "Design that is specified before it is built: flows and wireframes first, then polished interfaces and a system your team can extend.",
    points: [
      "User research",
      "Wireframing and prototyping",
      "Interaction design",
    ],
    visual: "design",
  },
  {
    slug: "maintenance-support",
    title: "Maintenance and support",
    text: "Updates, monitoring and technical support that keep a product secure and dependable.",
    detail:
      "Software needs care after launch. We keep dependencies current, watch performance and security, and fix issues quickly.",
    points: ["Updates and optimisation", "Security", "Technical support"],
    visual: "support",
  },
];

export const technologies = [
  "React",
  "Next.js",
  "React Native",
  "Expo",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Supabase",
  "Tailwind CSS",
  "REST APIs",
  "AWS",
];

export const work = [
  {
    slug: "recyclo",
    title: "Recyclo",
    kind: "Mobile app",
    text: "A cross-platform app for recycling and waste management, built with React Native and Expo.",
    img: recycloAppImage,
    caseStudy: {
      overview:
        "Recyclo is a mobile product for recycling and waste management. The project focused on making the service available through a consistent experience across mobile devices.",
      challenge:
        "Recycling and waste-management services need an accessible digital touchpoint that people can use while on the move.",
      approach:
        "We built a cross-platform application with React Native and Expo, giving the product a shared foundation for iOS and Android.",
      outcome:
        "The result is a dedicated mobile app foundation for recycling and waste-management workflows, designed to work across both major mobile platforms.",
      capabilities: [
        "Cross-platform mobile application",
        "Recycling and waste-management workflows",
        "React Native and Expo",
      ],
    },
  },
  {
    slug: "arkcave",
    title: "ArkCave",
    kind: "E-commerce",
    text: "A full-stack multi-tenant e-commerce platform serving customers, vendors, and administrators through separate purpose-built interfaces. Responsible for the vendor dashboard — inventory management, order fulfillment, wallet and withdrawal flows, and an analytics suite",
    img: arkcaveImage,
    caseStudy: {
      overview:
        "ArkCave is a multi-tenant e-commerce platform with separate interfaces for customers, vendors, and administrators. My contribution focused on the vendor dashboard and its day-to-day operations.",
      challenge:
        "Vendors need to manage products, orders, and payouts in one place, while administrators and customers need interfaces suited to their own roles.",
      approach:
        "We built the vendor workspace around inventory management, order fulfillment, wallet and withdrawal flows, and an analytics suite, as part of the wider multi-tenant platform.",
      outcome:
        "Vendors have a dedicated operational dashboard within a commerce platform designed around distinct customer, vendor, and administrator experiences.",
      capabilities: [
        "Multi-tenant e-commerce platform",
        "Vendor inventory and order management",
        "Wallet, withdrawals, and analytics",
      ],
    },
  },
  {
    slug: "asva-drive",
    title: "ASVA-DRIVE",
    kind: "Web app",
    text: "A cloud storage platform built for students to upload, organize, and securely share files. Focused on a clean, responsive interface with lazy-loaded file previews, folder organization, and bookmarking, so users can manage large file libraries without friction across devices.",
    img: asvaImage,
    caseStudy: {
      overview:
        "ASVA-DRIVE is a cloud storage platform for students to upload, organize, and share their files. Its interface is designed to keep large file libraries manageable across devices.",
      challenge:
        "Students need to find and work with files in sizeable libraries without a cluttered interface or slow-loading previews.",
      approach:
        "We focused on a responsive interface with folder organization, bookmarking, and lazy-loaded file previews to make browsing and managing files more straightforward.",
      outcome:
        "Students can organize and share files through a responsive cloud-storage experience with practical tools for navigating larger libraries.",
      capabilities: [
        "Cloud file uploads and sharing",
        "Folder organization and bookmarking",
        "Responsive interface with lazy-loaded previews",
      ],
    },
  },
  {
    slug: "examentor",
    title: "Examentor",
    kind: "Web app",
    text: "An online assessment platform helping students prepare for JAMB and WAEC examinations, while giving parents visibility into their wards' progress.",
    img: examentorImage,
    caseStudy: {
      overview:
        "Examentor is an online assessment platform for students preparing for JAMB and WAEC examinations, with progress visibility for parents.",
      challenge:
        "Exam preparation involves both practice for students and a way for parents to follow their wards' progress over time.",
      approach:
        "We created an assessment platform that supports student exam preparation and makes progress available for parents to monitor.",
      outcome:
        "Students and parents have a shared platform for assessment and visibility into preparation for JAMB and WAEC.",
      capabilities: [
        "Online assessments",
        "JAMB and WAEC preparation",
        "Progress monitoring for parents",
      ],
    },
  },
  {
    slug: "bilma-scent",
    title: "Bilma Scent",
    kind: "E-commerce",
    text: "An online perfume store with a product catalogue, cart and payment integration.",
    img: bilmaScentsImage,
    caseStudy: {
      overview:
        "Bilma Scent is an online perfume store built to let customers browse a product catalogue and complete purchases online.",
      challenge:
        "The business needed a straightforward way to present its perfume range and support customers through checkout.",
      approach:
        "We brought the catalogue, shopping cart, and payment integration together in an online storefront.",
      outcome:
        "Customers can browse products and place orders through one connected e-commerce experience.",
      capabilities: [
        "Online perfume catalogue",
        "Shopping cart",
        "Payment integration",
      ],
    },
  },
  {
    slug: "triple-r-recycling",
    title: "Triple R Recycling",
    kind: "Website",
    text: "Corporate website for an Abuja social enterprise focused on PET bottle collection and community empowerment.",
    img: tripleRRecyclingImage,
    caseStudy: {
      overview:
        "Triple R Recycling is an Abuja social enterprise working in PET bottle collection and community empowerment. We built a corporate website to introduce its work online.",
      challenge:
        "The organisation needed a clear public-facing presence that communicates both its recycling work and its community focus.",
      approach:
        "We created a corporate website centered on the organisation and its focus on PET bottle collection and community empowerment.",
      outcome:
        "Triple R Recycling has a dedicated online presence to explain its work and introduce the organisation to visitors.",
      capabilities: [
        "Corporate website",
        "PET bottle collection",
        "Community empowerment",
      ],
    },
  },
];

export const serviceOptions = [
  "Website",
  "Web application",
  "E-commerce",
  "Mobile app",
  "UI/UX design",
  "Maintenance and support",
  "Something else",
];

export const faqs = [
  {
    q: "How does a project start?",
    a: "With a conversation about your goals, your users and any constraints. From that we agree a scope and a plan before any building begins, so you know what to expect.",
  },
  {
    q: "Do you work with clients in other countries?",
    a: "Yes. Khawman is remote-first and works with clients worldwide. We keep communication written and clear so time zones are never an obstacle.",
  },
  {
    q: "Which technologies do you use?",
    a: "Mostly React, Next.js, TypeScript, React Native with Expo, Node.js and PostgreSQL. We choose tools for the problem in front of us, and will tell you plainly if something else fits better.",
  },
  {
    q: "Can you work with a system we already have?",
    a: "Yes. Integration with existing infrastructure is part of how we launch software, and we review an existing codebase before changing it.",
  },
  {
    q: "Do you support the product after launch?",
    a: "Yes. Maintenance and support is one of our services: updates, monitoring, security and technical help once the product is live.",
  },
  {
    q: "What do you need from us to get a quote?",
    a: "A short description of what you want to build, who it is for, and any deadline. The planner on our services page can help you shape that brief.",
  },
];

// Planner: turns a few choices into a starting brief.
export const planner = {
  types: [
    {
      id: "Website",
      approach:
        "A responsive website built with React or Next.js and Tailwind CSS.",
    },
    {
      id: "Web application",
      approach:
        "A web application built with React or Next.js, Node.js and PostgreSQL.",
    },
    {
      id: "E-commerce",
      approach:
        "A storefront with a managed catalogue, checkout and an admin panel.",
    },
    {
      id: "Mobile app",
      approach:
        "A cross-platform app built with React Native and Expo, with a Node.js and PostgreSQL backend.",
    },
    {
      id: "UI/UX design",
      approach:
        "Flows and wireframes first, then high-fidelity screens and a design system.",
    },
    {
      id: "Maintenance and support",
      approach:
        "A review of the current product, then regular updates, monitoring and support.",
    },
  ],
  needs: [
    { id: "Accounts and roles", note: "Authentication and role-based access" },
    { id: "Payments", note: "Payment provider integration" },
    { id: "Admin dashboard", note: "An admin dashboard for your team" },
    {
      id: "Existing systems",
      note: "API integration with your existing systems",
    },
    {
      id: "Web and mobile",
      note: "A shared backend serving both web and mobile",
    },
    {
      id: "Multiple languages",
      note: "Multi-language content, including right-to-left layouts",
    },
  ],
  stages: [
    {
      id: "Just an idea",
      first: "A discovery session to define goals, users and scope.",
    },
    {
      id: "Designs ready",
      first: "A technical review of your designs, then a build plan.",
    },
    {
      id: "Existing product",
      first: "A review of the current codebase before any changes.",
    },
  ],
};
