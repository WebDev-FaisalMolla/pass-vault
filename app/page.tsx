"use client";

import { motion, useReducedMotion } from "motion/react";
import PassVaultIllustration from "@/components/landing-page/Illustration";
import Navbar from "@/components/landing-page/Navbar";
import PrimaryBtn from "@/components/PrimaryBtn";
import GhostBtn from "@/components/GhostBtn";
import {
  DevicesIcon,
  InfoIcon,
  LightningIcon,
  LockKeyIcon,
  MoonIcon,
  ShieldCheckIcon,
  SparkleIcon,
} from "@phosphor-icons/react";
import Badge from "@/components/landing-page/Badge";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Home() {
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
        ease,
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
    <main className="relative min-h-screen w-full bg-[#050409] text-white">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top left glow */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [1, 1.15, 1],
                  opacity: [0.4, 0.8, 0.4],
                  x: [0, 25, 0],
                }
          }
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-60 h-112.5 w-112.5 rounded-full border border-[#9D00FF]/20 bg-[radial-gradient(circle,rgba(157,0,255,0.18)_0%,transparent_70%)] blur-xl sm:-left-52 sm:h-137.5 sm:w-137.5"
        />

        {/* Bottom right glow */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [1, 1.12, 1],
                  opacity: [0.4, 0.85, 0.4],
                  x: [0, -20, 0],
                }
          }
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute -bottom-60 -right-40 h-125 w-125 rounded-full border border-[#9D00FF]/20 bg-[radial-gradient(circle,rgba(157,0,255,0.2)_0%,transparent_70%)] blur-xl sm:-bottom-80 sm:-right-60 sm:h-162.5 sm:w-162.5"
        />

        {/* Center subtle glow */}
        <div className="absolute left-1/2 top-1/2 h-75 w-75 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-900/10 blur-[120px]" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Navbar */}
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : -25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            ease,
          }}
        >
          <Navbar />
        </motion.div>

        {/* Hero section */}
        <section
          id="home"
          className="mx-auto flex w-full min-h-[calc(100svh-80px)] flex-col items-center gap-10 px-5 pb-12 pt-24 sm:px-8 sm:pt-28 md:flex-row md:gap-6 md:px-10 md:py-8 lg:gap-10 lg:px-20 lg:py-0"
        >
          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex w-full flex-col justify-center md:w-1/2"
          >
            {/* Security Badge */}
            <Badge text="End-to-End Encrypted" icon={ShieldCheckIcon} />

            {/* Main Heading */}
            <motion.h1
              variants={fadeUp}
              className="poppins text-[clamp(56px,9vw,122px)] font-extrabold leading-[1.08] tracking-[-0.06em]"
            >
              Pass
              <motion.span
                animate={
                  shouldReduceMotion
                    ? {}
                    : {
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                      }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="inline-block bg-linear-to-r from-[#a855f7] via-[#8b24ed] to-[#d946ef] bg-size-[200%_auto] bg-clip-text text-transparent"
              >
                Vault
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              variants={fadeUp}
              className="poppins mt-0 lg:mt-1 text-[clamp(19px,3vw,34px)] leading-[1.35] tracking-[-0.04em] text-[#d2d0df]"
            >
              Never forget a password again,
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              no matter how many accounts you have.
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="space mt-6 max-w-132.5 text-sm leading-5 tracking-[-0.3px] text-[#9290a5] sm:text-base lg:mt-7"
            >
              <span className="hidden lg:block">
                Stop resetting forgotten logins and save hours every month by
                automatically syncing and filling your credentials across all
                your favorite browsers and apps in seconds.
              </span>

              <span className="block lg:hidden">
                Keep your logins, credit cards, and private notes safe from
                breaches in one simple app.
              </span>
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center sm:gap-4 lg:mt-11"
            >
              <motion.div
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        scale: 1.045,
                        y: -4,
                      }
                }
                whileTap={{ scale: 0.97 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 18,
                }}
                className="w-full sm:w-auto"
              >
                <PrimaryBtn
                  text="Get Started Free"
                  onClick={() => {}}
                  additionalClasses="w-full justify-center py-4 sm:w-auto"
                />
              </motion.div>

              <motion.div
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        scale: 1.045,
                        y: -4,
                      }
                }
                whileTap={{ scale: 0.97 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 18,
                }}
                className="w-full sm:w-auto"
              >
                <GhostBtn
                  text="Learn More"
                  onClick={() => {
                    document.getElementById("features")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  icon={InfoIcon}
                  additionalClasses="w-full justify-center py-4 sm:w-auto"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT ILLUSTRATION */}
          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : 70,
              filter: shouldReduceMotion ? "blur(0px)" : "blur(12px)",
            }}
            animate={{
              opacity: 1,
              x: 0,
              filter: "blur(0px)",
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1.2,
              delay: shouldReduceMotion ? 0 : 0.45,
              ease,
            }}
            className="relative flex w-full items-center justify-center md:w-1/2"
          >
            {/* Illustration glow */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      opacity: [0.2, 0.45, 0.2],
                      scale: [0.9, 1.1, 0.9],
                    }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute h-[65%] w-[65%] rounded-full bg-purple-600/20 blur-[90px]"
            />

            {/* Floating illustration */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [0, -12, 0],
                      rotate: [0, 0.5, 0, -0.5, 0],
                    }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 flex w-full max-w-162.5 items-center justify-center"
            >
              <PassVaultIllustration />
            </motion.div>
          </motion.div>
        </section>

        {/* Features section */}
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
                easy-to-use tools. Everything you need to stay protected, all in
                one place.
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
      </div>
    </main>
  );
}
