"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { RxHamburgerMenu, RxCross1 } from "react-icons/rx";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Ideas", href: "/blog" },
  { name: "Dev Tools", href: "/tools" },
  { name: "Chat", href: "/chat" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 dark:bg-[#131318]/85 backdrop-blur-md border-b border-gray-200/80 dark:border-gray-800/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-gray-900 dark:text-white hover:text-[#7c3aed] dark:hover:text-[#a78bfa] font-bold tracking-tight transition-colors"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#7c3aed] to-indigo-600 text-white font-mono text-sm font-bold shadow-sm">
            S
          </span>
          <span className="text-base sm:text-lg">Stay tuned!</span>
        </Link>

        {/* Desktop */}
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
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden text-gray-800 dark:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <RxCross1 size={22} /> : <RxHamburgerMenu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white/95 dark:bg-[#131318]/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-lg py-4 px-4">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-[#7c3aed] dark:text-[#a78bfa] bg-[#7c3aed]/10 font-semibold"
                    : "text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
