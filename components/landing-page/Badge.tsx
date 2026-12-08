import { motion, useReducedMotion } from "motion/react";
import { SparkleIcon, type Icon } from "@phosphor-icons/react";

export default function Badge({
  text,
  icon: IconComponent = SparkleIcon,
}: {
  text: string;
  icon?: Icon;
}) {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
      filter: shouldReduceMotion ? "blur(0px)" : "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };
  return (
    <motion.div
      variants={fadeUp}
      className="mb-6 inline-flex w-max items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/9 px-4 py-2"
    >
      <IconComponent weight="fill" size={15} className="text-purple-400" />

      <span className="text-xs font-light tracking-wide text-purple-200 space">
        {text}
      </span>
    </motion.div>
  );
}
