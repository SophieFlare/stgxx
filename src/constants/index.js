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
  { id: "home", title: "<HOME/>", type: "route", path: "/" },
  { id: "itSupport", title: "IT", type: "route", path: "/it/itSupport" },
  
  { id: "cv", title: "CV", type: "route", path: "/pages/cv" },
  { id: "terminal", title: "TERMINAL", type: "action" },
  { id: "contact", title: "CONTACT", type: "route", path: "/pages/contact" },
  
];

const services = [
  {
    title: "Frontend Developer",
    icon: web,
  },
  {
    title: "React/Next.js Developer",
    icon: mobile,
  },
  {
    title: "3D / Three.js Developer",
    icon: backend,
  },
  {
    title: "Graphic Designer",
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
    title: "Freelance Developer",
    company_name: "Self-employed",
    icon: flLogo, // keep same
    iconBg: "#383E56", // keep same
    date: "2021 - Present",
    points: [
      "Worked on various client projects as a freelance developer using Next.js and React.",
      "Implemented interactive web apps with modern UI/UX and responsive designs.",
      "Collaborated directly with clients to deliver projects efficiently.",
      "Managed project timelines and ensured high-quality, maintainable code.",
    ],
  },
  {
    title: "Frontend Developer",
    company_name: "Optimus Dental Clinic",
    icon: optimusLogo, // keep same
    iconBg: "#E6DEDD", // keep same
    date: "2022 - 2023",
    points: [
      "Developed frontend components using Next.js and integrated with backend APIs.",
      "Improved user experience for clinic management systems and patient portals.",
      "Worked closely with designers to maintain consistent visual standards.",
      "Optimized web performance for faster loading and accessibility.",
    ],
  },
  {
    title: "Graphic Designer",
    company_name: "Personal Projects (Krita)",
    icon: shopify, // keep same
    iconBg: "#383E56", // keep same
    date: "2021 - Present",
    points: [
      "Created visually appealing posters and graphics using Krita.",
      "Designed UI assets that complement frontend projects and web apps.",
      "Explored creative workflows to integrate design with development.",
      "Maintained a personal portfolio to showcase design and frontend work.",
    ],
  },
  {
    title: "Personal Projects",
    company_name: "Fun / Life Projects",
    icon: meta, // keep same
    iconBg: "#E6DEDD", // keep same
    date: "Ongoing",
    points: [
      "Experimenting with React, Three.js, and other web technologies.",
      "Building side projects to learn new tools and improve skills.",
      "Exploring creative coding, animations, and interactive experiences.",
      "Developing projects purely for passion and learning purposes.",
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
