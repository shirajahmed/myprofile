"use client";
import { motion } from "framer-motion";
import { fadeInUp, stagger } from "../utils/animation";
import ServiceCard from "../components/ServiceCard";
import Bar from "../components/Bar";
import { services, languages, tools } from "../utils/data";
import ContentCard from "../components/ContentCard";
import Link from "next/link";

export default function AboutPage() {
  const getExperienceItemClasses = (itemType) => {
    return `p-5 rounded-xl border ${
      itemType === "current"
        ? "bg-[#7c3aed]/10 border-[#7c3aed]/30"
        : "bg-gray-100/50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700"
    }`;
  };

  const getSpanClasses = (itemType) => {
    return `text-xs sm:text-sm px-3 py-1 rounded-full whitespace-nowrap ${
      itemType === "current"
        ? "bg-[#7c3aed] text-white"
        : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
    }`;
  };

  const experiences = [
    {
      title: "Web Developer — Amura Marketing Technologies",
      location: "Pune, India",
      period: "May 2025 - Present",
      summary:
        "Architecting scalable React.js/Next.js web apps, custom Shopify Liquid & Online Store 2.0 themes, third-party app integrations, Core Web Vitals optimization, and AI-augmented workflows (Gemini CLI & AI coding agents).",
      type: "current",
    },
    {
      title: "Jr. Software Developer (Product Engineering) — Tiso Studio Pvt. Ltd.",
      location: "Hyderabad, India",
      period: "Jul 2023 - Sep 2024",
      summary:
        "Engineered Billing, Inventory, Product Catalogue, and Web POS modules for Tijarah360 using Next.js, React, TypeScript, Material-UI, Redux, and real-time REST API integrations.",
      type: "previous",
    },
    {
      title: "Full Stack Developer — Digi Carotene Pvt. Ltd.",
      location: "Hyderabad, India",
      period: "Jan 2022 - Jun 2023",
      summary:
        "Built and deployed full-stack e-commerce platforms, SaaS portals, PHP/MySQL REST APIs, and Razorpay/Paytm payment gateway integrations with webhook verification.",
      type: "previous",
    },
    {
      title: "BCA (Information Technology) — AIMS Institutes, Bangalore University",
      location: "Bangalore, India",
      period: "2018 - 2021",
      summary:
        "1st Place Winner at Bangalore University Hackathon & Lead Organizer for an inter-college hackathon across 5 institutions.",
      type: "education",
    },
  ];

  return (
    <ContentCard>
      {/* Introduction */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/30 text-[#7c3aed] text-sm font-medium mb-3">
          <span>Available for Freelance, Consulting & Remote Roles</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
          About <span className="text-[#7c3aed]">Shiraj Ahmed Laskar</span>
        </h1>
        <div className="bg-gray-100 dark:bg-[#131318] border border-gray-200 dark:border-[#7c3aed]/20 rounded-xl p-6">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
            <span className="text-[#7c3aed] font-semibold">
              Senior Frontend & Full-Stack Web Developer | Shopify & AI Workflow Specialist
            </span>{" "}
            with <strong>4 years of experience</strong> architecting high-performance web
            applications, scalable multi-tenant SaaS platforms, and custom Shopify storefronts.
            Specialized in <strong>React.js, Next.js, TypeScript, Shopify Liquid/App Integrations</strong>,
            and <strong>AI-augmented engineering</strong>—building <strong>RAG</strong> assistants,{" "}
            <strong>MCP</strong> tool workflows, LLM API integrations, and fast RESTful backends.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#7c3aed] font-medium">
            <span>🚀 4+ Years Experience</span>
            <span>•</span>
            <span>🛍️ Shopify & E-Commerce</span>
            <span>•</span>
            <span>🤖 RAG, MCP & AI Agents</span>
            <span>•</span>
            <span>🌍 Open to Remote (India / Global)</span>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
          <span>⚡</span>
          Services & Solutions
        </h2>

        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-gray-100/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl p-2 hover:border-[#7c3aed]/40 transition-all duration-300"
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Experience Section */}
      <div className="mb-10">
        <motion.div variants={fadeInUp} initial="initial" animate="animate">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
            <span>💼</span>
            Experience & Education
          </h2>

          <div className="space-y-4">
            {experiences.map((item, index) => (
              <div key={index} className={getExperienceItemClasses(item.type)}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-base sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {item.location}
                    </p>
                  </div>
                  <span className={getSpanClasses(item.type)}>{item.period}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Skills Section */}
      <div className="grid gap-8 lg:grid-cols-2 mb-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
            <span>🛠️</span>
            Core Stack & AI Engineering
          </h2>
          <div className="space-y-4">
            {languages.map((language, i) => (
              <div
                key={i}
                className="bg-gray-100/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              >
                <Bar value={language} />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
            <span>⚙️</span>
            AI Tools, QA & Payments
          </h2>
          <div className="space-y-4">
            {tools.map((tool, i) => (
              <div
                key={i}
                className="bg-gray-100/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              >
                <Bar value={tool} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lead Generation CTA Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-[#7c3aed]/15 via-indigo-500/10 to-transparent border border-[#7c3aed]/30 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            Have a Web, Shopify, or AI/RAG Project in Mind?
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Let&apos;s build fast, conversion-focused software — from Next.js SaaS & API integrations to custom Shopify stores and MCP/AI workflows.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <a
            href="https://wa.me/8254038057?text=Hi%20Shiraj!%20I%27d%20like%20to%20discuss%20a%20development%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial text-center px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white font-medium shadow-md hover:scale-105 transition-all text-sm"
          >
            WhatsApp Me
          </a>
          <a
            href="mailto:shirajahmedlaskar@gmail.com?subject=Project%20Inquiry"
            className="flex-1 sm:flex-initial text-center px-5 py-2.5 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-medium transition-all text-sm border border-gray-300 dark:border-gray-700"
          >
            Email Me
          </a>
          <Link
            href="/projects"
            className="flex-1 sm:flex-initial text-center px-5 py-2.5 rounded-lg bg-white/70 dark:bg-gray-900/60 hover:border-[#7c3aed] text-gray-800 dark:text-white font-medium transition-all text-sm border border-gray-300 dark:border-gray-700"
          >
            View Projects
          </Link>
        </div>
      </div>
    </ContentCard>
  );
}
