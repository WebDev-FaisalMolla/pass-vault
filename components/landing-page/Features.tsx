import { motion, useReducedMotion } from "motion/react";
import Badge from "./Badge";
import {
  DevicesIcon,
  LightningIcon,
  LockKeyIcon,
  MoonIcon,
  ShieldCheckIcon,
  SparkleIcon,
} from "@phosphor-icons/react";

export default function Features() {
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

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  return (
    <section
      id="features"
      className="relative w-full overflow-hidden border-t border-white/6 bg-[#050409] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-purple-700/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-fuchsia-700/[0.07] blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-375 grid-cols-1 items-center gap-9 sm:gap-12 lg:grid-cols-[0.95fr_2fr] lg:gap-16">
        {/* LEFT CONTENT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          {/* Badge */}
          <motion.div variants={fadeUp}>
            <Badge text="Powerful Features" />
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            className="poppins mt-4 max-w-xl text-[36px] font-bold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl xl:mt-0 xl:text-[58px]"
          >
            Everything you need
            <br />
            <span className="bg-linear-to-r from-purple-400 via-fuchsia-400 to-purple-500 bg-clip-text text-transparent">
              in one place.
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="space mt-4 max-w-sm text-sm leading-4 lg:leading-6 text-[#9290a5] sm:text-base lg:mt-6 lg:max-w-md lg:text-lg"
          >
            Manage, generate and secure your passwords with powerful,
            easy-to-use tools. Everything you need to stay protected, all in one
            place.
          </motion.p>
        </motion.div>

        {/* RIGHT FEATURE GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid w-full grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3"
        >
          {[
            {
              icon: LockKeyIcon,
              title: "Secure Storage",
              description: "Keep all your passwords encrypted and safe.",
            },
            {
              icon: SparkleIcon,
              title: "Password Generator",
              description: "Create strong, unique passwords instantly.",
            },
            {
              icon: ShieldCheckIcon,
              title: "Security Center",
              description: "Monitor your account security in real-time.",
            },
            {
              icon: LightningIcon,
              title: "Auto-Fill",
              description: "Fill passwords and forms with a single click.",
            },
            {
              icon: DevicesIcon,
              title: "Multi-Device Sync",
              description: "Access your passwords anywhere, anytime.",
            },
            {
              icon: MoonIcon,
              title: "Dark Mode",
              description: "A sleek experience, your way.",
            },
          ].map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -7,
                        borderColor: "rgba(168,85,247,0.4)",
                        transition: {
                          duration: 0.25,
                        },
                      }
                }
                className="group relative flex min-h-36.5 flex-col overflow-hidden rounded-xl border border-[#8b5cf6]/15 bg-linear-to-br from-[#100c1b] via-[#0c0914] to-[#090710] p-4 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(100,0,200,0.12)] sm:min-h-41.25 sm:rounded-2xl sm:p-6 lg:min-h-43.5 lg:p-7"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-purple-600/0 blur-[55px] transition-all duration-500 group-hover:bg-purple-600/20" />

                {/* Icon */}
                <div className="relative mb-3 flex h-8 w-8 items-center justify-center sm:mb-5 sm:h-10 sm:w-10">
                  <Icon
                    weight="duotone"
                    size={32}
                    className="text-purple-500 transition-all duration-300 group-hover:scale-110 group-hover:text-purple-400 sm:size-9"
                  />
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="poppins text-[13px] font-semibold leading-snug tracking-tight text-[#f1eff8] sm:text-[17px]">
                    {feature.title}
                  </h3>

                  <p className="space mt-1.5 max-w-57.5 text-xs leading-snug text-[#9692a8] sm:text-sm">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
