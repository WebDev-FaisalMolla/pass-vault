"use client";

import { motion, useReducedMotion } from "motion/react";
import PassVaultIllustration from "@/components/landing-page/Illustration";
import Navbar from "@/components/landing-page/Navbar";
import PrimaryBtn from "@/components/PrimaryBtn";
import GhostBtn from "@/components/GhostBtn";
import { InfoIcon, ShieldCheckIcon } from "@phosphor-icons/react";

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
    <main className="relative min-h-screen w-full overflow-hidden bg-[#050409] text-white">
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
        <section className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col items-center gap-10 px-5 pb-12 pt-10 sm:px-8 sm:pt-14 md:flex-row md:gap-6 md:px-10 md:py-8 lg:gap-10 lg:px-20 lg:py-0 mt-0 lg:-mt-20">
          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex w-full flex-col justify-center md:w-1/2"
          >
            {/* Security Badge */}
            <motion.div
              variants={fadeUp}
              className="mb-1 inline-flex w-max items-center gap-2 rounded-full border border-[#9d00ff]/20 bg-[#12101d]/70 px-3 py-2 font-medium text-[#e4e1ed] backdrop-blur-md lg:mb-4 lg:gap-3 lg:px-4 lg:py-3"
            >
              <ShieldCheckIcon
                weight="fill"
                className="text-[#9d00ff]"
                size={18}
              />

              <span className="space text-[10px] font-light text-white/80 sm:text-xs">
                End-to-End Encrypted
              </span>
            </motion.div>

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
              className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center sm:gap-4 lg:mt-11 space"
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
                  onClick={() => {}}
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
      </div>
    </main>
  );
}
