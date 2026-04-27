import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  optimusLogo,
  flLogo,
} from "../assets";

export const navLinks = [
  { id: "home", title: "// HOME", type: "route", path: "/home" },
  { id: "itSupport", title: "// IT", type: "route", path: "/it/itSupport" },
 { id: "projectss", title: "// PROJECTS", type: "route", path: "/pages/projectss" },
  
  { id: "cv", title: "// CV", type: "route", path: "/pages/cv" },
  { id: "terminal", title: "// TERMINAL", type: "action" },
  { id: "contact", title: "// CONTACT", type: "route", path: "/pages/contact" },
  
];
const services = [
  {
    title: "Full-Stack Development",
    icon: web,
  },
  {
    title: "Frontend Systems (React / Next.js)",
    icon: mobile,
  },
  {
    title: "Networking & IT Support",
    icon: backend,
  },
  {
    title: "Microsoft 365 Environment & Office Tools",
    icon: creator,
  },
];
const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];
const experiences = [
  {
    title: "Full-Stack Developer",
    company_name: "Optimus / MOCVI Café / Table Tennis Brand",
    icon: flLogo,
    iconBg: "#383E56",
    date: "2024 - Present",
    points: [
      "Built modern websites with React / Next.js for real brands and businesses.",
      "Focused on UI/UX, animations, and strong visual identity.",
      "Worked directly with clients to deliver functional and polished products.",
    ],
  },
  {
    title: "Call Center Operator",
    company_name: "Customer Support",
    icon: optimusLogo,
    iconBg: "#E6DEDD",
    date: "2025(sep) - 2025(dec)",
    points: [
      "Handled customer communication and problem resolution under pressure.",
      "Developed strong communication and fast decision-making skills.",
      "Maintained efficiency and clarity in high-load environments.",
    ],
  },
  {
    title: "IT Support Administrator",
    company_name: "Cyber-Club Arena",
    icon: shopify,
    iconBg: "#383E56",
    date: "2023(jan) - 2023(july)",
    points: [
      "Maintained systems, networks, and hardware in a live environment.",
      "Solved technical issues quickly across multiple machines and users.",
      "Worked with system setup, troubleshooting, and performance optimization.",
    ],
  },
  {
    title: "Hotel Administrator",
    company_name: "Tbilisi Inn / Just Inn / Banovani",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "2021 - 2023",
    points: [
      "Managed daily hotel operations and guest services.",
      "Used Excel, Word, Outlook, and Gmail for reporting and communication.",
      "Handled reservation systems and booking platforms.",
      "Solved operational issues in a fast-paced environment.",
    ],
  },
];
const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
    {
    name: "OPTIMUS",
    description:
      "A modern dental studio website built with a strong focus on 3D interaction, smooth transitions, and a premium user experience. I designed and developed the full platform — crafting a clean visual identity, animated 3D elements, and an elevated digital presence for the clinic.",
    tags: [
      { name: "next", color: "red-text-gradient" },
      { name: "threejs", color: "red-text-gradient" },
      { name: "tailwind", color: "red-text-gradient" },
    ],
    image: jobit,
    source_code_link: "https://optimus-dental-frontend-website.vercel.app/",
  },
  {
    name: "MOCVI",
    description:
      "A wellness-driven brand created from my own café concept, MOCVI represents health-focused living and mindful design. I developed the official website to establish the brand’s digital identity — blending minimal aesthetics, smooth UX, and a clean visual presence.",
    tags: [
      { name: "nextjs", color: "red-text-gradient" },
      { name: "threejs", color: "red-text-gradient" },
      { name: "tailwind", color: "red-text-gradient" },
    ],
    image: carrent,
    source_code_link: "https://mocvi.co",
  },
  {
    name: "NERFSPIN",
    description:
      "NERFSPIN is a table-tennis club I founded, where I train both children and adults. I built the website to represent the club’s energy, provide class info, and create an engaging digital home for students and members.",
    tags: [
      { name: "nextjs", color: "red-text-gradient" },
      { name: "supabase", color: "red-text-gradient" },
      { name: "css", color: "red-text-gradient" },
    ],
    image: tripguide,
    source_code_link: "https://www.nerfspin.com/",
  },
];


export { services, technologies, experiences, testimonials, projects };
