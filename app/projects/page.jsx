"use client";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, stagger } from "../utils/animation";
import ProjectsNavbar from "../components/ProjectsNavbar";
import ProjectCard from "../components/ProjectCard";
import { projects as projectsData } from "../utils/data";
import ContentCard from "../components/ContentCard";
import Link from "next/link";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeScope, setActiveScope] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        activeCategory === "all" || project.category.includes(activeCategory);
      const matchesScope =
        activeScope === "All" || project.scope === activeScope;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        (project.company && project.company.toLowerCase().includes(q)) ||
        project.key_techs.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesScope && matchesSearch;
    });
  }, [activeCategory, activeScope, searchQuery]);

  const officeCount = projectsData.filter((p) => p.scope === "Office").length;
  const personalCount = projectsData.filter((p) => p.scope === "Personal").length;

  return (
    <ContentCard>
      {/* Header & Summary */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] mb-2">
            Office &amp; Personal Showcase
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Featured <span className="text-[#7c3aed]">Projects</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl">
            Production SaaS platforms, custom Shopify storefronts, RAG/AI systems, and personal developer tools — spanning public launches and private client/enterprise builds.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="px-4 py-2 rounded-xl bg-gray-100/70 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 text-center">
            <div className="text-lg font-bold text-[#7c3aed]">{projectsData.length}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Total</div>
          </div>
          <div className="px-4 py-2 rounded-xl bg-gray-100/70 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 text-center">
            <div className="text-lg font-bold text-gray-900 dark:text-white">{officeCount}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Office / Client</div>
          </div>
          <div className="px-4 py-2 rounded-xl bg-gray-100/70 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 text-center">
            <div className="text-lg font-bold text-gray-900 dark:text-white">{personalCount}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Personal</div>
          </div>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="mb-8 p-4 rounded-2xl bg-gray-100/60 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700/80 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Scope Toggle */}
          <div className="flex items-center gap-2">
            {["All", "Office", "Personal"].map((scope) => (
              <button
                key={scope}
                type="button"
                onClick={() => setActiveScope(scope)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                  activeScope === scope
                    ? "bg-[#7c3aed] text-white shadow-sm"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-[#7c3aed]/50"
                }`}
              >
                {scope === "Office" ? "Office / Client" : scope}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by project, tech (Shopify, Next.js, RAG)..."
            aria-label="Search projects"
            className="w-full md:w-72 px-4 py-2 text-sm rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
          />
        </div>

        {/* Category Pills */}
        <ProjectsNavbar
          handlerFilterCategory={setActiveCategory}
          active={activeCategory}
        />
      </div>

      {/* Projects Grid */}
      <motion.div
        variants={stagger}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredProjects.map((project) => (
          <motion.div
            key={project.name}
            variants={fadeInUp}
            className="bg-gray-100/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:border-[#7c3aed]/50 transition-all duration-300 hover:shadow-xl"
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
            No matching projects found
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Try clearing your search or switching category/scope filters
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setActiveScope("All");
              setSearchQuery("");
            }}
            className="px-4 py-2 rounded-lg bg-[#7c3aed] text-white text-sm font-medium hover:opacity-90"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Bottom Lead CTA */}
      <div className="mt-10 p-6 rounded-2xl bg-gradient-to-br from-[#7c3aed]/15 via-indigo-500/10 to-transparent border border-[#7c3aed]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            Need a Custom Web App, Shopify Store, or AI Workflow?
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Let&apos;s discuss your requirements — private client work and custom builds welcome.
          </p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <a
            href="https://wa.me/8254038057?text=Hi%20Shiraj!%20I%20saw%20your%20projects%20and%20would%20like%20to%20discuss%20a%20build."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial text-center px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white font-medium shadow-md hover:scale-105 transition-all text-sm"
          >
            Discuss a Project
          </a>
          <Link
            href="/about"
            className="flex-1 sm:flex-initial text-center px-5 py-2.5 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-medium transition-all text-sm border border-gray-300 dark:border-gray-700"
          >
            View Services
          </Link>
        </div>
      </div>
    </ContentCard>
  );
}
