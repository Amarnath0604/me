import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Docker } from "@/components/ui/svgs/docker";

export interface WorkHistoryItem {
  title: string;
  dates: string;
  location?: string;
  description: string;
  highlights?: readonly string[];
  image?: string;
  links?: readonly {
    title: string;
    icon: React.ReactNode;
    href: string;
  }[];
}

export const DATA = {
  name: "Amar",
  fullName: "Amanalingeswaran R",
  initials: "A",
  url: "https://amarnath-r.netlify.app",
  location: "Chennai, India",
  locationLink: "",
  description:
    "Frontend Developer with 4.5+ years of experience building scalable, responsive web applications using React.js, JavaScript & TypeScript.",
  summary:
    "Frontend Developer with 4.5+ years of experience in developing scalable, responsive web applications using React.js, JavaScript, TypeScript, and modern frontend frameworks. Skilled in building reusable components, optimizing application performance (90+ Lighthouse scores), and ensuring accessibility. Proven ability to collaborate in Agile environments and deliver user-centric solutions across telehealth platforms, real-time analytics dashboards, and React-based POS systems.",
  avatarUrl: "/me.png",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Typescript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Docker", icon: Docker },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "amarnathravi33@gmail.com",
    tel: "+91 6369422143",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Amarnath0604/",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/amarnath9451/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "",
        icon: Icons.x,
        navbar: false,
      },
      Youtube: {
        name: "Youtube",
        url: "",
        icon: Icons.youtube,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:amarnathravi33@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Humworld Services",
      href: "",
      badges: [],
      location: "Chennai, India",
      title: "Web Developer",
      logoUrl: "",
      start: "Mar 2025",
      end: "Present",
      description:
        "Developed and enhanced telehealth applications using React.js, JavaScript, TypeScript, and REST APIs with Amazon Chime SDK video consultations, achieving 90+ Lighthouse performance scores and 30% faster load performance.",
    },
    {
      company: "ZED Digital",
      badges: [],
      href: "",
      location: "",
      title: "Web Developer",
      logoUrl: "",
      start: "May 2022",
      end: "Mar 2025",
      description:
        "Built scalable React.js web applications, admin portals, real-time analytics dashboards, POS solutions, and WordPress/WooCommerce platforms with 2FA, RBAC, and CI/CD deployments.",
    },
    {
      company: "ZED Digital",
      href: "",
      badges: [],
      location: "",
      title: "Web Developer Intern",
      logoUrl: "",
      start: "Oct 2021",
      end: "Apr 2022",
      description:
        "Assisted in developing and maintaining WordPress and WooCommerce websites, responsive designs, hosting management, SSL/DNS configuration, and performance optimization.",
    },
  ],
  education: [
    {
      school: "Sri Krishna College of Technology, Coimbatore",
      degree: "Bachelor of Engineering in Computer Science — CGPA 7.8",
      logoUrl: "",
      start: "Aug 2018",
      end: "May 2022",
    },
    {
      school: "Rajalakshmi Genguswami Matric Hr Sec School",
      degree: "HSC (State Board) — 78.5%",
      logoUrl: "",
      start: "2016",
      end: "2018",
    },
    {
      school: "Akshaya Academy CBSE School",
      degree: "Grade 10 (CBSE) — 9.4 CGPA",
      logoUrl: "",
      start: "",
      end: "2016",
    },
  ],
  projects: [
    {
      title: "Chat Collect",
      href: "https://chatcollect.com",
      dates: "Jan 2024 - Feb 2024",
      active: true,
      description:
        "With the release of the [OpenAI GPT Store](https://openai.com/blog/introducing-the-gpt-store), I decided to build a SaaS which allows users to collect email addresses from their GPT users. This is a great way to build an audience and monetize your GPT API usage.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Stripe",
        "Shadcn UI",
        "Magic UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://chatcollect.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/chat-collect.mp4",
    },
    {
      title: "Magic UI",
      href: "https://magicui.design",
      dates: "June 2023 - Present",
      active: true,
      description:
        "Designed, developed and sold animated UI components for developers.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Stripe",
        "Shadcn UI",
        "Magic UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://magicui.design",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/magicuidesign/magicui",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "https://cdn.magicui.design/bento-grid.mp4",
    },
    {
      title: "llm.report",
      href: "https://llm.report",
      dates: "April 2023 - September 2023",
      active: true,
      description:
        "Developed an open-source logging and analytics platform for OpenAI: Log your ChatGPT API requests, analyze costs, and improve your prompts.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
        "Magic UI",
        "Stripe",
        "Cloudflare Workers",
      ],
      links: [
        {
          type: "Website",
          href: "https://llm.report",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/dillionverma/llm.report",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "https://cdn.llm.report/openai-demo.mp4",
    },
    {
      title: "Automatic Chat",
      href: "https://automatic.chat",
      dates: "April 2023 - March 2024",
      active: true,
      description:
        "Developed an AI Customer Support Chatbot which automatically responds to customer support tickets using the latest GPT models.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
        "Magic UI",
        "Stripe",
        "Cloudflare Workers",
      ],
      links: [
        {
          type: "Website",
          href: "https://automatic.chat",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/automatic-chat.mp4",
    },
  ],
  hackathons: [
    {
      title: "Web Developer @ Humworld Services",
      dates: "Mar 2025 - Present",
      location: "",
      description:
        "Building and scaling telehealth applications using React.js, TypeScript, and Amazon Chime SDK.",
      highlights: [
        "Developed and enhanced telehealth applications using React.js, JavaScript, TypeScript, and REST APIs, delivering secure patient workflows, encounter summaries, SOAP notes, and provider-facing features.",
        "Led the migration of legacy JavaScript modules to React.js, building reusable components and custom hooks using component-based architecture and clean code principles.",
        "Integrated Amazon Chime SDK to enable secure real-time video consultations, virtual appointments, and seamless communication for healthcare providers and patients.",
        "Improved application performance by 30% using Lighthouse, code splitting, lazy loading, memoization, and bundle optimization, achieving 90+ Lighthouse performance scores across key modules.",
        "Refactored legacy code following SOLID, DRY, and clean coding practices, reducing technical debt, improving maintainability, and accelerating feature development by 25%.",
        "Performed code reviews, mentored junior developers, contributed to frontend architecture, and collaborated in Agile/Scrum teams using Git, CI/CD, and best practices.",
      ],
      image: "",
      links: [],
    },
    {
      title: "Web Developer @ ZED Digital",
      dates: "May 2022 - Mar 2025",
      location: "",
      description:
        "Engineered React.js web applications, analytics dashboards, POS solutions, and WordPress/WooCommerce sites.",
      highlights: [
        "Developed scalable web applications, admin portals, and reusable UI components using React.js, JavaScript, HTML5, CSS3, and REST APIs.",
        "Built configuration management tools and CRUD-based workflows, enabling seamless integration between frontend applications and backend services.",
        "Developed real-time analytics dashboards and React-based POS solutions for reporting, inventory tracking, and business operations.",
        "Implemented secure authentication and authorization mechanisms, including Two-Factor Authentication (2FA), access token management, and role-based access control.",
        "Collaborated with cross-functional teams in Agile/Scrum environments and managed deployments using Git, Bitbucket, and Netlify.",
        "Developed and maintained WordPress/WooCommerce websites with custom PHP functionality, payment integrations, accessibility compliance, performance optimization, and website migrations.",
      ],
      image: "",
      links: [],
    },
    {
      title: "Web Developer Intern @ ZED Digital",
      dates: "Oct 2021 - Apr 2022",
      location: "",
      description:
        "Supported WordPress/WooCommerce development, responsive UI updates, deployments, and performance tuning.",
      highlights: [
        "Assisted in developing and maintaining WordPress websites, implementing responsive designs, content updates, and plugin customizations.",
        "Supported website deployment, hosting management, SSL installation, DNS configuration, and performance optimization activities.",
        "Collaborated with senior developers on WooCommerce enhancements, website migrations, bug fixes, and client support requests.",
      ],
      image: "",
      links: [],
    },
  ] as readonly WorkHistoryItem[],
} as const;
