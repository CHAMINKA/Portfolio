import { Project } from "./types";

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    slug: "ecommerce-platform",
    description:
      "A modern e-commerce platform with real-time inventory management and seamless checkout experience.",
    longDescription:
      "Built a full-stack e-commerce solution with advanced features including real-time inventory tracking, secure payment processing, and an intuitive admin dashboard. The platform handles thousands of products and processes hundreds of orders daily.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
    images: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200",
      "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=1200",
    ],
    tags: ["React", "Next.js", "E-Commerce", "TypeScript"],
    category: "Web Application",
    role: "Full Stack Developer",
    timeline: "3 months",
    challenges: [
      "Handling high traffic during sales events",
      "Implementing secure payment processing",
      "Real-time inventory synchronization",
    ],
    solutions: [
      "Implemented caching strategies and CDN",
      "Integrated Stripe with webhook validation",
      "Used Redis for real-time inventory updates",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Stripe",
      "Redis",
      "Tailwind CSS",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    featured: true,
    date: "2024-01-15",
  },
  {
    id: "2",
    title: "Design System",
    slug: "design-system",
    description:
      "A comprehensive design system with reusable components and documentation.",
    longDescription:
      "Created a design system from scratch to ensure consistency across multiple products. Included component library, design tokens, and comprehensive documentation.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
    images: [
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200",
    ],
    tags: ["Design System", "React", "Storybook", "UI/UX"],
    category: "Design",
    role: "Designer & Developer",
    timeline: "2 months",
    challenges: [
      "Creating scalable component architecture",
      "Ensuring accessibility compliance",
      "Maintaining design consistency",
    ],
    solutions: [
      "Built atomic design structure",
      "Implemented ARIA patterns",
      "Created design tokens system",
    ],
    techStack: ["React", "TypeScript", "Storybook", "Figma", "Tailwind CSS"],
    liveUrl: "https://example.com",
    featured: true,
    date: "2024-02-20",
  },
  {
    id: "3",
    title: "Mobile App",
    slug: "mobile-app",
    description:
      "A cross-platform mobile application with offline capabilities and push notifications.",
    longDescription:
      "Developed a mobile app for iOS and Android using React Native. Features include offline mode, push notifications, and seamless synchronization.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
    images: [
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200",
    ],
    tags: ["React Native", "Mobile", "iOS", "Android"],
    category: "Mobile",
    role: "Mobile Developer",
    timeline: "4 months",
    challenges: [
      "Cross-platform compatibility",
      "Offline data synchronization",
      "Performance optimization",
    ],
    solutions: [
      "Used React Native for code sharing",
      "Implemented local database with sync",
      "Optimized bundle size and rendering",
    ],
    techStack: [
      "React Native",
      "TypeScript",
      "Redux",
      "SQLite",
      "Firebase",
    ],
    liveUrl: "https://example.com",
    featured: true,
    date: "2024-03-10",
  },
  {
    id: "4",
    title: "Analytics Dashboard",
    slug: "analytics-dashboard",
    description:
      "Real-time analytics dashboard with interactive charts and data visualization.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    tags: ["React", "Data Visualization", "Dashboard", "TypeScript"],
    category: "Web Application",
    role: "Frontend Developer",
    timeline: "2 months",
    techStack: ["React", "TypeScript", "D3.js", "Chart.js", "Tailwind CSS"],
    featured: false,
    date: "2024-04-05",
  },
  {
    id: "5",
    title: "Portfolio Website",
    slug: "portfolio-website",
    description:
      "A beautiful portfolio website with smooth animations and modern design.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800",
    tags: ["Next.js", "Portfolio", "Design", "Animation"],
    category: "Web Application",
    role: "Full Stack Developer",
    timeline: "1 month",
    techStack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    featured: false,
    date: "2024-05-01",
  },
];

export const categories = [
  "All",
  "Web Application",
  "Mobile",
  "Design",
] as const;

export type Category = (typeof categories)[number];

