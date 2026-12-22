export const NavItem = ({ value, handlerFilterCategory, active }) => {
  var className = "capitalize cursor-pointer hover:text-[#a65fa8] transition-colors font-medium";
  if (active === value) className += " text-[#a65fa8] font-semibold";

  return (
    <li className={className} onClick={() => handlerFilterCategory(value)}>
      {value}
    </li>
  );
};

const ProjectsNavbar = (props) => {
  return (
    <div className="flex px-3 py-2 space-x-4 overflow-x-auto list-none">
      <NavItem value="all" {...props} />
      <NavItem value="frontend" {...props} />
      <NavItem value="backend" {...props} />
      <NavItem value="ai" {...props} />
      <NavItem value="extensions" {...props} />
    </div>
  );
};

export default ProjectsNavbar;
