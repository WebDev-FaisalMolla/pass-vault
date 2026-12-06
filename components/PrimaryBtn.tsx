import { ArrowRightIcon, type Icon } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export default function PrimaryBtn({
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
  const arrowVariants = {
    initial: { x: 0 },
    hover: { x: 5 },
  };

  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      className={`flex gap-2 items-center space bg-linear-to-br from-[#9D00FF] to-[#5000B8] text-white text-sm py-2.5 px-5 rounded-full cursor-pointer ${additionalClasses}`}
    >
      {text}

      <motion.span
        variants={arrowVariants}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        <IconComponent size={18} />
      </motion.span>
    </motion.button>
  );
}
