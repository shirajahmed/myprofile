"use client";

export const NavItem = ({ value, label, count, handlerFilterCategory, active }) => {
  const isActive = active === value;

  return (
    <li>
      <button
        type="button"
        onClick={() => handlerFilterCategory(value)}
        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
          isActive
            ? "bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white border-transparent shadow-md"
            : "bg-white/80 dark:bg-gray-800/70 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-[#7c3aed]/50 hover:text-[#7c3aed] dark:hover:text-[#a78bfa]"
        }`}
      >
        <span>{label}</span>
        {typeof count === "number" && (
          <span
            className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
              isActive
                ? "bg-white/20 text-white"
                : "bg-gray-100 dark:bg-gray-900/70 text-gray-500 dark:text-gray-400"
            }`}
          >
            {count}
          </span>
        )}
      </button>
    </li>
  );
};

const ProjectsNavbar = ({
  handlerFilterCategory,
  active,
  categories = [],
  counts = {},
}) => {
  return (
    <ul className="flex flex-wrap items-center gap-2 list-none">
      {categories.map((cat) => (
        <NavItem
          key={cat.id}
          value={cat.id}
          label={cat.label}
          count={counts[cat.id]}
          handlerFilterCategory={handlerFilterCategory}
          active={active}
        />
      ))}
    </ul>
  );
};

export default ProjectsNavbar;
