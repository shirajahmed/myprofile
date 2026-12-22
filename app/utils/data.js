import { RiComputerLine } from "react-icons/ri";
import { FaServer, FaShopify, FaRobot, FaRocket } from "react-icons/fa";
import { AiOutlineApi } from "react-icons/ai";
import { BsCircleFill } from "react-icons/bs";

export const services = [
  {
    Icon: RiComputerLine,
    title: "Custom Web & SaaS Development",
    about:
      "Architecting scalable Next.js, React, and TypeScript web apps, multi-tenant SaaS platforms, RBAC dashboards, and high-converting landing pages.",
  },
  {
    Icon: FaShopify,
    title: "Shopify & E-Commerce Engineering",
    about:
      "Custom Shopify Online Store 2.0 themes (Liquid & JSON templates), Storefront APIs, app integrations, checkout customization, and Core Web Vitals tuning.",
  },
  {
    Icon: FaRobot,
    title: "AI Agents, RAG & MCP Workflows",
    about:
      "Building Retrieval-Augmented Generation (RAG) assistants, Model Context Protocol (MCP) tool integrations, LLM APIs, and AI-augmented automation.",
  },
  {
    Icon: AiOutlineApi,
    title: "API Integration & Payment Systems",
    about:
      "Seamless RESTful API & webhook integrations, real-time inventory/POS syncing, and secure Razorpay, Paytm, and PhonePe payment gateway flows.",
  },
  {
    Icon: FaServer,
    title: "Full-Stack Backend & Databases",
    about:
      "Reliable server-side architecture with Node.js, PHP, PostgreSQL, MySQL, and MongoDB designed for security, speed, and multi-tenant scale.",
  },
  {
    Icon: FaRocket,
    title: "Technical SEO, Speed & AI Search",
    about:
      "Core Web Vitals optimization, SSR/SSG architecture, structured JSON-LD schema, and llms.txt readiness for Google and AI search engines.",
  },
];

export const languages = [
  {
    Icon: BsCircleFill,
    name: "Next.js (App Router / SSR) & React.js",
    level: "90",
  },
  {
    Icon: BsCircleFill,
    name: "TypeScript & JavaScript (ES6+)",
    level: "85",
  },
  {
    Icon: BsCircleFill,
    name: "Shopify Liquid, Online Store 2.0 & APIs",
    level: "85",
  },
  {
    Icon: BsCircleFill,
    name: "AI Workflows (RAG, MCP, LLM APIs)",
    level: "85",
  },
  {
    Icon: BsCircleFill,
    name: "Tailwind CSS & Material-UI (MUI)",
    level: "90",
  },
  {
    Icon: BsCircleFill,
    name: "Node.js, PHP & RESTful APIs / Webhooks",
    level: "80",
  },
  {
    Icon: BsCircleFill,
    name: "PostgreSQL, MySQL & MongoDB",
    level: "75",
  },
  {
    Icon: BsCircleFill,
    name: "WordPress & Custom Plugins",
    level: "75",
  },
];

export const tools = [
  {
    Icon: BsCircleFill,
    name: "Gemini CLI & AI Coding Agents",
    level: "90",
  },
  {
    Icon: BsCircleFill,
    name: "Git, GitHub & CI/CD",
    level: "85",
  },
  {
    Icon: BsCircleFill,
    name: "Figma & UI Systems",
    level: "85",
  },
  {
    Icon: BsCircleFill,
    name: "Postman, Jest & QA Testing",
    level: "80",
  },
  {
    Icon: BsCircleFill,
    name: "Razorpay / Paytm / PhonePe Gateways",
    level: "85",
  },
];

export const projects = [
  {
    name: "Flurid — Multi-Tenant SaaS & AI Platform",
    company: "Personal Flagship Project",
    scope: "Personal",
    visibility: "Private",
    description:
      "Full-stack multi-tenant SaaS platform with RBAC, automated billing/receipts, attendance/operations tracking, multi-language PDF rendering, and an integrated RAG AI assistant.",
    highlights: [
      "Architected multi-tenant RBAC, billing, and multi-language PDF generation",
      "Built a RAG AI assistant grounded in workspace data and institutional policies",
      "Integrated Razorpay & PhonePe payment flows with automated receipting",
    ],
    image_path: "/images/aimodel.jpeg",
    deployed_url: "",
    github_url: "",
    category: ["frontend", "backend", "ai"],
    key_techs: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "RAG / AI",
      "Razorpay",
    ],
  },
  {
    name: "Enterprise Shopify Storefronts & Custom Themes",
    company: "Amura Marketing Technologies",
    scope: "Office",
    visibility: "Private",
    description:
      "Custom Shopify Online Store 2.0 theme architectures, dynamic Liquid & JSON templates, third-party app integrations, and mobile checkout conversion optimization.",
    highlights: [
      "Engineered custom Shopify Liquid sections, JSON templates, and Storefront APIs",
      "Optimized Core Web Vitals, LCP, and mobile checkout conversion flows",
      "Integrated third-party marketing, analytics, and payment apps",
    ],
    image_path: "/images/coverpic.png",
    deployed_url: "",
    github_url: "",
    category: ["frontend", "shopify"],
    key_techs: [
      "Shopify Liquid",
      "Online Store 2.0",
      "JSON Templates",
      "Storefront API",
      "Core Web Vitals",
    ],
  },
  {
    name: "Tijarah360 — Retail & Restaurant Web POS SaaS",
    company: "Tiso Studio Pvt. Ltd.",
    scope: "Office",
    visibility: "Public",
    description:
      "Enterprise multi-sector retail & restaurant SaaS featuring Web POS, Billing, Inventory Management, and Product Catalogue with real-time REST API syncing.",
    highlights: [
      "Engineered Billing, Inventory, Product Catalogue, and Web POS modules",
      "Implemented predictable state management with Redux, Context API, and custom Hooks",
      "Spearheaded front-end performance tuning and technical SEO optimizations",
    ],
    image_path: "/images/tijarah.png",
    deployed_url: "https://tijarah360.com/en/",
    github_url: "",
    category: ["frontend"],
    key_techs: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Material-UI",
      "Redux",
      "REST APIs",
    ],
  },
  {
    name: "Enterprise Campaign & Marketing Web Apps",
    company: "Amura Marketing Technologies",
    scope: "Office",
    visibility: "Private",
    description:
      "Scalable, high-converting enterprise marketing web applications and CMS platforms built with React, Next.js, WordPress, and AI-augmented engineering workflows.",
    highlights: [
      "Delivered modular React.js, Next.js, and WordPress sites for enterprise clients",
      "Adopted Gemini CLI & AI coding agents to accelerate UI scaffolding and testing",
      "Collaborated with SEO and growth teams for high-converting landing pages",
    ],
    image_path: "/images/mc.png",
    deployed_url: "",
    github_url: "",
    category: ["frontend"],
    key_techs: [
      "React.js",
      "Next.js",
      "WordPress",
      "Gemini CLI",
      "Technical SEO",
    ],
  },
  {
    name: "Full-Stack E-Commerce, Learning & Ordering Suite",
    company: "Digi Carotene Pvt. Ltd.",
    scope: "Office",
    visibility: "Private",
    description:
      "End-to-end platforms supporting course management, real-time food ordering, cart/checkout flows, and automated Razorpay & Paytm payment reconciliation.",
    highlights: [
      "Built interactive React.js frontends backed by scalable PHP & MySQL APIs",
      "Integrated Razorpay & Paytm payment gateways with webhook verification",
      "Developed custom CMS themes and plugins optimized for speed and SEO",
    ],
    image_path: "/images/realestate-landing.jpeg",
    deployed_url: "",
    github_url: "",
    category: ["frontend", "backend"],
    key_techs: [
      "React.js",
      "PHP",
      "MySQL",
      "REST APIs",
      "Razorpay",
      "Paytm",
    ],
  },
  {
    name: "Developer Tools & AI Portfolio Platform",
    company: "Personal Project",
    scope: "Personal",
    visibility: "Public",
    description:
      "Next.js 16 portfolio featuring 17+ free browser-based developer tools, an AI voice chatbot, anonymous real-time chat, and llms.txt AI search optimization.",
    highlights: [
      "Built 17+ client-side utilities (QR, Password, Code Formatters, Diff, Calculator)",
      "Integrated Gemini AI voice assistant and WebSocket anonymous chat",
      "Optimized for Core Web Vitals, JSON-LD SEO, and AI search (llms.txt)",
    ],
    image_path: "/tools/qrgenerator.png",
    deployed_url: "/tools",
    github_url: "https://github.com/shirajahmed",
    category: ["frontend", "backend", "ai"],
    key_techs: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS",
      "Gemini AI",
      "WebSockets",
    ],
  },
  {
    name: "Monthly Calendar Event",
    company: "Personal Project",
    scope: "Personal",
    visibility: "Public",
    description:
      "Interactive monthly calendar and task scheduling web application with smooth motion transitions and clean responsive design.",
    highlights: [
      "Built fast interactive calendar grid with task creation and filtering",
      "Styled with Tailwind CSS and smooth Framer Motion animations",
    ],
    image_path: "/images/todoapp.jpeg",
    deployed_url: "https://monthly-calendar-ten.vercel.app/",
    github_url: "https://github.com/shirajahmed/monthly-calendar/",
    category: ["frontend"],
    key_techs: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    name: "Text Translate Extension",
    company: "Personal Project",
    scope: "Personal",
    visibility: "Public",
    description:
      "Lightweight browser extension utility for quick inline text translation and productivity.",
    highlights: [
      "Designed compact popup UI for instant text translation workflows",
      "Built with React, Vite, and Tailwind CSS",
    ],
    image_path: "/images/noimage.png",
    deployed_url: "",
    github_url: "https://github.com/shirajahmed",
    category: ["extensions"],
    key_techs: ["React", "Vite", "Tailwind CSS", "Browser Extension"],
  },
];

export const toolsItem = [
  {
    name: "Password Generator",
    description: "Generate strong randomized passwords",
    image_path: "/tools/passwordgenerator.png",
    deployed_url: "/tools/password-generator",
    category: ["utility"],
  },
  {
    name: "Color Generator",
    description: "Create & explore color palettes",
    image_path: "/tools/colorgenerator.png",
    deployed_url: "/tools/color-generator",
    category: ["utility"],
  },
  {
    name: "QR Generator",
    description: "Generate scannable QR codes",
    image_path: "/tools/qrgenerator.png",
    deployed_url: "/tools/qr-generator",
    category: ["utility"],
  },
  {
    name: "Get Your Info",
    description: "Inspect browser & network details",
    image_path: "/tools/qrgenerator.png",
    deployed_url: "/tools/get-your-info",
    category: ["utility"],
  },
];
