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
    description:
      "Flagship multi-tenant SaaS platform with RBAC, automated billing/receipts, multi-language PDF rendering, and an integrated RAG AI assistant grounded in workspace data.",
    image_path: "/images/aimodel.jpeg",
    deployed_url: "https://shirajahmed.com/projects",
    github_url: "https://github.com/shirajahmed",
    category: ["frontend", "backend", "ai"],
    key_techs: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "RAG / AI", "Razorpay"],
  },
  {
    name: "Tijarah360 — Retail & Restaurant SaaS",
    description:
      "Enterprise multi-sector retail & restaurant SaaS featuring Web POS, Billing, Inventory Management, and Product Catalogue with real-time REST API syncing.",
    image_path: "/images/tijarah.png",
    deployed_url: "https://tijarah360.com/en/",
    github_url: "",
    category: ["frontend"],
    key_techs: ["Next.js", "React", "TypeScript", "Material-UI", "Redux"],
  },
  {
    name: "Full-Stack E-Commerce & Ordering Suite",
    description:
      "End-to-end platforms supporting course management, real-time food ordering, cart/checkout flows, and automated Razorpay & Paytm payment reconciliation.",
    image_path: "/images/realestate-landing.jpeg",
    deployed_url: "https://shirajahmed.com/projects",
    github_url: "https://github.com/shirajahmed",
    category: ["frontend", "backend"],
    key_techs: ["React.js", "PHP", "MySQL", "REST APIs", "Razorpay", "Paytm"],
  },
  {
    name: "Monthly Calendar Event",
    image_path: "/images/todoapp.jpeg",
    deployed_url: "https://monthly-calendar-ten.vercel.app/",
    github_url: "https://github.com/shirajahmed/monthly-calendar/",
    category: ["frontend"],
    description: "Interactive monthly calendar and task management application.",
    key_techs: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    name: "Text Translate",
    image_path: "/images/noimage.png",
    deployed_url: "https://monthly-calendar-ten.vercel.app/",
    github_url: "https://github.com/shirajahmed/monthly-calendar/",
    category: ["extensions"],
    description: "Lightweight browser extension utility for quick text translation.",
    key_techs: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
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
