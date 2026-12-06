import { ArrowRightIcon, type Icon } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export default function GhostBtn({
  text,
  onClick,
  icon: IconComponent = ArrowRightIcon,
  additionalClasses = "",
}: {
  text: string;
  onClick: () => void;
  icon?: Icon;
  additionalClasses?: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{
        borderColor: "rgba(157, 0, 255, 0.8)",
        backgroundColor: "rgba(157, 0, 255, 0.08)",
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25 }}
      className={`flex items-center justify-center gap-2 rounded-full space border border-[#9D00FF]/30 bg-transparent px-5 py-2.5 text-sm text-white cursor-pointer transition-colors ${additionalClasses}`}
    >
      <IconComponent size={18} />
      {text}
    </motion.button>
  );
}
