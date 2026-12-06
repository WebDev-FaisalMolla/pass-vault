"use client";

import { motion } from "framer-motion";

export default function PassVaultIllustration() {
  return (
    <div className="hero-right">
      {/* Orbit ring */}
      <motion.div
        className="orbit"
        animate={{ rotate: [0, 8, 0, -8, 0] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating key */}
      <motion.div
        className="floating-icon key-icon"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 8, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg viewBox="0 0 24 24">
          <circle cx="15" cy="9" r="5" />
          <path d="M11.5 12.5L3 21v-4h4v-4h4" />
        </svg>
      </motion.div>

      {/* Floating shield */}
      <motion.div
        className="floating-icon shield-icon"
        animate={{
          y: [0, 12, 0],
          rotate: [0, -8, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      >
        <svg viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      </motion.div>

      {/* Floating phone */}
      <motion.div
        className="floating-icon phone-icon"
        animate={{
          y: [0, -12, 0],
          rotate: [0, 6, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <svg viewBox="0 0 24 24">
          <rect x="6" y="2" width="12" height="20" rx="2" />
          <path d="M11 18h2" />
        </svg>
      </motion.div>

      {/* Password stars */}
      <motion.div
        className="floating-icon stars-icon"
        animate={{
          y: [0, 10, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.8,
        }}
      >
        ★ ★ ★ ★
      </motion.div>

      {/* Main lock card */}
      <motion.div
        className="lock-card"
        initial={{ opacity: 0, scale: 0.7, y: 40 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -12, 0],
        }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 0.8, ease: "easeOut" },
          y: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          },
        }}
      >
        <svg className="main-lock" viewBox="0 0 100 110" fill="none">
          <defs>
            <linearGradient
              id="lockGradient"
              x1="0"
              y1="0"
              x2="100"
              y2="110"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#C4A5FF" />
              <stop offset="1" stopColor="#7225D9" />
            </linearGradient>
          </defs>

          <path
            d="M25 42V28C25 13 36 5 50 5S75 13 75 28V42"
            stroke="url(#lockGradient)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          <rect
            x="12"
            y="38"
            width="76"
            height="65"
            rx="14"
            fill="url(#lockGradient)"
          />

          <circle cx="50" cy="66" r="8" fill="#170D2D" />

          <path
            d="M50 72V83"
            stroke="#170D2D"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
