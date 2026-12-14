import type { TechLogoKey } from "@/components/sawad/TechLogos";

export interface SawadStat {
  value: string;
  line1: string;
  line2: string;
}

export interface SawadFeatureCard {
  id: string;
  title: string;
  href: string;
  variant: "orange" | "lime";
}

export interface SawadProject {
  title: string;
  subtitle: string;
  period: string;
  href: string;
  badge: string;
  accent: "orange" | "lime";
}

export interface SawadExperienceMetric {
  value: string;
  label: string;
}

export interface SawadExperience {
  company: string;
  role: string;
  description: string;
  metrics?: readonly SawadExperienceMetric[];
  highlights: readonly string[];
  technologies: readonly string[];
  period: string;
  href: string;
}

export interface SawadEducation {
  degree: string;
  school: string;
  period: string;
  score: string;
}

export interface SawadTool {
  name: string;
  category: string;
  icon: TechLogoKey;
}

export interface SawadBlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: readonly string[];
}

export const SAWAD_DATA = {
  site: {
    title: "Amanalingeswaran R — Frontend Developer",
    description:
      "Frontend Developer with 4.5+ years of experience developing scalable, responsive web applications using React.js, JavaScript & TypeScript.",
    url: "https://amarr.netlify.app",
    favicon: "https://framerusercontent.com/images/eVTjd4i7OQQ9C0ht13t6fN1Euo.png",
  },
  profile: {
    name: "Amanalingeswaran R",
    initials: "AR",
    bio: "Frontend Developer with 4.5+ years of experience building scalable React.js web apps.",
    image:
      "https://raw.githubusercontent.com/Amarnath0604/portfolio-two/main/public/amarnath-pic.jpeg",
    email: "amarnathravi33@gmail.com",
    phone: "+91 6369422143",
    socials: [
      { name: "GitHub", href: "https://github.com/Amarnath0604/", icon: "github" as const },
      { name: "LinkedIn", href: "https://linkedin.com/in/amarnath9451/", icon: "linkedin" as const },
      { name: "Email", href: "mailto:amarnathravi33@gmail.com", icon: "mail" as const },
      { name: "Phone", href: "tel:+916369422143", icon: "phone" as const },
    ],
  },
  nav: [
    { label: "Home", href: "/", icon: "home" as const },
    { label: "Projects", href: "/projects", icon: "projects" as const },
    { label: "Experience", href: "/experience", icon: "experience" as const },
    { label: "Skills", href: "/tools", icon: "tools" as const },
    { label: "Highlights", href: "/blog", icon: "thoughts" as const },
  ],
  hero: {
    headingTop: "FRONTEND",
    headingMuted: "DEVELOPER",
    subtitle:
      "Frontend Developer with 4.5+ years of experience in developing scalable, responsive web applications using React.js, JavaScript & modern frontend frameworks. Skilled in building reusable components, optimizing application performance, and ensuring accessibility.",
    stats: [
      { value: "4.5+", line1: "YEARS OF", line2: "EXPERIENCE" },
      { value: "90+", line1: "LIGHTHOUSE", line2: "PERF SCORE" },
      { value: "30%", line1: "PERFORMANCE", line2: "IMPROVEMENT" },
    ] satisfies readonly SawadStat[],
    cards: [
      {
        id: "motion",
        title: "TELEHEALTH APPS, CHIME SDK, 90+ LIGHTHOUSE",
        href: "/experience",
        variant: "orange",
      },
      {
        id: "stack",
        title: "REACT.JS, TYPESCRIPT, JAVASCRIPT, REDUX",
        href: "/projects",
        variant: "lime",
      },
    ] satisfies readonly SawadFeatureCard[],
  },
  projects: {
    headingTop: "KEY",
    headingMuted: "PROJECTS",
    items: [
      {
        title: "Telehealth Web Application",
        subtitle:
          "React.js, TypeScript, Amazon Chime SDK & REST APIs — patient workflows, encounter summaries, SOAP notes, and real-time video consultations.",
        period: "Mar 2025 - Present",
        href: "/experience",
        badge: "CHIME",
        accent: "orange",
      },
      {
        title: "Real-Time Analytics & React POS",
        subtitle:
          "React.js, JavaScript & REST APIs — real-time reporting dashboards, inventory tracking, and POS solutions for business operations.",
        period: "May 2022 - Mar 2025",
        href: "/experience",
        badge: "POS",
        accent: "lime",
      },
      {
        title: "Admin Portals & Configuration Tools",
        subtitle:
          "React.js, Context API & Redux — CRUD workflows, Two-Factor Authentication (2FA), access token management, and RBAC.",
        period: "May 2022 - Mar 2025",
        href: "/experience",
        badge: "2FA",
        accent: "orange",
      },
      {
        title: "WordPress & WooCommerce Platforms",
        subtitle:
          "Custom PHP, payment integrations, accessibility compliance, DNS/SSL setup, website migrations, and speed optimization.",
        period: "Oct 2021 - Mar 2025",
        href: "/experience",
        badge: "WP",
        accent: "lime",
      },
    ] satisfies readonly SawadProject[],
  },
  experience: {
    headingTop: "4.5+ YEARS OF",
    headingMuted: "EXPERIENCE",
    items: [
      {
        company: "Humworld Services",
        role: "Web Developer",
        description:
          "Developing and scaling telehealth web applications with React.js, TypeScript, REST APIs, and Amazon Chime SDK.",
        metrics: [
          { value: "30%", label: "Performance Boost" },
          { value: "90+", label: "Lighthouse Score" },
          { value: "25%", label: "Faster Delivery" },
        ],
        highlights: [
          "Developed and enhanced telehealth applications using React.js, JavaScript, TypeScript, and REST APIs, delivering secure patient workflows, encounter summaries, SOAP notes, and provider-facing features.",
          "Led the migration of legacy JavaScript modules to React.js, building reusable components and custom hooks using component-based architecture and clean code principles.",
          "Integrated Amazon Chime SDK to enable secure real-time video consultations, virtual appointments, and seamless communication for healthcare providers and patients.",
          "Improved application performance by 30% using Lighthouse, code splitting, lazy loading, memoization, and bundle optimization, achieving 90+ Lighthouse performance scores across key modules.",
          "Refactored legacy code following SOLID, DRY, and clean coding practices, reducing technical debt, improving maintainability, and accelerating feature development by 25%.",
          "Performed code reviews, mentored junior developers, contributed to frontend architecture, and collaborated in Agile/Scrum teams using Git, CI/CD, and best practices.",
        ],
        technologies: [
          "React.js",
          "TypeScript",
          "JavaScript (ES6+)",
          "Amazon Chime SDK",
          "REST APIs",
          "Lighthouse",
          "CI/CD",
        ],
        period: "Mar 2025 - Present",
        href: "https://www.humhealth.com/",
      },
      {
        company: "ZED Digital",
        role: "Web Developer",
        description:
          "Engineered scalable React.js web applications, admin portals, analytics dashboards, POS solutions, and WordPress/WooCommerce sites.",
        highlights: [
          "Developed scalable web applications, admin portals, and reusable UI components using React.js, JavaScript, HTML5, CSS3, and REST APIs.",
          "Built configuration management tools and CRUD-based workflows, enabling seamless integration between frontend applications and backend services.",
          "Developed real-time analytics dashboards and React-based POS solutions for reporting, inventory tracking, and business operations.",
          "Implemented secure authentication and authorization mechanisms, including Two-Factor Authentication (2FA), access token management, and role-based access control.",
          "Collaborated with cross-functional teams in Agile/Scrum environments and managed deployments using Git, Bitbucket, and Netlify.",
          "Developed and maintained WordPress/WooCommerce websites with custom PHP functionality, payment integrations, accessibility compliance, performance optimization, and website migrations.",
        ],
        technologies: [
          "React.js",
          "JavaScript",
          "HTML5 & CSS3",
          "REST APIs",
          "2FA & RBAC",
          "WordPress",
          "PHP",
          "Netlify",
        ],
        period: "May 2022 - Mar 2025",
        href: "https://zed.digital/",
      },
      {
        company: "ZED Digital",
        role: "Web Developer Intern",
        description:
          "Supported WordPress/WooCommerce development, responsive designs, hosting deployments, and client enhancements.",
        highlights: [
          "Assisted in developing and maintaining WordPress websites, implementing responsive designs, content updates, and plugin customizations.",
          "Supported website deployment, hosting management, SSL installation, DNS configuration, and performance optimization activities.",
          "Collaborated with senior developers on WooCommerce enhancements, website migrations, bug fixes, and client support requests.",
        ],
        technologies: [
          "WordPress",
          "WooCommerce",
          "Responsive UI",
          "SSL & DNS",
          "Performance Optimization",
        ],
        period: "Oct 2021 - Apr 2022",
        href: "https://zed.digital/",
      },
    ] satisfies readonly SawadExperience[],
  },
  education: {
    headingTop: "MY",
    headingMuted: "EDUCATION",
    items: [
      {
        degree: "Bachelor of Engineering in Computer Science",
        school: "Sri Krishna College of Technology, Coimbatore",
        period: "Aug 2018 - May 2022",
        score: "CGPA 7.8",
      },
      {
        degree: "Higher Secondary Education",
        school: "Rajalakshmi Muthuswamy Matriculation Hr Sec School",
        period: "June 2016 - April 2018",
        score: "78.8%",
      },
      {
        degree: "Secondary School Education",
        school: "Akshaya Academy CBSE School, Oddanchatram",
        period: "June 2015 - Mar 2016",
        score: "9.4 CGPA",
      },
    ] satisfies readonly SawadEducation[],
  },
  tools: {
    headingTop: "SKILLS &",
    headingMuted: "TOOLS",
    items: [
      {
        name: "React.js",
        category: "Component Architecture & Hooks",
        icon: "react",
      },
      {
        name: "JavaScript (ES6+)",
        category: "Core Frontend Language",
        icon: "javascript",
      },
      {
        name: "TypeScript",
        category: "Type-Safe Web Apps",
        icon: "typescript",
      },
      {
        name: "HTML5 & CSS3",
        category: "Accessible Responsive UI",
        icon: "htmlcss",
      },
      {
        name: "Redux & Context API",
        category: "Application State",
        icon: "redux",
      },
      {
        name: "REST APIs",
        category: "Backend Integration & CRUD",
        icon: "rest",
      },
      {
        name: "Amazon Chime SDK",
        category: "Real-Time Video Consults",
        icon: "chime",
      },
      {
        name: "Performance & Lighthouse",
        category: "Code Splitting & Memoization",
        icon: "lighthouse",
      },
      {
        name: "Git, GitHub & Bitbucket",
        category: "Version Control & Reviews",
        icon: "git",
      },
      {
        name: "Jira & Postman",
        category: "Agile & API Workflows",
        icon: "jira",
      },
      {
        name: "CI/CD & npm",
        category: "Build & Release Automation",
        icon: "cicd",
      },
      {
        name: "WordPress & PHP",
        category: "WooCommerce & Migrations",
        icon: "wordpress",
      },
    ] satisfies readonly SawadTool[],
  },
  blog: {
    headingTop: "ENGINEERING",
    headingMuted: "HIGHLIGHTS",
    items: [
      {
        slug: "migrating-legacy-javascript-to-react",
        title: "Migrating Legacy JavaScript Modules to React.js",
        excerpt:
          "Led the migration of legacy JavaScript modules to component-based React.js architecture with reusable components, custom hooks, and SOLID/DRY principles—accelerating feature development by 25%.",
        date: "Humworld Services",
        readTime: "25% faster delivery",
        content: [
          "At Humworld Services, I led the migration of legacy JavaScript modules into modular React.js components backed by TypeScript and custom hooks.",
          "By refactoring legacy code along SOLID, DRY, and clean coding practices, we significantly reduced technical debt and improved long-term maintainability across patient workflows, encounter summaries, and SOAP notes.",
          "Consistent component patterns and code reviews streamlined onboarding for junior developers and accelerated feature development by 25%.",
        ],
      },
      {
        slug: "achieving-90-plus-lighthouse-performance",
        title: "Achieving 90+ Lighthouse Performance Scores",
        excerpt:
          "Improved telehealth application performance by 30% using Lighthouse audits, code splitting, lazy loading, memoization, and bundle optimization across key modules.",
        date: "Humworld Services",
        readTime: "+30% performance",
        content: [
          "Healthcare providers and patients depend on fast, responsive interfaces during virtual care workflows.",
          "Using Lighthouse profiling, I systematically eliminated render bottlenecks and reduced initial bundle payloads through route-level code splitting, lazy loading, component memoization, and bundle optimization.",
          "These optimizations improved overall application performance by 30% and achieved 90+ Lighthouse performance scores across key modules.",
        ],
      },
      {
        slug: "real-time-telehealth-and-secure-portals",
        title: "Real-Time Video Consultations & Secure Auth Workflows",
        excerpt:
          "Integrated Amazon Chime SDK for virtual appointments alongside secure authentication systems featuring 2FA, access token management, and role-based access control.",
        date: "Telehealth & Web Portals",
        readTime: "Production scale",
        content: [
          "Across telehealth and enterprise portal projects, reliability and security sit at the center of the user experience.",
          "At Humworld Services, integrating Amazon Chime SDK enabled real-time video consultations and virtual appointments directly within React.js provider and patient workflows.",
          "Previously at ZED Digital, I built real-time analytics dashboards, React-based POS solutions, and admin portals with Two-Factor Authentication (2FA), access token management, and role-based access control.",
        ],
      },
    ] satisfies readonly SawadBlogPost[],
  },
  contact: {
    headingTop: "LET'S WORK",
    headingMuted: "TOGETHER",
  },
  footer: {
    name: "Amanalingeswaran R",
    github: "https://github.com/Amarnath0604/",
    linkedin: "https://linkedin.com/in/amarnath9451/",
    email: "amarnathravi33@gmail.com",
  },
} as const;
