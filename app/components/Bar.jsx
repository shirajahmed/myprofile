import { motion } from "framer-motion";
const Bar = ({ value: { Icon, level, name } }) => {
  const bar_width = `${level}%`;
  const variants = {
    initial: {
      width: 0,
    },
    animate: {
      width: bar_width,
      transition: {
        duration: 0.4,
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };
  return (
    <div className="w-full bg-gray-200/80 dark:bg-gray-900/80 rounded-xl overflow-hidden">
      <motion.div
        className="flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-xs font-medium text-white shadow-sm"
        style={{
          width: bar_width,
        }}
        variants={variants}
        initial="initial"
        animate="animate"
      >
        <span className="flex items-center gap-2 truncate">
          <Icon className="flex-shrink-0 text-sm" />
          <span className="truncate">{name}</span>
        </span>
        <span className="font-mono text-[11px] opacity-90 ml-2">{level}%</span>
      </motion.div>
    </div>
  );
};
export default Bar;
