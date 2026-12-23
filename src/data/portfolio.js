export const profile = {
  name: "George Ivwrighreburhonse",
  title: "Software Engineer · Full Stack Developer",
  initials: "GI",
  email: "juliusarise1234@gmail.com",
  phone: "+2348079496431",
  yearsExperience: "4+",
  introVideoUrl: "",
  github: "https://github.com/juliusgeorge12",
  linkedIn: "https://linkedin.com/in/shining-george",
  resumeUrl: "/George-Ivwrighreburhonse-Software-Engineer-Resume.pdf",
  summary:
    "Backend-focused software engineer building scalable, maintainable production applications—from REST APIs and SaaS platforms to automation systems and AI-powered products.",
  footerNote:
    "Building dependable APIs, useful product features, and production-ready systems.",
  introduction:
    "I turn business requirements into dependable software. I enjoy owning the whole journey: understanding the problem, shaping the architecture, building the product, and getting it running in production.",
};

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export const featuredTechnologies = [
  "PHP / Laravel",
  "Node.js / TypeScript",
  "ExpressJS & NestJS",
  "REST APIs",
  "React & Vue",
  "PostgreSQL / MySQL",
  "Docker / AWS",
  "Kubernetes",
  "WebSockets / Event-driven architecture",
  "Redis / Elasticsearch",
  "Prisma / TypeORM",
  "TDD / PHPUnit / Jest",
];

export const homeMetrics = [
  { value: "4+", label: "years building" },
  { value: "2,000+", label: "users supported" },
  { value: "40%", label: "lower ad spend" },
];

export const engineeringStages = [
  { number: "01", label: "Understand", icon: "⌕" },
  { number: "02", label: "Design", icon: "◇" },
  { number: "03", label: "Build", icon: "⌘" },
  { number: "04", label: "Deploy", icon: "↗" },
];

export const skillGroups = [
  {
    name: "Languages",
    skills: ["PHP", "TypeScript", "JavaScript", "Go", "Python", "SQL", "HTML", "CSS"],
  },
  {
    name: "Backend & APIs",
    skills: [
      "Laravel",
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "API integrations",
      "JWT",
      "OAuth 2.0",
      "RBAC",
      "WebSockets",
      "Event-driven architecture",
    ],
  },
  {
    name: "Frontend",
    skills: ["React", "Vue.js", "Tailwind CSS", "Bootstrap", "jQuery", "Responsive UI"],
  },
  {
    name: "Data & messaging",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Elasticsearch",
      "Apache Kafka",
      "RabbitMQ",
    ],
  },
  {
    name: "ORMs",
    skills: ["Prisma", "TypeORM", "Eloquent"],
  },
  {
    name: "Cloud & delivery",
    skills: [
      "Docker",
      "Kubernetes",
      "Linux",
      "Nginx",
      "AWS",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    name: "Testing & practices",
    skills: [
      "PHPUnit",
      "Pest",
      "Jest",
      "Cypress",
      "Unit testing",
      "Integration testing",
      "TDD",
      "SOLID",
      "DDD",
      "MVC",
    ],
  },
];

export const experience = [
  {
    company: "Tampa AC Service",
    role: "Software Engineer (Contract)",
    period: "Jan 2026 — Sep 2026",
    summary:
      "Designed an automated lead-management and customer-engagement system to streamline customer acquisition.",
    highlights: [
      "Built lead capture, tracking, follow-up, and external-service integrations.",
      "Helped reduce paid advertising spend by 40%.",
      "Translated sales processes into technical workflows with stakeholders.",
    ],
  },
  {
    company: "Mango Entertainment",
    role: "Software Engineer · Remote",
    period: "Jan 2025 — Jan 2026",
    summary:
      "Developed backend features and REST APIs for a Laravel livestreaming and battle platform serving 2,000+ users.",
    highlights: [
      "Implemented authentication, authorization, and role-based access control.",
      "Owned an admin-to-user notification system for in-app, email, and push.",
      "Improved reliability with automated testing, database optimization, and production debugging.",
    ],
  },
  {
    company: "Zeroflulffs",
    role: "Software Engineer (Contract)",
    period: "Oct 2024 — Jan 2025",
    summary:
      "Improved AI content and image-generation workflows, including integrations with third-party AI APIs.",
    highlights: [
      "Raised generated content quality by 40% through prompt and processing improvements.",
      "Improved generated image quality by 50% by updating model workflows.",
    ],
  },
  {
    company: "Independent",
    role: "Software Engineer · Consultant",
    period: "Jan 2023 — Sep 2024",
    summary:
      "Designed backend systems for SaaS, fintech, and business automation projects.",
    highlights: [
      "Delivered APIs, authentication, payment integrations, dashboards, and background workers.",
      "Deployed applications to Linux/VPS infrastructure using Docker and Nginx.",
      "Worked directly with clients from requirements through production delivery.",
    ],
  },
  {
    company: "Vibeportfolio Ltd",
    role: "Backend Engineer",
    period: "May 2022 — Jan 2023",
    summary:
      "Designed and deployed backend systems and REST APIs for client projects.",
    highlights: [
      "Implemented business logic, database structures, authentication, and API integrations.",
      "Containerized and deployed applications using Docker and Nginx.",
    ],
  },
];

export const projects = [
  {
    slug: "lead-management-automation",
    name: "Lead management automation",
    category: "Business automation",
    year: "2026",
    visual: "fieldnotes",
    summary:
      "A connected lead-capture and follow-up workflow designed to make customer acquisition easier to manage.",
    description:
      "Designed and delivered an automated lead-management and customer-engagement system for Tampa AC Service. The work connected lead capture, tracking, follow-up, and external services into a clearer operating workflow.",
    highlights: [
      "Streamlined lead capture, tracking, and customer follow-up.",
      "Integrated external services into the sales workflow.",
      "Helped reduce paid advertising spend by 40%.",
    ],
    technologies: ["Lead workflows", "API integrations", "Customer engagement"],
    stats: [{ value: "40%", label: "lower paid advertising spend" }],
  },
  {
    slug: "livestreaming-notifications",
    name: "Livestreaming platform notifications",
    category: "Backend systems",
    year: "2025",
    visual: "goodwell",
    summary:
      "A multi-channel notification system built for a livestreaming platform serving more than 2,000 users.",
    description:
      "Owned the end-to-end development and deployment of an admin-to-user notification system for Mango Entertainment. It brought in-app, email, and push messages into a single workflow alongside ongoing backend and API development.",
    highlights: [
      "Built and shipped the notification system from implementation to deployment.",
      "Supported in-app, email, and push notification channels.",
      "Worked on a platform serving 2,000+ users.",
    ],
    technologies: ["Laravel", "PHP", "REST APIs", "Docker", "PHPUnit", "Pest"],
    stats: [{ value: "2,000+", label: "platform users" }],
  },
  {
    slug: "distributed-monitoring-automation",
    name: "Distributed monitoring & automation",
    category: "Distributed systems",
    year: "2024",
    visual: "northstar",
    summary:
      "A distributed worker architecture for scheduled jobs, monitoring tasks, and real-time operational updates.",
    description:
      "Designed a worker-based system for scheduling, asynchronous processing, orchestration, state management, and live updates. Containerized services and added WebSocket communication for operational visibility.",
    highlights: [
      "Separated scheduled and asynchronous work across distributed workers.",
      "Added orchestration and state management for long-running tasks.",
      "Used WebSockets to provide real-time operational updates.",
    ],
    technologies: ["Distributed workers", "Docker", "WebSockets", "Async processing"],
    stats: [],
  },
  {
    slug: "ai-content-generation",
    name: "AI content generation workflows",
    category: "Applied AI",
    year: "2024",
    visual: "fieldnotes",
    summary:
      "Refined content and image-generation pipelines by improving prompts, validation, and processing workflows.",
    description:
      "Improved AI-generated content quality and reworked image-generation workflows around updated models, while maintaining integrations with third-party AI APIs.",
    highlights: [
      "Increased generated content quality by 40%.",
      "Improved generated image quality by 50%.",
      "Maintained integrations between application services and AI APIs.",
    ],
    technologies: ["AI APIs", "Prompt engineering", "Output validation"],
    stats: [
      { value: "40%", label: "higher content quality" },
      { value: "50%", label: "higher image quality" },
    ],
  },
  {
    slug: "laravel-recraft",
    name: "Laravel Recraft",
    category: "Open source",
    year: "2024",
    visual: "northstar",
    summary:
      "An open-source Laravel/PHP package that simplifies integration with the Recraft AI image-generation API.",
    description:
      "Created and published a reusable PHP package to make it easier for Laravel applications to work with the Recraft image-generation API.",
    highlights: [
      "Published an open-source PHP package.",
      "Wrapped API integration in a Laravel-friendly developer experience.",
    ],
    technologies: ["PHP", "Laravel", "REST APIs"],
    stats: [],
  },
  {
    slug: "instascrapper",
    name: "InstaScrapper",
    category: "Open source",
    year: "2023",
    visual: "goodwell",
    summary:
      "An open-source PHP library for extracting post engagement data for data-processing and automation workflows.",
    description:
      "Built a reusable PHP library for collecting Instagram post engagement data, including comments and likes, for data-processing and automation use cases.",
    highlights: [
      "Published an open-source PHP library.",
      "Focused on extracting post engagement metrics for downstream processing.",
    ],
    technologies: ["PHP", "Data processing", "Automation"],
    stats: [],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Get to the real problem, the people it affects, and what a good outcome looks like.",
  },
  {
    number: "02",
    title: "Design the system",
    description:
      "Choose the right architecture, data model, and integration points before complexity piles up.",
  },
  {
    number: "03",
    title: "Build & validate",
    description:
      "Deliver in small steps, with testable code, shared progress, and useful feedback along the way.",
  },
  {
    number: "04",
    title: "Ship & support",
    description:
      "Deploy with care, document the important decisions, and leave the system ready to grow.",
  },
];

export const services = [
  {
    number: "01",
    title: "Backend & API development",
    description:
      "Reliable services, clear API contracts, and data models designed around how the product needs to work.",
    tags: ["Laravel", "Node.js", "REST APIs"],
    icon: "↗",
  },
  {
    number: "02",
    title: "Integrations & automation",
    description:
      "Connect tools and streamline operational work with secure integrations and resilient background processing.",
    tags: ["Integrations", "Workers", "WebSockets"],
    icon: "⌘",
  },
  {
    number: "03",
    title: "Full-stack product work",
    description:
      "Ship polished features across the stack, from responsive React interfaces to production-ready infrastructure.",
    tags: ["React", "Vue.js", "Docker"],
    icon: "✳",
  },
];
