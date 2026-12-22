"use client";

export const NavItem = ({ value, label, handlerFilterCategory, active }) => {
  const isActive = active === value;

  return (
    <li>
      <button
        type="button"
        onClick={() => handlerFilterCategory(value)}
        className={`px-3.5 py-1.5 rounded-full text-sm font-medium capitalize transition-all duration-200 border ${
          isActive
            ? "bg-gradient-to-r from-[#a65fa8] to-purple-600 text-white border-transparent shadow-md"
            : "bg-gray-100 dark:bg-gray-800/70 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-[#a65fa8]/50 hover:text-[#a65fa8]"
        }`}
      >
        {label || value}
      </button>
    </li>
  );
};

const ProjectsNavbar = ({ handlerFilterCategory, active }) => {
  const categories = [
    { value: "all", label: "All Tech" },
    { value: "frontend", label: "Frontend" },
    { value: "backend", label: "Full-Stack / API" },
    { value: "shopify", label: "Shopify" },
    { value: "ai", label: "AI & RAG" },
    { value: "extensions", label: "Extensions" },
  ];

  return (
    <ul className="flex flex-wrap items-center gap-2 list-none">
      {categories.map((cat) => (
        <NavItem
          key={cat.value}
          value={cat.value}
          label={cat.label}
          handlerFilterCategory={handlerFilterCategory}
          active={active}
        />
      ))}
    </ul>
  );
};

export default ProjectsNavbar;
