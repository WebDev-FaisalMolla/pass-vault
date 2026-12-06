"use client";

import {
  ArrowRightIcon,
  FolderLockIcon,
  ListIcon,
  XIcon,
  HouseIcon,
  StarIcon,
  ShieldCheckIcon,
  TagIcon,
  QuestionIcon,
} from "@phosphor-icons/react";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const navs = [
  { name: "Home", icon: HouseIcon },
  { name: "Features", icon: StarIcon },
  { name: "Security", icon: ShieldCheckIcon },
  { name: "Pricing", icon: TagIcon },
  { name: "FAQ", icon: QuestionIcon },
];

export default function Navbar() {
  const [isSelected, setIsSelected] = useState("Home");
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (nav: string) => {
    setIsSelected(nav);
    setIsOpen(false);
  };

  const arrowVariants = {
    initial: { x: 0 },
    hover: { x: 5 },
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative z-50 flex w-[92%] max-w-7xl mx-auto mt-5 md:mt-8 py-3.5 px-5 md:px-8 items-center justify-between rounded-full border border-[#5000B8]/20 bg-black space"
    >
      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="sm:flex items-center shrink-0 hidden gap-2.5 poppins"
      >
        <FolderLockIcon size={30} weight="duotone" className="text-[#9D00FF]" />

        <span className="text-lg font-semibold text-white tracking-tight">
          Pass<span className="text-[#9D00FF]">Vault</span>
        </span>
      </motion.div>

      {/* Desktop Navigation */}
      <motion.ul
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.1,
              delayChildren: 0.2,
            },
          },
        }}
        className="hidden lg:flex items-center gap-6 xl:gap-8"
      >
        {navs.map((nav) => (
          <motion.li
            key={nav.name}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
            onClick={() => handleNavClick(nav.name)}
            whileTap={{ scale: 0.96 }}
            className={`relative cursor-pointer px-3 py-3 text-sm xl:text-base transition-colors ${
              isSelected === nav.name
                ? "text-[#9D00FF] font-semibold"
                : "text-gray-500 hover:text-white"
            }`}
          >
            {nav.name}

            {isSelected === nav.name && (
              <motion.span
                layoutId="active-nav"
                className="absolute -bottom-3.5 left-0 w-full h-0.75 bg-linear-to-r from-[#9D00FF] to-[#5000B8]"
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 30,
                }}
              />
            )}
          </motion.li>
        ))}
      </motion.ul>

      {/* Desktop CTA */}
      <motion.button
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        whileTap={{ scale: 0.96 }}
        className="hidden lg:flex gap-2 items-center bg-linear-to-br from-[#9D00FF] to-[#5000B8] text-white text-sm py-2.5 px-5 rounded-full cursor-pointer"
      >
        Get Started
        <motion.span
          initial="initial"
          whileHover="hover"
          variants={arrowVariants}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <ArrowRightIcon size={18} />
        </motion.span>
      </motion.button>

      {/* Mobile Controls */}
      <div className="flex lg:hidden items-center justify-between w-full sm:px-3">
        {/* Mobile Logo + Brand */}
        <div className="flex items-center gap-2.5 poppins">
          <FolderLockIcon
            size={30}
            weight="duotone"
            className="text-[#9D00FF]"
          />

          <span className="text-lg font-semibold text-white tracking-tight">
            Pass<span className="text-[#9D00FF]">Vault</span>
          </span>
        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex items-center justify-center w-10 h-10 rounded-full border border-[#9d00ff]/30 bg-white/3 text-white hover:border-[#5000B8]/50 transition-colors"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
              transition={{ duration: 0.15 }}
            >
              {isOpen ? (
                <XIcon size={22} className="text-white/70" />
              ) : (
                <ListIcon size={22} className="text-white/70" />
              )}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="absolute top-[calc(100%+12px)] left-0 w-full p-5 sm:p-6 rounded-[28px] border border-[#5000B8]/25 bg-[#08060D] shadow-[0_15px_50px_rgba(0,0,0,0.5)] lg:hidden flex flex-col gap-2"
          >
            {/* Menu Header */}
            <span className="text-[10px] uppercase tracking-[2px] text-gray-600">
              Navigation
            </span>

            {/* Navigation Links */}
            <ul className="flex flex-col gap-1.5">
              {navs.map((nav) => {
                const Icon = nav.icon;
                const active = isSelected === nav.name;

                return (
                  <motion.li
                    key={nav.name}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavClick(nav.name)}
                    className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl cursor-pointer transition-colors ${
                      active
                        ? "bg-[#5000B8]/15 text-[#B65CFF]"
                        : "text-gray-400 hover:bg-white/4 hover:text-white"
                    }`}
                  >
                    <Icon size={23} weight={active ? "fill" : "regular"} />

                    <span className="text-[15px] font-medium">{nav.name}</span>

                    {active && (
                      <motion.span
                        layoutId="mobile-active"
                        className="ml-auto w-1.5 h-1.5 rounded-full bg-[#9D00FF]"
                      />
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
