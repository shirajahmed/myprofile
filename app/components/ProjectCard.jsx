"use client";
import { useEffect, useState } from "react";
import {
  AiFillGithub,
  AiOutlineLock,
  AiOutlineGlobal,
  AiOutlineArrowRight,
  AiOutlineCheckCircle,
} from "react-icons/ai";
import { FaBriefcase, FaUser } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import Image from "next/image";
import Link from "next/link";

const ProjectCard = ({ project }) => {
  const {
    name,
    company,
    scope,
    visibility,
    image_path,
    deployed_url,
    description,
    highlights = [],
    github_url,
    key_techs = [],
  } = project;

  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    if (!showDetail) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowDetail(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showDetail]);

  const isPrivate = visibility === "Private";
  const isOffice = scope === "Office";
  const isInternalLink = deployed_url?.startsWith("/");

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
        className="group flex flex-col h-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#a65fa8] rounded-xl"
      >
        {/* Thumbnail */}
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-900">
          <Image
            src={image_path || "/images/noimage.png"}
            alt={name || "Project preview"}
            width={480}
            height={270}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

          {/* Top Badges: Scope & Visibility */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-md border ${
                isOffice
                  ? "bg-[#a65fa8]/85 text-white border-white/20"
                  : "bg-gray-900/80 text-purple-200 border-purple-400/30"
              }`}
            >
              {isOffice ? <FaBriefcase size={10} /> : <FaUser size={10} />}
              {scope}
            </span>

            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-md border ${
                isPrivate
                  ? "bg-amber-500/20 text-amber-200 border-amber-400/40"
                  : "bg-emerald-500/20 text-emerald-200 border-emerald-400/40"
              }`}
            >
              {isPrivate ? (
                <>
                  <AiOutlineLock size={12} /> Private / NDA
                </>
              ) : (
                <>
                  <AiOutlineGlobal size={12} /> Public
                </>
              )}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4 flex flex-col flex-1 justify-between gap-3">
          <div>
            {company && (
              <p className="text-xs font-medium text-[#a65fa8] mb-1">
                {company}
              </p>
            )}
            <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-[#a65fa8] transition-colors line-clamp-1">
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
                className="text-xs px-2.5 py-0.5 rounded-full bg-gray-200/80 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300/60 dark:border-gray-700"
              >
                {tech}
              </span>
            ))}
            {key_techs.length > 4 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#a65fa8]/10 text-[#a65fa8] font-medium">
                +{key_techs.length - 4}
              </span>
            )}
          </div>

          {/* Card Footer */}
          <div className="pt-2.5 border-t border-gray-200 dark:border-gray-700/70 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
              {deployed_url && (
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                  <AiOutlineGlobal size={13} /> Live
                </span>
              )}
              {github_url && (
                <span className="inline-flex items-center gap-1 text-gray-700 dark:text-gray-300 font-medium">
                  <AiFillGithub size={13} /> GitHub
                </span>
              )}
              {!deployed_url && !github_url && (
                <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                  <AiOutlineLock size={13} /> NDA / Internal
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1 font-semibold text-[#a65fa8] group-hover:translate-x-0.5 transition-transform">
              Details <AiOutlineArrowRight size={13} />
            </span>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            onClick={() => setShowDetail(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Box */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label={name}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#18191d] rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-5 sm:p-7 text-gray-900 dark:text-white"
          >
            <button
              onClick={() => setShowDetail(false)}
              aria-label="Close project details"
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-[#a65fa8] hover:text-white text-gray-600 dark:text-gray-300 transition-colors"
            >
              <MdClose size={18} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {/* Left Column: Image + Links */}
              <div className="space-y-4">
                <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-900">
                  <Image
                    src={image_path || "/images/noimage.png"}
                    alt={name || "Project preview"}
                    width={480}
                    height={270}
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap gap-2.5">
                  {deployed_url &&
                    (isInternalLink ? (
                      <Link
                        href={deployed_url}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#a65fa8] to-purple-600 text-white font-semibold text-sm hover:opacity-95 transition-opacity"
                      >
                        <AiOutlineGlobal size={16} /> Visit Live
                      </Link>
                    ) : (
                      <a
                        href={deployed_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#a65fa8] to-purple-600 text-white font-semibold text-sm hover:opacity-95 transition-opacity"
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
                      This project was built under client NDA / internal enterprise access. Source code or live demo is private, but I can walk through the architecture on a call.
                    </span>
                  </div>
                )}
              </div>

              {/* Right Column: Details */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#a65fa8]/15 text-[#a65fa8] border border-[#a65fa8]/30">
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
                            className="text-[#a65fa8] flex-shrink-0 mt-0.5"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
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
        </div>
      )}
    </>
  );
};

export default ProjectCard;
