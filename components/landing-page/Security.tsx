"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  ChartLineUpIcon,
  CheckIcon,
  LightningIcon,
  LockKeyIcon,
  ShieldCheckIcon,
  StarIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react";
import Badge from "./Badge";

export default function Security() {
  const shouldReduceMotion = useReducedMotion();

  const features = [
    "End-to-end encryption",
    "Zero-knowledge design",
    "2FA support",
    "Regular security audits",
  ];

  const stats = [
    {
      value: "10k+",
      label: "Active Users",
      Icon: UsersThreeIcon,
    },
    {
      value: "98%",
      label: "Uptime",
      Icon: LockKeyIcon,
    },
    {
      value: "< 50ms",
      label: "Access Speed",
      Icon: LightningIcon,
    },
    {
      value: "4.8/5",
      label: "User Rating",
      Icon: StarIcon,
    },
  ];

  const fadeUp = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, ease: "easeOut" as const },
  };

  return (
    <section
      id="security"
      className="relative isolate overflow-hidden bg-[#07050e] px-4 py-12 text-white sm:px-6 lg:px-8"
    >
      {/* Background Glow */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.9, 0.5],
              }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-purple-700/10 blur-[120px]"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.15, 1],
                opacity: [0.3, 0.7, 0.3],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-violet-700/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1600px]">
        {/* Security Card */}
        <motion.div
          {...fadeUp}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
          className="group relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-purple-500/30 bg-linear-to-br from-[#191027] via-[#0e0a18] to-[#10091b] p-7 shadow-[0_0_40px_rgba(112,0,255,0.06)] transition-all duration-500 hover:border-purple-500/50 sm:p-10 lg:grid-cols-[120px_1fr_1fr] lg:gap-10 lg:px-14 lg:py-10"
        >
          {/* Decorative Gradient */}
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    x: [0, -35, 0],
                    y: [0, 20, 0],
                  }
            }
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -right-20 -top-32 h-72 w-96 rounded-full bg-purple-600/15 blur-[90px]"
          />

          <div className="pointer-events-none absolute -bottom-32 right-0 h-48 w-[45%] rotate-[-15deg] rounded-[50%] border-t border-purple-500/40 bg-linear-to-t from-purple-700/10 to-purple-500/10 blur-xl" />

          {/* Shield */}
          <motion.div
            initial={{
              opacity: 0,
              scale: shouldReduceMotion ? 1 : 0.7,
              rotate: shouldReduceMotion ? 0 : -15,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
              delay: 0.2,
            }}
            whileHover={
              shouldReduceMotion
                ? {}
                : {
                    scale: 1.08,
                    rotate: 5,
                  }
            }
            className="relative z-10 flex justify-center lg:justify-start"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-purple-500/20 bg-purple-500/[0.07] shadow-[0_0_35px_rgba(147,51,234,0.12)] transition-shadow duration-500 hover:shadow-[0_0_50px_rgba(147,51,234,0.3)]">
              <ShieldCheckIcon
                weight="duotone"
                className="h-16 w-16 text-purple-400 drop-shadow-[0_0_12px_rgba(168,85,247,0.45)]"
              />
            </div>
          </motion.div>

          {/* Security Content */}
          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : -25,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="relative z-10 text-center lg:text-left"
          >
            <Badge text="Enterprise Protection" />

            <h2 className="mb-3 text-2xl font-bold tracking-tight text-white sm:text-3xl poppins">
              Bank-Level Security
            </h2>

            <p className="mx-auto max-w-md text-sm leading-6 text-[#aaa2bd] sm:text-base lg:mx-0 space">
              Your data is protected with advanced encryption and zero-knowledge
              architecture. Your privacy and security are always our top
              priority.
            </p>
          </motion.div>

          {/* Security Features */}
          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : 30,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="relative z-10 flex flex-col gap-4 rounded-2xl border border-white/6 bg-white/2.5 p-5 sm:p-6"
          >
            {" "}
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{
                  opacity: 0,
                  x: shouldReduceMotion ? 0 : 15,
                }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.12,
                }}
                whileHover={shouldReduceMotion ? {} : { x: 5 }}
                className="group/feature flex items-center gap-3 text-sm text-[#d1c9df] transition-colors duration-300 hover:text-white space"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-purple-500/20 bg-purple-500/10 text-purple-400 transition-colors group-hover/feature:bg-purple-500/20">
                  <CheckIcon weight="bold" size={14} />
                </span>

                <span>{feature}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Impact Section */}
        <div className="mt-16 sm:mt-20">
          {/* Heading */}
          <motion.div
            {...fadeUp}
            className="mb-12 flex flex-col items-center text-center"
          >
            <Badge text="Our Impact" icon={ChartLineUpIcon} weight="regular" />

            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl poppins">
              Trusted by people worldwide.
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-[#8e879e] sm:text-base space">
              Building trust through performance, reliability, and world-class
              security.
            </p>
          </motion.div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-0">
            {stats.map(({ value, label, Icon }, index) => (
              <motion.div
                key={label}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.65,
                  delay: shouldReduceMotion ? 0 : index * 0.15,
                  ease: "easeOut",
                }}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -6,
                        transition: { duration: 0.25 },
                      }
                }
                className={`group/stat relative flex items-center justify-center gap-4 rounded-xl px-2 py-3 transition-colors duration-300 hover:bg-purple-500/4 sm:gap-5 sm:px-5 lg:gap-7 ${
                  index !== 3 ? "md:border-r md:border-purple-300/20" : ""
                }`}
              >
                {/* Icon */}
                <motion.div
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          scale: 1.15,
                          rotate: 8,
                        }
                  }
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-500/15 bg-purple-500/8 text-purple-500 transition-all duration-300 group-hover/stat:border-purple-500/30 group-hover/stat:bg-purple-500/15 group-hover/stat:text-purple-400"
                >
                  <Icon
                    weight="fill"
                    className="h-7 w-7 drop-shadow-[0_0_8px_rgba(147,51,234,0.3)] sm:h-8 sm:w-8"
                  />
                </motion.div>

                {/* Content */}
                <div className="min-w-0">
                  <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-3xl poppins">
                    {value}
                  </h3>

                  <p className="mt-1 whitespace-nowrap text-xs text-[#9890a9] sm:text-sm space">
                    {label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
