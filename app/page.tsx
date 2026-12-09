"use client";

import { motion, useReducedMotion } from "motion/react";
import Navbar from "@/components/landing-page/Navbar";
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
import Hero from "@/components/landing-page/Hero";
import Features from "@/components/landing-page/Features";
import Security from "@/components/landing-page/Security";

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
        <Hero containerVariants={containerVariants} fadeUp={fadeUp} />

        {/* Features section */}
        <Features containerVariants={containerVariants} fadeUp={fadeUp} />

        {/* Security section */}
        <Security />
      </div>
    </main>
  );
}
