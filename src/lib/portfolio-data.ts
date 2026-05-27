import {
  Blocks,
  BriefcaseBusiness,
  Code2,
  Dribbble,
  Figma,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Rocket,
  Sparkles,
} from "lucide-react";

export const roles = [
  "Full Stack Developer",
  "UI/UX Designer",
  "Creative Technologist",
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "8+", label: "Years crafting products" },
  { value: "32", label: "Launches across web, mobile, and spatial" },
  { value: "4", label: "Disciplines blended into one practice" },
];

export const skills = [
  { label: "Design Systems", level: 96 },
  { label: "React + Next.js", level: 94 },
  { label: "Creative Frontend", level: 97 },
  { label: "3D Interfaces", level: 90 },
  { label: "Node + APIs", level: 92 },
  { label: "Motion Direction", level: 95 },
];

export const techOrbit = [
  "Next.js",
  "TypeScript",
  "Three.js",
  "GSAP",
  "Framer Motion",
  "Tailwind",
  "Node",
  "Figma",
];

export const aboutCards = [
  {
    title: "Systems That Feel Alive",
    text: "I design interfaces where architecture and emotion move together, blending polished code, tactile interaction, and narrative pacing.",
    icon: Blocks,
  },
  {
    title: "Design-Led Engineering",
    text: "From product concept to launch-ready implementation, I prototype fast, obsess over detail, and shape developer-friendly foundations.",
    icon: Figma,
  },
  {
    title: "Motion As UX",
    text: "I use spatial depth, cinematic transitions, and micro-behavior to make digital experiences feel memorable and intuitive.",
    icon: Sparkles,
  },
];

export const projects = [
  {
    title: "Nova Commerce OS",
    category: "Immersive storefront platform",
    year: "2026",
    stack: ["Next.js", "R3F", "Stripe", "Prisma"],
    accent: "from-sky-500/40 via-cyan-400/12 to-transparent",
    description:
      "A premium retail operating system with cinematic landing flows, modular CMS tooling, and storefront storytelling tuned for conversion.",
    highlights: [
      "3D guided shopping journey with motion-led onboarding",
      "Realtime inventory and personalization services",
      "Performance budget held under 2.1s LCP on mobile",
    ],
  },
  {
    title: "Aether Health",
    category: "Patient experience redesign",
    year: "2025",
    stack: ["Next.js", "GSAP", "WebGL", "Supabase"],
    accent: "from-violet-500/40 via-fuchsia-400/12 to-transparent",
    description:
      "A trust-first digital health experience pairing accessible flows with ambient interaction, calming visuals, and data-rich service touchpoints.",
    highlights: [
      "Accessible design system scaled across 18 service lines",
      "Animated education modules lifted session depth by 41%",
      "HIPAA-conscious booking and messaging architecture",
    ],
  },
  {
    title: "Vector Atelier",
    category: "Brand and portfolio engine",
    year: "2024",
    stack: ["Three.js", "Framer Motion", "Node", "Sanity"],
    accent: "from-teal-400/40 via-blue-400/12 to-transparent",
    description:
      "An editorial-grade studio platform with immersive case studies, interactive art direction, and a motion toolkit for showcasing process.",
    highlights: [
      "Story-led case study builder for creative teams",
      "Shader-driven transitions and cursor-reactive media",
      "Reusable animation architecture across marketing surfaces",
    ],
  },
];

export const journey = [
  {
    year: "2026",
    title: "Creative Technologist · Independent Practice",
    text: "Leading immersive web experiences for founders and design-forward brands, with a focus on performant 3D storytelling and premium UX.",
  },
  {
    year: "2024",
    title: "Senior Product Designer / Frontend Engineer",
    text: "Bridged design and engineering on growth-stage teams, shipping design systems, web apps, and motion-heavy marketing launches.",
  },
  {
    year: "2021",
    title: "Full Stack Developer",
    text: "Built the backend foundations, dashboards, APIs, and frontend systems that eventually evolved into more expressive product experiences.",
  },
];

export const resumeBullets = [
  "Design-led full stack delivery across product, brand, and experimental web.",
  "Specializes in React, Next.js, Node, Three.js, motion systems, and interface storytelling.",
  "Comfortable owning concept, prototyping, implementation, and launch optimization.",
];

export const socials = [
  { label: "GitHub", href: "https://github.com/your-handle", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/your-handle", icon: Linkedin },
  { label: "Dribbble", href: "https://dribbble.com/your-handle", icon: Dribbble },
  { label: "Behance", href: "https://www.behance.net/your-handle", icon: Globe2 },
];

export const servicePills = [
  { label: "Creative Direction", icon: Layers3 },
  { label: "Frontend Systems", icon: Code2 },
  { label: "Product Design", icon: BriefcaseBusiness },
  { label: "Interactive Prototypes", icon: Rocket },
];
