import {
  Bot,
  Clapperboard,
  Code2,
  Layers3,
  PenTool,
  Search,
  Send,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type ServiceVisual = "web" | "app" | "ai" | "design" | "video" | "growth";

export interface ServiceCardData {
  title: string;
  description: string;
  icon: LucideIcon;
  visual: ServiceVisual;
  index: string;
  details: string[];
}

export interface ProjectData {
  name: string;
  category: string;
  visual: ServiceVisual;
  summary: string;
}

export interface ProcessStepData {
  number: string;
  name: string;
  description: string;
  icon: LucideIcon;
}

export interface TeamRoleData {
  name: string;
  icon: LucideIcon;
}

export const brand = {
  name: "OSSUMX DIGITAL",
  tagline: "Think Big. Build Smart. Grow Together.",
  descriptor: "Creative Technology Studio",
  summary:
    "A digital technology and creative solutions agency bringing development, intelligent systems, design and digital growth together.",
} as const;

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Our Team", href: "#team" },
  { label: "Contact", href: "#contact" },
] as const;

export const heroWords = ["Ideas", "Products", "Experiences", "Futures"] as const;

export const capabilityItems = [
  "Web Development",
  "App Development",
  "AI & Automation",
  "UI/UX Design",
  "Digital Marketing",
  "Creative Production",
] as const;

export const serviceCards: ServiceCardData[] = [
  {
    title: "Web Development",
    description: "Modern, responsive and scalable websites and web applications.",
    icon: Code2,
    visual: "web",
    index: "01",
    details: [
      "Business websites & corporate platforms",
      "Web applications & management systems",
      "Performance, accessibility & SEO foundations",
    ],
  },
  {
    title: "App Development",
    description: "Functional mobile and application experiences built around business needs.",
    icon: Smartphone,
    visual: "app",
    index: "02",
    details: [
      "Cross-platform mobile experiences",
      "Workflow & internal business tools",
      "API integration & clean architecture",
    ],
  },
  {
    title: "AI & Automation",
    description: "Intelligent systems, AI integrations, chatbots and workflow automation.",
    icon: Bot,
    visual: "ai",
    index: "03",
    details: [
      "AI-assisted products & integrations",
      "Document and compliance intelligence",
      "Process automation & smart assistants",
    ],
  },
  {
    title: "UI/UX & Graphic Design",
    description: "Thoughtful user experiences and compelling visual identities.",
    icon: PenTool,
    visual: "design",
    index: "04",
    details: [
      "Product interface & experience design",
      "Visual identity & design systems",
      "Prototypes, wireframes & brand collateral",
    ],
  },
  {
    title: "Video Editing & Production",
    description: "Engaging visual storytelling and professional content production.",
    icon: Clapperboard,
    visual: "video",
    index: "05",
    details: [
      "Brand & product films",
      "Short-form social content",
      "Motion graphics & visual storytelling",
    ],
  },
  {
    title: "Digital Marketing & SEO",
    description: "Digital visibility, search optimization and growth-focused campaigns.",
    icon: Search,
    visual: "growth",
    index: "06",
    details: [
      "Search optimization & technical SEO",
      "Content & campaign strategy",
      "Analytics, reporting & conversion improvement",
    ],
  },
];

export const projects: ProjectData[] = [
  {
    name: "Villagers Farm",
    category: "Business Website & Management System",
    visual: "web",
    summary: "Business website and management system.",
  },
  {
    name: "G.A. Palve & Company",
    category: "Corporate Website",
    visual: "growth",
    summary: "Corporate website.",
  },
  {
    name: "PackIntel",
    category: "AI Compliance Scanner",
    visual: "ai",
    summary: "AI compliance scanner.",
  },
  {
    name: "MoTA Scholarship Portal",
    category: "Scholarship Management Platform",
    visual: "app",
    summary: "Scholarship management platform.",
  },
  {
    name: "Waste-2-Wonder",
    category: "Innovation Project",
    visual: "design",
    summary: "Innovation project.",
  },
  {
    name: "Mobile Phone Price Prediction",
    category: "Machine Learning Project",
    visual: "video",
    summary: "Machine learning project.",
  },
];

export const processSteps: ProcessStepData[] = [
  {
    number: "01",
    name: "Discover",
    description: "Understand the idea, goals and requirements.",
    icon: Search,
  },
  {
    number: "02",
    name: "Design",
    description: "Shape the experience, structure and visual direction.",
    icon: PenTool,
  },
  {
    number: "03",
    name: "Build",
    description: "Develop the solution using appropriate technologies.",
    icon: Code2,
  },
  {
    number: "04",
    name: "Deliver",
    description: "Refine, test and prepare the final experience.",
    icon: Send,
  },
];

export const teamRoles: TeamRoleData[] = [
  { name: "Business & Project Management", icon: Layers3 },
  { name: "Web Development", icon: Code2 },
  { name: "App Development", icon: Smartphone },
  { name: "UI/UX & Graphic Design", icon: PenTool },
  { name: "Video Editing & Content Creation", icon: Clapperboard },
  { name: "Digital Marketing", icon: Search },
];
