"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AiFillGithub,
  AiOutlineLock,
  AiOutlineGlobal,
  AiOutlineArrowRight,
  AiOutlineCheckCircle,
  AiFillStar,
  AiOutlineExpand,
} from "react-icons/ai";
import { FaBriefcase, FaUser } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import Link from "next/link";

const ProjectCard = ({ project }) => {
  const {
    name,
    company,
    scope,
    visibility,
    featured,
    image_path,
    full_image_path,
    logo_path,
    deployed_url,
    description,
    highlights = [],
    github_url,
    key_techs = [],
    sub_pages = [],
  } = project;

  const [showDetail, setShowDetail] = useState(false);
  const [showFullPage, setShowFullPage] = useState(false);

  useEffect(() => {
    if (!showDetail && !showFullPage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (showFullPage) setShowFullPage(false);
        else setShowDetail(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showDetail, showFullPage]);

  const isPrivate = visibility === "Private";
  const isOffice = scope === "Office";
  const isInternalLink = deployed_url?.startsWith("/");
  const hasHero = Boolean(image_path);
  const hasFullPage = Boolean(full_image_path);
  const hasLogo = Boolean(logo_path);

  return (
    <>
      <div
        onClick={() => setShowDetail(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setShowDetail(true);
          }
        }}
        className="group flex flex-col h-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7c3aed] rounded-xl"
      >
        {/* Thumbnail / Branded Logo Stage */}
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#1b1630] via-[#131318] to-[#0f172a]">
          {hasHero ? (
            <img
              src={image_path}
              alt={name || "Project preview"}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : hasLogo ? (
            <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-[#7c3aed]/20 via-[#131318] to-indigo-950/60">
              <div className="bg-white/95 rounded-xl px-5 py-3 shadow-lg max-w-[78%] max-h-[68%] flex items-center justify-center">
                <img
                  src={logo_path}
                  alt={`${name} logo`}
                  loading="lazy"
                  className="max-h-14 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-[#7c3aed]/20 to-indigo-950/60">
              <span className="text-sm font-semibold text-purple-200 line-clamp-2">
                {name}
              </span>
            </div>
          )}

          {hasHero && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          )}

          {/* Top Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {featured && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-400/90 text-gray-950 shadow-sm">
                  <AiFillStar size={11} /> Flagship
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full backdrop-blur-md border ${
                  isOffice
                    ? "bg-[#7c3aed]/85 text-white border-white/20"
                    : "bg-gray-900/80 text-purple-200 border-purple-400/30"
                }`}
              >
                {isOffice ? <FaBriefcase size={9} /> : <FaUser size={9} />}
                {scope}
              </span>
            </div>

            <span
              className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-md border ${
                isPrivate
                  ? "bg-amber-500/20 text-amber-200 border-amber-400/40"
                  : "bg-emerald-500/20 text-emerald-200 border-emerald-400/40"
              }`}
            >
              {isPrivate ? (
                <>
                  <AiOutlineLock size={11} /> Private
                </>
              ) : (
                <>
                  <AiOutlineGlobal size={11} /> Live
                </>
              )}
            </span>
          </div>

          {/* Brand Logo Pill on Hero Images */}
          {hasHero && hasLogo && (
            <div className="absolute bottom-2.5 left-3 bg-white/95 rounded-md px-2 py-1 shadow-md border border-black/10 h-7 max-w-[115px] flex items-center justify-center">
              <img
                src={logo_path}
                alt={`${name} logo`}
                loading="lazy"
                className="max-h-5 max-w-full object-contain"
              />
            </div>
          )}

          {sub_pages.length > 0 && (
            <span className="absolute bottom-2.5 right-3 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-black/70 text-purple-200 border border-white/15 backdrop-blur-sm">
              +{sub_pages.length} pages
            </span>
          )}
        </div>

        {/* Card Body */}
        <div className="p-4 flex flex-col flex-1 justify-between gap-3">
          <div>
            {company && (
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#7c3aed] dark:text-[#a78bfa] mb-1">
                {company}
              </p>
            )}
            <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#a78bfa] transition-colors line-clamp-1">
              {name}
            </h3>
            <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed">
              {description}
            </p>
          </div>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5">
            {key_techs.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[11px] px-2 py-0.5 rounded-full bg-gray-200/80 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300/60 dark:border-gray-700"
              >
                {tech}
              </span>
            ))}
            {key_techs.length > 4 && (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#7c3aed]/10 text-[#7c3aed] dark:text-[#a78bfa] font-medium">
                +{key_techs.length - 4}
              </span>
            )}
          </div>

          {/* Card Footer */}
          <div className="pt-2.5 border-t border-gray-200 dark:border-gray-700/70 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
              {deployed_url && (
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                  <AiOutlineGlobal size={13} /> Live Site
                </span>
              )}
              {github_url && (
                <span className="inline-flex items-center gap-1 text-gray-700 dark:text-gray-300 font-medium">
                  <AiFillGithub size={13} /> GitHub
                </span>
              )}
              {!deployed_url && !github_url && (
                <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                  <AiOutlineLock size={13} /> Internal / NDA
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1 font-semibold text-[#7c3aed] dark:text-[#a78bfa] group-hover:translate-x-0.5 transition-transform">
              Details <AiOutlineArrowRight size={13} />
            </span>
          </div>
        </div>
      </div>

      {/* Project Detail Modal — portaled to document.body so it always centers on viewport */}
      {showDetail &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div
              onClick={() => setShowDetail(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <div
              role="dialog"
              aria-modal="true"
              aria-label={name}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-white dark:bg-[#131318] rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-5 sm:p-7 text-gray-900 dark:text-white animate-fadeInUp"
            >
            <button
              onClick={() => setShowDetail(false)}
              aria-label="Close project details"
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-[#7c3aed] hover:text-white text-gray-600 dark:text-gray-300 transition-colors"
            >
              <MdClose size={18} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {/* Left Column: Preview + Logo + Links */}
              <div className="space-y-4">
                <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gradient-to-br from-[#1b1630] via-[#131318] to-[#0f172a]">
                  {hasHero ? (
                    <img
                      src={image_path}
                      alt={name || "Project preview"}
                      onClick={() => hasFullPage && setShowFullPage(true)}
                      className={`w-full h-auto object-cover object-top ${hasFullPage ? "cursor-zoom-in" : ""}`}
                    />
                  ) : hasLogo ? (
                    <div className="aspect-[16/9] flex items-center justify-center p-8">
                      <div className="bg-white rounded-xl px-6 py-4 shadow-md">
                        <img
                          src={logo_path}
                          alt={`${name} logo`}
                          className="max-h-16 max-w-full object-contain"
                        />
                      </div>
                    </div>
                  ) : null}
                </div>

                {hasFullPage && (
                  <button
                    type="button"
                    onClick={() => setShowFullPage(true)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#7c3aed]/12 hover:bg-[#7c3aed]/20 text-[#7c3aed] dark:text-[#a78bfa] border border-[#7c3aed]/30 text-sm font-semibold transition-colors"
                  >
                    <AiOutlineExpand size={16} /> View Full Page Screenshot
                  </button>
                )}

                {/* Action Links */}
                <div className="flex flex-wrap gap-2.5">
                  {deployed_url &&
                    (isInternalLink ? (
                      <Link
                        href={deployed_url}
                        className="btn-shimmer flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white font-semibold text-sm hover:opacity-95 transition-opacity"
                      >
                        <AiOutlineGlobal size={16} /> Visit Live
                      </Link>
                    ) : (
                      <a
                        href={deployed_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shimmer flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white font-semibold text-sm hover:opacity-95 transition-opacity"
                      >
                        <AiOutlineGlobal size={16} /> Visit Live
                      </a>
                    ))}

                  {github_url && (
                    <a
                      href={github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-semibold text-sm border border-gray-300 dark:border-gray-600 transition-colors"
                    >
                      <AiFillGithub size={16} /> Source Code
                    </a>
                  )}
                </div>

                {isPrivate && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-700 dark:text-amber-300 flex items-start gap-2">
                    <AiOutlineLock size={16} className="flex-shrink-0 mt-0.5" />
                    <span>
                      Built under client NDA / internal enterprise access. I can walk through the architecture and implementation on a call.
                    </span>
                  </div>
                )}
              </div>

              {/* Right Column: Details */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  {hasHero && hasLogo && (
                    <div className="bg-white rounded-md px-2 py-1 border border-gray-200 h-7 flex items-center">
                      <img
                        src={logo_path}
                        alt={`${name} logo`}
                        className="max-h-5 max-w-[100px] object-contain"
                      />
                    </div>
                  )}
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] border border-[#7c3aed]/30">
                    {scope}
                  </span>
                  {company && (
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                      {company}
                    </span>
                  )}
                </div>

                <h2 className="text-2xl font-bold leading-snug">{name}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {description}
                </p>

                {highlights.length > 0 && (
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                      Key Contributions
                    </h3>
                    <ul className="space-y-1.5">
                      {highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                        >
                          <AiOutlineCheckCircle
                            size={15}
                            className="text-[#7c3aed] dark:text-[#a78bfa] flex-shrink-0 mt-0.5"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {sub_pages.length > 0 && (
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                      Included Pages ({sub_pages.length})
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {sub_pages.map((sp) => (
                        <span
                          key={sp}
                          className="px-2 py-0.5 text-[11px] rounded-md bg-[#7c3aed]/10 text-[#7c3aed] dark:text-[#a78bfa] border border-[#7c3aed]/20"
                        >
                          {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {key_techs.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}

      {/* Full-Page Scrollable Screenshot Lightbox */}
      {showFullPage &&
        hasFullPage &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[110] flex flex-col bg-black/88 backdrop-blur-md">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/15 bg-[#131318]/95">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-white truncate">
                  {name} — Full Page Preview
                </h3>
                <p className="text-[11px] text-gray-400">
                  Scroll down to inspect the complete layout
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={full_image_path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
                >
                  Open Raw
                </a>
                <button
                  type="button"
                  onClick={() => setShowFullPage(false)}
                  aria-label="Close full page preview"
                  className="p-2 rounded-lg bg-[#7c3aed] hover:bg-indigo-600 text-white transition-colors"
                >
                  <MdClose size={18} />
                </button>
              </div>
            </div>

            <div
              onClick={() => setShowFullPage(false)}
              className="flex-1 overflow-y-auto p-4 sm:p-6 flex justify-center items-start"
            >
              <img
                src={full_image_path}
                alt={`${name} full page screenshot`}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-5xl h-auto rounded-lg shadow-2xl border border-white/10 bg-white"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default ProjectCard;
