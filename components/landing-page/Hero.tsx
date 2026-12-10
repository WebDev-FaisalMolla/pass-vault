"use client";

import { InfoIcon, ShieldCheckIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import Badge from "./Badge";
import PrimaryBtn from "../PrimaryBtn";
import GhostBtn from "../GhostBtn";
import PassVaultIllustration from "./Illustration";

export default function Hero() {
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
            automatically syncing and filling your credentials across all your
            favorite browsers and apps in seconds.
          </span>

          <span className="block lg:hidden">
            Keep your logins, credit cards, and private notes safe from breaches
            in one simple app.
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
          ease: [0.22, 1, 0.36, 1] as const,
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
  );
}
