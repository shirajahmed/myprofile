"use client";
import Link from "next/link";
import { useState } from "react";
import { FaTools } from "react-icons/fa";
import { RxHamburgerMenu, RxCross1 } from "react-icons/rx";
import { usePathname } from "next/navigation";

export default function TopNavbar({ setShowTools }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Ideas", href: "/blog" },
  ];

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 dark:bg-[#131318]/85 backdrop-blur-md border-b border-gray-200/80 dark:border-gray-800/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo/Home Link */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-gray-900 dark:text-white hover:text-[#7c3aed] dark:hover:text-[#a78bfa] font-bold tracking-tight transition-colors"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7c3aed] to-indigo-600 text-white font-mono text-sm font-bold shadow-sm">
            S
          </span>
          <span className="text-base sm:text-lg">Stay tuned!</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive(item.href)
                  ? "text-[#7c3aed] dark:text-[#a78bfa] bg-[#7c3aed]/10 font-semibold"
                  : "text-gray-600 dark:text-gray-300 hover:text-[#7c3aed] dark:hover:text-[#a78bfa] hover:bg-gray-100/80 dark:hover:bg-gray-800/60"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setShowTools(true)}
            className="btn-shimmer ml-2 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#7c3aed] to-indigo-600 hover:from-indigo-600 hover:to-[#7c3aed] rounded-lg text-white text-sm font-semibold shadow-sm transition-all duration-200 hover:shadow-md"
          >
            <FaTools className="text-xs" />
            <span>Dev Tools</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            className="text-gray-800 dark:text-white focus:outline-none p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {isMobileMenuOpen ? (
              <RxCross1 size={22} />
            ) : (
              <RxHamburgerMenu size={22} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-[#131318]/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-lg py-4 px-4">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-[#7c3aed] dark:text-[#a78bfa] bg-[#7c3aed]/10 font-semibold"
                    : "text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setShowTools(true);
                setIsMobileMenuOpen(false);
              }}
              className="mt-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#7c3aed] to-indigo-600 rounded-lg text-white font-semibold shadow-sm"
            >
              <FaTools className="text-xs" />
              <span>Dev Tools</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
