"use client";
import { useMemo, useState } from "react";
import { AiFillStar } from "react-icons/ai";
import ProjectsNavbar from "../components/ProjectsNavbar";
import ProjectCard from "../components/ProjectCard";
import {
  projects as projectsData,
  projectCategories,
} from "../utils/data";
import ContentCard from "../components/ContentCard";
import Link from "next/link";

// Determine each project's single primary showcase section so no card duplicates
// when viewing the grouped "By Category" client showcase.
function getPrimaryCategory(project) {
  const cats = project.category || [];
  if (cats.includes("extensions")) return "extensions";
  if (cats.includes("shopify-app")) return "shopify-app";
  if (cats.includes("shopify")) return "shopify";
  if (cats.includes("ai")) return "ai";
  if (cats.includes("wordpress")) return "wordpress";
  if (cats.includes("landing-page")) return "landing-page";
  if (cats.includes("react")) return "react";
  if (cats.includes("backend")) return "backend";
  return "react";
}

const SECTION_ORDER = [
  "ai",
  "shopify-app",
  "shopify",
  "react",
  "wordpress",
  "landing-page",
  "backend",
  "extensions",
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeScope, setActiveScope] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [layoutMode, setLayoutMode] = useState("grouped"); // "grouped" | "grid"

  const categoryCounts = useMemo(() => {
    const counts = { all: projectsData.length };
    projectCategories.forEach((cat) => {
      if (cat.id === "all") return;
      counts[cat.id] = projectsData.filter((p) =>
        p.category.includes(cat.id)
      ).length;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projectsData.filter((project) => {
      const matchesCategory =
        activeCategory === "all" || project.category.includes(activeCategory);
      const matchesScope =
        activeScope === "All" || project.scope === activeScope;
      const matchesSearch =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        (project.company && project.company.toLowerCase().includes(q)) ||
        project.key_techs.some((t) => t.toLowerCase().includes(q)) ||
        (project.sub_pages || []).some((s) => s.toLowerCase().includes(q));

      return matchesCategory && matchesScope && matchesSearch;
    });
  }, [activeCategory, activeScope, searchQuery]);

  const featuredProjects = useMemo(
    () => projectsData.filter((p) => p.featured),
    []
  );

  const groupedSections = useMemo(() => {
    const featuredSlugs = new Set(featuredProjects.map((p) => p.slug));
    const map = {};
    SECTION_ORDER.forEach((id) => {
      map[id] = [];
    });

    projectsData.forEach((project) => {
      if (featuredSlugs.has(project.slug)) return;
      const primary = getPrimaryCategory(project);
      if (!map[primary]) map[primary] = [];
      map[primary].push(project);
    });

    return SECTION_ORDER.map((id) => {
      const meta = projectCategories.find((c) => c.id === id);
      return {
        id,
        label: meta?.label || id,
        description: meta?.description || "",
        items: map[id] || [],
      };
    }).filter((sec) => sec.items.length > 0);
  }, [featuredProjects]);

  const showGroupedShowcase =
    layoutMode === "grouped" &&
    activeCategory === "all" &&
    activeScope === "All" &&
    !searchQuery.trim();

  const officeCount = projectsData.filter((p) => p.scope === "Office").length;
  const personalCount = projectsData.filter((p) => p.scope === "Personal").length;
  const liveCount = projectsData.filter((p) => Boolean(p.deployed_url)).length;

  return (
    <ContentCard>
      {/* Header & Summary */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] mb-2">
            Client-Ready Portfolio Showcase
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
            Featured <span className="text-[#7c3aed] dark:text-[#a78bfa]">Projects</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl">
            Ranked by enterprise impact — flagship SaaS &amp; AI platforms, Shopify OS 2.0 stores, React/Next.js apps, corporate WordPress websites, campaign suites, and Chrome extensions.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="px-4 py-2 rounded-xl bg-gray-100/70 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 text-center">
            <div className="text-lg font-bold text-[#7c3aed] dark:text-[#a78bfa]">
              {projectsData.length}
            </div>
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              Projects
            </div>
          </div>
          <div className="px-4 py-2 rounded-xl bg-gray-100/70 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 text-center">
            <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {liveCount}
            </div>
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              Live URLs
            </div>
          </div>
          <div className="px-4 py-2 rounded-xl bg-gray-100/70 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 text-center">
            <div className="text-lg font-bold text-gray-900 dark:text-white">
              {officeCount}
            </div>
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              Client / Office
            </div>
          </div>
          <div className="px-4 py-2 rounded-xl bg-gray-100/70 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 text-center">
            <div className="text-lg font-bold text-gray-900 dark:text-white">
              {personalCount}
            </div>
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              Personal
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="mb-8 p-4 rounded-2xl bg-gray-100/60 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700/80 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Scope & View Mode */}
          <div className="flex items-center gap-2 flex-wrap">
            {["All", "Office", "Personal"].map((scope) => (
              <button
                key={scope}
                type="button"
                onClick={() => setActiveScope(scope)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeScope === scope
                    ? "bg-[#7c3aed] text-white shadow-sm"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-[#7c3aed]/50"
                }`}
              >
                {scope === "Office" ? "Office / Client" : scope}
              </button>
            ))}

            <div className="h-5 w-px bg-gray-300 dark:bg-gray-700 mx-1 hidden sm:block" />

            <button
              type="button"
              onClick={() =>
                setLayoutMode((prev) =>
                  prev === "grouped" ? "grid" : "grouped"
                )
              }
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-[#7c3aed]/50 transition-colors"
            >
              {layoutMode === "grouped" ? "Show Flat Grid" : "Group by Tech"}
            </button>
          </div>

          {/* Search Input */}
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search project, brand, tech (Shopify, Next.js, RAG)..."
            aria-label="Search projects"
            className="w-full md:w-80 px-4 py-2 text-sm rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
          />
        </div>

        {/* Category Pills */}
        <ProjectsNavbar
          handlerFilterCategory={setActiveCategory}
          active={activeCategory}
          categories={projectCategories}
          counts={categoryCounts}
        />
      </div>

      {/* Grouped Showcase View (Flagship First + Tech Stack Sections) */}
      {showGroupedShowcase ? (
        <div className="space-y-12">
          {/* Flagship Section */}
          <section aria-label="Flagship & Enterprise Highlights">
            <div className="flex flex-wrap items-end justify-between gap-2 mb-5 pb-3 border-b border-gray-200 dark:border-gray-700/80">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <AiFillStar className="text-amber-400" />
                  <span>Flagship &amp; Enterprise Highlights</span>
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                  My heaviest, highest-impact SaaS, AI, Shopify, and corporate engineering builds.
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-amber-400/15 text-amber-600 dark:text-amber-300 border border-amber-400/30 font-semibold">
                {featuredProjects.length} Top Picks
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project) => (
                <div
                  key={project.slug}
                  className="bg-gray-100/50 dark:bg-gray-800/50 border border-amber-400/30 dark:border-amber-400/25 rounded-xl overflow-hidden card-hover-lift"
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </section>

          {/* Tech-Stack Category Sections */}
          {groupedSections.map((section) => (
            <section key={section.id} id={section.id} aria-label={section.label}>
              <div className="flex flex-wrap items-end justify-between gap-2 mb-5 pb-3 border-b border-gray-200 dark:border-gray-700/80">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {section.label}
                  </h2>
                  {section.description && (
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {section.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCategory(section.id)}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-[#7c3aed]/10 text-[#7c3aed] dark:text-[#a78bfa] border border-[#7c3aed]/25 hover:bg-[#7c3aed]/20 transition-colors"
                >
                  {section.items.length} projects · Filter all →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items.map((project) => (
                  <div
                    key={project.slug}
                    className="bg-gray-100/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden card-hover-lift"
                  >
                    <ProjectCard project={project} />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <>
          <div className="mb-4 text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between">
            <span>
              Showing <strong className="text-gray-900 dark:text-white">{filteredProjects.length}</strong> of {projectsData.length} projects (ranked by importance)
            </span>
            {(activeCategory !== "all" || activeScope !== "All" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setActiveScope("All");
                  setSearchQuery("");
                }}
                className="text-[#7c3aed] dark:text-[#a78bfa] font-medium hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.slug}
                className="bg-gray-100/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden card-hover-lift"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </>
      )}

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
      <div className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-[#7c3aed]/15 via-indigo-500/10 to-transparent border border-[#7c3aed]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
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
            className="btn-shimmer flex-1 sm:flex-initial text-center px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white font-medium shadow-md hover:opacity-95 transition-all text-sm"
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
