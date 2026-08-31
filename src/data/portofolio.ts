export const NAME = "Ahmad";
export const EMAIL = "ahmadayyuba429@gmail.com";
export const GITHUB = "https://github.com/ahmadayyuba";
export const LINKEDIN = "https://www.linkedin.com/in/ahmad-ayyuba-9w6a1b5390/";

export const GITHUB_DISPLAY = GITHUB.replace(/^https?:\/\//, "");
export const LINKEDIN_DISPLAY = LINKEDIN.replace(/^https?:\/\//, "");

export interface NavItem {
    label: string;
    href: string;
}

export const NAV_ITEMS: NavItem[] = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Journey", href: "#journey" },
];

export const MARQUEE_ITEMS = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Git & GitHub",
    "Figma",
    "Clean Code",
    "Responsive Design",
    "UI Implementation",
];

export interface SkillGroup {
    title: string;
    accent?: boolean;
    skills: { name: string; level: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
    {
        title: "Frontend",
        skills: [
        { name: "HTML", level: "Daily" },
        { name: "CSS", level: "Daily" },
        { name: "JavaScript", level: "Daily" },
        { name: "React", level: "Building" },
        { name: "Tailwind CSS", level: "Comfortable" },
    ],
    },
    {
        title: "Tools",
        skills: [
            { name: "Git", level: "Daily" },
            { name: "GitHub", level: "Daily" },
            { name: "Figma", level: "Design handoff" },
        { name: "VS Code", level: "Home base" },
    ],
    },
    {
        title: "Learning",
        accent: true,
        skills: [
            { name: "Node.js", level: "In progress" },
            { name: "REST APIs", level: "In progress" },
            { name: "Backend Fundamentals", level: "Curious" },
    ],
    },
];

export interface Project {
    num: string;
    title: string;
    desc: string;
    tech: string[];
    year: string;
    img: string;
    size?: "a" | "b" | "c" | "d";
    link: string;
    cta: string;
}
export const PROJECTS: Project[] = [
{
    num: "P.01",
    title: "Movie Web Application",
    desc: "A movie catalog powered by a public REST API — search, categories, and detail pages with clean loading states.",
    tech: ["React", "Tailwind CSS", "JavaScript", "REST API"],
    year: "2026 / API Integration",
    img: "/public/project/Movie.png",
    size: "a",
    link: "https://movieexplorer-app.vercel.app/",
    cta: "View Project",
},
{
    num: "P.02",
    title: "Movie Web Application",
    desc: "A movie catalog powered by a public REST API — search, categories, and detail pages with clean loading states.",
    tech: ["JavaScript", "REST API", "Tailwind", "React"],
    year: "2026 / API Integration",
    img: "/public/project/Movie.png",
    size: "b",
    link: "https://movieexplorer-app.vercel.app/",
    cta: "View Project",
},
{
    num: "P.03",
    title: "Coffee Landing Page",
    desc: "A pixel-perfect landing page translated from a Figma design — typography-first, with subtle scroll reveals.",
    tech: ["HTML", "CSS", "JavaScript"],
    year: "2024 / Figma → Code",
    img: "https://picsum.photos/seed/coffee-shop-landing-page/800/560",
    size: "c",
    link: "#",
    cta: "View Project",
},
{
    num: "P.04",
    title: "Personal Portfolio",
    desc: "The site you're looking at. A minimalist neo-brutalist system — three colors, two typefaces, zero UI libraries.",
    tech: ["React", "TypeScript", "Framer Motion"],
    year: "2026 / Design + Build",
    img: "https://picsum.photos/seed/minimal-portfolio-website/1000/640",
    size: "d",
    link: "#top",
    cta: "You're Here",
},
];

export interface JourneyItem {
    year: string;
    title: string;
    desc: string;
    now?: boolean;
    link?: { label: string; href: string };
}

export const JOURNEY: JourneyItem[] = [
{
    year: "Dec — 2025",
    title: "First lines of code",
    desc: "Discovered HTML & CSS, built my first static pages, and broke a lot of layouts learning why they broke.",
},
{
    year: "Jan — 2026",
    title: "Committed to software development",
    desc: "Went deeper with JavaScript, completed structured courses, picked up Git, and started treating every project as practice for real work.",
},
{
    year: "May 2026 — Now ",
    title: "Building & preparing for professional work",
    desc: "Shipping projects, learning React and backend fundamentals, and getting ready for my first professional opportunity.",
    now: true,
},
{
    year: "Next",
    title: "Chapter not written yet",
    desc: "Maybe it starts with a message from you.",
    now: true,
    link: { label: "Say hello →", href: "#contact" },
},
];

export interface ContactRow {
    label: string;
    value: string;
    href: string;
    external?: boolean;
}

export const CONTACT_ROWS: ContactRow[] = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "GitHub", value: GITHUB_DISPLAY, href: GITHUB, external: true },
  { label: "LinkedIn", value: LINKEDIN_DISPLAY, href: LINKEDIN, external: true },
];