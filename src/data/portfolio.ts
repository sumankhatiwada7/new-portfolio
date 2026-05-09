import type { IconType } from "react-icons";
import { FaDocker, FaGithub, FaLinkedinIn, FaNodeJs, FaReact } from "react-icons/fa";
import {
  FiCheckCircle,
  FiCloud,
  FiCode,
  FiDatabase,
  FiLayers,
  FiServer,
} from "react-icons/fi";
import {
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiPostman,
  SiTypescript,
} from "react-icons/si";

export interface NavItem {
  id: string;
  label: string;
}

export interface SkillItem {
  name: string;
  description: string;
  icon: IconType;
  color: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  tag: string;
  stack: string[];
  githubUrl: string;
  liveUrl: string;
  accentClassName: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: IconType;
}

export interface SocialItem {
  label: string;
  href: string;
  icon: IconType;
}

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const skillItems: SkillItem[] = [
  {
    name: "React",
    description: "Interactive UIs with reusable components and fluid user journeys.",
    icon: FaReact,
    color: "#f4d35e",
  },
  {
    name: "TypeScript",
    description: "Safer frontends and backends with clear contracts and better maintainability.",
    icon: SiTypescript,
    color: "#faf0ca",
  },
  {
    name: "Node.js",
    description: "Event-driven backend services and fast API development.",
    icon: FaNodeJs,
    color: "#ee964b",
  },
  {
    name: "Express.js",
    description: "REST APIs and middleware pipelines with lightweight control.",
    icon: SiExpress,
    color: "#faf0ca",
  },
  {
    name: "Docker",
    description: "Consistent environments and deployment-friendly application packaging.",
    icon: FaDocker,
    color: "#f95738",
  },
  {
    name: "Postman",
    description: "API testing, collaboration, and fast iteration loops.",
    icon: SiPostman,
    color: "#ee964b",
  },
  {
    name: "Testing",
    description: "Confidence through validation, edge-case thinking, and reliable releases.",
    icon: FiCheckCircle,
    color: "#f4d35e",
  },
  {
    name: "HTML",
    description: "Semantic markup and accessible structure for resilient experiences.",
    icon: SiHtml5,
    color: "#f95738",
  },
  {
    name: "CSS",
    description: "Responsive layouts, design systems, and polished visual detail.",
    icon: SiCss,
    color: "#faf0ca",
  },
  {
    name: "JavaScript",
    description: "Dynamic applications powered by modern ES features and clean logic.",
    icon: SiJavascript,
    color: "#f4d35e",
  },
  {
    name: "Laravel",
    description: "Structured PHP development for APIs, business logic, and robust backends.",
    icon: SiLaravel,
    color: "#f95738",
  },
];

export const projectItems: ProjectItem[] = [
  {
  name: "Suggestion Hub",
  description:
    "An interactive feedback and survey platform where users can create customizable forms, polls, and questionnaires with QR code sharing for quick access and real-time response collection.",
  tag: "Survey & Poll Platform",
  stack: ["React", "Typescript","Node.js", "Express", "MongoDB", "QR Code", "Fly.io"],
  githubUrl: "https://github.com/kkchaulagain/suggestion",
  liveUrl: "https://suggestion-web.fly.dev/",
  accentClassName: "from-gold/80 via-sandy/40 to-transparent",
},
{
  name: "Tender Portal",
  description:
    "A digital tender management platform where government organizations can publish tenders and businesses can securely place bids, featuring Stripe payment integration, email notifications, and role-based access control for streamlined procurement workflows.",
  tag: "Tender Management System",
  stack: ["React", "Typescript","Node.js", "Express", "MongoDB", "Stripe", "Docker"],
  githubUrl: "https://github.com/sumankhatiwada7/tender-portal",
  liveUrl: "",
  accentClassName: "from-sandy/80 via-tomato/40 to-transparent",
},
 {
  name: "Trek Booking System",
  description:
    "A trekking management platform built with Laravel where users can explore trekking packages, register for treks, complete payments through eSewa integration, and access features based on role-based authentication and authorization.",
  tag: "Travel & Trekking Platform",
  stack: ["Laravel", "PHP", "MySQL", "eSewa", "Bootstrap"],
  githubUrl: "https://github.com/sumankhatiwada7/trek",
  liveUrl: "",
  accentClassName: "from-tomato/80 via-gold/40 to-transparent",
},
  {
  name: "Contact Management System",
  description:
    "A console-based contact management application developed in C for first semester project defense, allowing users to add, search, update, and delete contact records efficiently using file handling concepts.",
  tag: "Console Application",
  stack: ["C", "File Handling", "Data Structures"],
  githubUrl: "https://github.com/sumankhatiwada7/project",
  liveUrl: "",
  accentClassName: "from-cornsilk/80 via-gold/35 to-transparent",
},
];

export const serviceItems: ServiceItem[] = [
  {
    title: "Full Stack Development",
    description: "End-to-end product development, from responsive UI to business logic and data flow.",
    icon: FiLayers,
  },
  {
    title: "API Development",
    description: "Clean, scalable APIs that connect products, services, and third-party platforms reliably.",
    icon: FiCode,
  },
  {
    title: "Backend Systems",
    description: "Structured server-side architecture focused on stability, maintainability, and speed.",
    icon: FiDatabase,
  },
  {
    title: "Deployment with Docker",
    description: "Containerized workflows that keep environments consistent and releases streamlined.",
    icon: FiCloud,
  },
];

export const socialItems: SocialItem[] = [
  {
    label: "GitHub",
    href: "https://github.com/sumankhatiwada7",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/suman-khatiwada-b108a1364/",
    icon: FaLinkedinIn,
  },
];

export const contactDetails = [
  {
    label: "Email",
    value: "hello@suman.dev",
    icon: FiServer,
  },
  {
    label: "Workflow",
    value: "Remote-friendly collaboration",
    icon: FiLayers,
  },
];
