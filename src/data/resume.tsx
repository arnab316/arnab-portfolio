import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Arnab Golder",
  initials: "AG",
  url: "https://arnab.pages.dev",
  location: "India",
  locationLink: "https://www.google.com/maps/place/India",
  description: "Full Stack Developer | Backend & Agentic AI Engineering Focus",
  summary: "I build full-stack applications, REST APIs and cloud-hosted services. My experience spans government Labour Department software, serverless infrastructure and AI product development, including automated email workflows. My current engineering focus includes Python, FastAPI, Generative AI, large language model (LLM) integration, Retrieval-Augmented Generation (RAG), and agentic AI systems.",
  avatarUrl: "/me.png",
  skills: ["TypeScript", "JavaScript", "Python", "React", "Next.js", "Node.js", "NestJS", "FastAPI", "Django", "REST APIs", "Microservices", "PostgreSQL", "MySQL", "MongoDB", "Elasticsearch", "AWS", "Docker", "Cloudflare", "CI/CD", "Ansible", "RabbitMQ", "Apache Airflow", "Git", "GitHub", "RAG", "LangChain", "LangGraph"],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "https://medium.com/@arnabgolder7", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "arnablink3@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/arnab316",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/arnab-golder-53934b178/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/Arnabgolder3",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:arnablink3@gmail.com",
        icon: Icons.email,

        navbar: true,
      },
    },
  },

  work: [
    { company: "Genovation Technological Solutions", href: "https://www.genovationsolutions.com/", badges: [], location: "", title: "AI Solution Architect", logoUrl: "/genovation-logo.svg", start: "Jul 2026", end: "Present", description: "Contributed to MIOS, an AI-powered platform, implementing product features and automated email workflows. Delivered technical demonstrations of MIOS and Mentis and supported client-facing technical discussions." },
    { company: "Albatross Software", href: "https://www.albatrossoft.com/", badges: [], location: "", title: "Full Stack Developer", logoUrl: "/albatross-logo.svg", start: "Nov 2025", end: "Jul 2026", description: "Built full-stack software for the government Labour Department using React, TypeScript and NestJS. Developed REST APIs with TypeORM and PostgreSQL and implemented departmental digital workflows." },
    { company: "Vais Engineering", href: "https://www.vais.co.in", badges: [], location: "Onsite", title: "Software Developer", logoUrl: "/vais.png", start: "Nov 2024", end: "Nov 2025", description: "Developed React and Node.js applications, deployed services on AWS, and implemented serverless features using Cloudflare Workers, Pages and D1." },
    { company: "Source Dot Com", href: "https://www.sourceinfosys.com/", badges: [], location: "Onsite", title: "Desktop Support Engineer", logoUrl: "/sourcedotcom.jpeg", start: "Aug 2019", end: "Sep 2020", description: "Provided desktop support, troubleshooting hardware, software and network connectivity issues." },
  ],
  education: [{ school: "Amity University", href: "https://www.amity.edu/", degree: "Bachelor of Computer Applications (BCA)", logoUrl: "/Amity_University_logo.png", start: "Jan 2021", end: "Oct 2024" }],
  projects: [{
    title: "Agentic AI Business Automation Platform",
    href: "",
    dates: "Personal project | In development",
    active: true,
    description: "Developing a multi-tenant AI-powered SaaS platform for business workflow automation. Implemented organizations, memberships, tenant-scoped access and onboarding. Developing modular application services with Next.js, NestJS and FastAPI. Designing agent orchestration, LLM tool calling, retrieval-augmented generation and human-in-the-loop approval workflows.",
    technologies: ["Python", "FastAPI", "Next.js", "NestJS", "TypeScript", "PostgreSQL", "Multi-tenancy", "Agentic AI"],
    links: [],
    image: "",
    video: "",
  }, {
    title: "Airplane Management System",
    href: "https://github.com/arnab316/FlightsAndSerach",
    dates: "Personal project",
    active: true,
    description: "Microservices-based flight management system with flight search, JWT authentication, email reminders, an API gateway and MySQL persistence.",
    technologies: ["Node.js", "MySQL", "Sequelize", "RabbitMQ", "JWT", "REST APIs"],
    links: [{ type: "Source code", href: "https://github.com/arnab316/FlightsAndSerach", icon: <Icons.github className="size-3" /> }],
    image: "",
    video: "",
  }],
  hackathons: [],
} as const;
