export const profile = {
  name: "Sandip Sharma",
  initials: "SS",
  title: "React Developer | React Native Developer",
  location: "Mumbai, India",
  summary:
    "Results-driven React Native and React Developer with 2+ years of experience building high-performance, cross-platform mobile and web applications.",
  education: "B.Sc. Information Technology · CGPA 9.0/10.0",
  github: "https://github.com/sandipsharma0208",
  avatar: "/sandip-profile-v2.png",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || null,
  email: "sandipsharma0206@gmail.com",
} as const;

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const experience = [
  {
    company: "IDSSPL Technologies Pvt. Ltd.",
    role: "React Developer",
    dates: "June 2026 – November 2026",
    points: [
      "Working on enterprise Core Banking System (CBS) and Internet Banking applications using React, TypeScript, Redux, REST APIs, and reusable frontend architecture.",
      "Contributed to production delivery of CBS, completing major frontend modules and supporting live deployment within 2 months; delivered the Internet Banking frontend in 1 month.",
      "Developed Account Master, Customer Master, Customer Authorization, Branch GL Balance, Clearing, and Deposits modules with account validations, deposit and maturity calculations, interest rates, and Maker-Checker authorization.",
      "Built reusable tables, cards, forms, modals, search, filtering, pagination, validations, and API-integrated components across enterprise banking workflows.",
      "Integrated REST APIs using Postman and used Cursor, Claude, and OpenAI Codex for code generation, debugging, and documentation.",
    ],
  },
  {
    company: "Websites.co.in",
    role: "React Native Developer",
    dates: "January 2026 – June 2026",
    points: [
      "Developed the iOS application from scratch using React Native and existing Android logic, architecture, and UI/UX patterns, reducing development time by 40%.",
      "Launched a production-ready iOS app on the App Store.",
      "Analyzed and translated Android-native features into cross-platform React Native components, ensuring 100% feature parity.",
      "Maintained consistent business logic and user experience using Redux Toolkit, shared API integration logic, and navigation flows.",
      "Resolved iOS-specific challenges including safe-area handling, permissions, deep linking, and platform-specific UI adaptations.",
      "Adapted UI/UX to iOS Human Interface Guidelines while maintaining alignment with the Android version.",
    ],
  },
  {
    company: "Fyntune Solution",
    role: "Frontend Engineer (React.js / React Native)",
    dates: "January 2024 – May 2025",
    points: [
      "Developed an InsureTech employee benefits platform serving 100+ organizations with claims, policy administration, wellness events, and HR dashboards.",
      "Extended the platform to mobile with React Native applications published on Google Play.",
      "Integrated real-time claim details from TPAs and simplified client onboarding, reducing setup time by 60%.",
      "Enabled brokers to customize up to 90% of the portal for employer-specific requirements through configurable components.",
      "Implemented role-based access control (RBAC) with distinct features and permissions for brokers, employers, and employees.",
      "Reduced application load time by 35% through code splitting, lazy loading, and optimized API calls.",
    ],
  },
] as const;

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "JavaScript",
      "TypeScript",
      "Python",
      "React",
      "React Native",
      "React Native CLI",
      "Expo",
      "Next.js",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "State Management",
    skills: ["Redux", "Redux Toolkit", "Context API", "TanStack Query"],
  },
  {
    title: "UI & Styling",
    skills: [
      "Material UI",
      "Chakra UI",
      "Tailwind CSS",
      "Bootstrap 5",
      "Styled Components",
      "React Hook Form",
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MySQL",
      "MongoDB",
      "Firebase",
    ],
  },
  {
    title: "Testing & Tools",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Chrome DevTools",
      "Android Studio",
      "Xcode",
      "Jest",
      "React Testing Library",
      "EAS",
    ],
  },
  {
    title: "AI & Architecture",
    skills: [
      "Cursor",
      "Claude",
      "OpenAI Codex",
      "Performance Optimization",
      "Micro-frontends",
    ],
  },
] as const;

export const projects = [
  {
    number: "01",
    title: "Talk to Buddy",
    category: "Full-stack project",
    description: "A MERN-stack application with login and sign-up screens.",
    preview: "buddy",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    live: "https://talk-to-buddy.onrender.com",
    github: "https://github.com/sandipsharma0208/talk_buddy",
  },
  {
    number: "02",
    title: "Course Management",
    category: "Web application",
    description:
      "A course management application with a live dashboard interface.",
    preview: "course",
    tags: [],
    live: "https://course-management-olive.vercel.app",
    github: "https://github.com/sandipsharma0208/Course-Management",
  },
  {
    number: "03",
    title: "JK Martial Arts Academy",
    category: "Academy website",
    description:
      "A karate academy website featuring training programs, class categories, member testimonials, pricing plans, and a contact form.",
    preview: "martial-arts",
    tags: ["Vite", "React"],
    live: "https://martial-arts-academy.vercel.app/",
    github: "https://github.com/sandipsharma0208/martial-arts-academy",
  },
  {
    number: "04",
    title: "Fixora",
    category: "Mobile application",
    description: "A mobile application built with Expo.",
    preview: "fixora",
    tags: ["Expo"],
    live: null,
    github: "https://github.com/sandipsharma0208/fixora",
  },
  {
    number: "05",
    title: "Payora",
    category: "Mobile application",
    description:
      "A multi-currency wallet for sending money, exchanging 13 currencies at the mid-market rate, and paying abroad. Includes Face ID, QR payments, and a NestJS double-entry ledger.",
    preview: "payora",
    tags: [
      "React Native",
      "Expo SDK 51",
      "TypeScript",
      "Expo Router",
      "Reanimated",
      "Face ID",
      "NestJS",
      "Prisma",
      "PostgreSQL",
    ],
    live: null,
    github: "https://github.com/sandipsharma0208/payora",
  },
] as const;

export const services = [
  "React.js Web Development",
  "Next.js Website Development",
  "React Native Mobile Applications",
  "Responsive UI Development",
  "REST API Integration",
  "Frontend Performance Optimization",
] as const;
