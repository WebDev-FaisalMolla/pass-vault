"use client";

import {
  FolderLockIcon,
  ListIcon,
  XIcon,
  HouseIcon,
  StarIcon,
  ShieldCheckIcon,
  TagIcon,
  QuestionIcon,
  SignInIcon,
} from "@phosphor-icons/react";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PrimaryBtn from "../PrimaryBtn";

const navs = [
  { name: "Home", href: "#home", icon: HouseIcon },
  { name: "Features", href: "#features", icon: StarIcon },
  { name: "Security", href: "#security", icon: ShieldCheckIcon },
  { name: "Pricing", href: "#pricing", icon: TagIcon },
  { name: "FAQ", href: "#faq", icon: QuestionIcon },
];

export default function Navbar() {
  const [isSelected, setIsSelected] = useState("Home");
  const [isOpen, setIsOpen] = useState(false);

  // Smooth scroll navigation
  const handleNavClick = (nav: (typeof navs)[number]) => {
    const section = document.querySelector(nav.href);

    setIsSelected(nav.name);
    setIsOpen(false);

    if (!section) return;

    window.history.replaceState(null, "", nav.href);

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Automatically detect active section
  useEffect(() => {
    const sections = navs
      .map((nav) => ({
        name: nav.name,
        element: document.querySelector(nav.href),
      }))
      .filter(
        (item): item is { name: string; element: Element } =>
          item.element !== null,
      );

    if (!sections.length) return;

    let ticking = false;

    const updateActiveSection = () => {
      ticking = false;

      // At the bottom of the page, activate the last section.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

      if (atBottom) {
        const lastSection = sections[sections.length - 1];
        setIsSelected(lastSection.name);
        return;
      }

      // Find the last section that has crossed the navbar threshold.
      const threshold = 125;

      let activeSection = sections[0];

      for (const section of sections) {
        const top = section.element.getBoundingClientRect().top;

        if (top <= threshold) {
          activeSection = section;
        } else {
          break;
        }
      }

      setIsSelected(activeSection.name);
    };

    const requestUpdate = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    // IntersectionObserver for section changes
    const observer = new IntersectionObserver(
      () => {
        requestUpdate();
      },
      {
        root: null,
        rootMargin: "-100px 0px -55% 0px",
        threshold: 0,
      },
    );

    sections.forEach(({ element }) => observer.observe(element));

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    // Set correct active section on initial load
    requestUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-1/2 z-50 flex w-[92%] max-w-7xl -translate-x-1/2 items-center justify-between rounded-full border border-[#5000B8]/25 bg-[#08060D]/80 px-5 py-3.5 shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-xl md:top-6 md:px-8"
    >
      {/* Logo */}
      <motion.a
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          handleNavClick(navs[0]);
        }}
        whileHover={{ scale: 1.05 }}
        className="hidden shrink-0 items-center gap-2.5 sm:flex poppins"
      >
        <FolderLockIcon size={30} weight="duotone" className="text-[#9D00FF]" />

        <span className="text-lg font-bold tracking-tight text-white">
          Pass<span className="text-[#9D00FF]">Vault</span>
        </span>
      </motion.a>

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
        className="hidden items-center gap-6 lg:flex xl:gap-8"
      >
        {navs.map((nav) => (
          <motion.li
            key={nav.name}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
            whileTap={{ scale: 0.96 }}
            className="relative"
          >
            <button
              type="button"
              onClick={() => handleNavClick(nav)}
              aria-current={isSelected === nav.name ? "location" : undefined}
              className={`relative cursor-pointer px-3 py-3 text-sm transition-colors xl:text-base space ${
                isSelected === nav.name
                  ? "font-semibold text-[#9D00FF]"
                  : "text-gray-500 hover:text-white"
              }`}
            >
              {nav.name}

              {isSelected === nav.name && (
                <motion.span
                  layoutId="active-nav"
                  className="absolute -bottom-3.5 left-0 h-0.75 w-full bg-linear-to-r from-[#9D00FF] to-[#5000B8]"
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30,
                  }}
                />
              )}
            </button>
          </motion.li>
        ))}
      </motion.ul>

      {/* Desktop CTA */}
      <PrimaryBtn
        text="Login"
        onClick={() => {}}
        icon={SignInIcon}
        additionalClasses="hidden lg:flex"
      />

      {/* Mobile Controls */}
      <div className="flex w-full items-center justify-between sm:px-3 lg:hidden">
        {/* Mobile Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick(navs[0]);
          }}
          className="flex items-center gap-2.5 poppins"
        >
          <FolderLockIcon
            size={30}
            weight="duotone"
            className="text-[#9D00FF]"
          />

          <span className="text-lg font-bold tracking-tight text-white">
            Pass<span className="text-[#9D00FF]">Vault</span>
          </span>
        </a>

        {/* Hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#9d00ff]/30 bg-white/3 text-white transition-colors hover:border-[#5000B8]/50"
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
            className="absolute left-0 top-[calc(100%+12px)] flex w-full flex-col gap-2 rounded-[28px] border border-[#5000B8]/25 bg-[#08060D] p-5 shadow-[0_15px_50px_rgba(0,0,0,0.5)] sm:p-6 lg:hidden"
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
                  <motion.li key={nav.name} whileTap={{ scale: 0.98 }}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(nav)}
                      aria-current={active ? "location" : undefined}
                      className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-colors ${
                        active
                          ? "bg-[#5000B8]/15 text-[#B65CFF]"
                          : "text-gray-400 hover:bg-white/4 hover:text-white"
                      }`}
                    >
                      <Icon size={23} weight={active ? "fill" : "regular"} />

                      <span className="text-[15px] font-medium space">
                        {nav.name}
                      </span>

                      {active && (
                        <motion.span
                          layoutId="mobile-active"
                          className="ml-auto h-1.5 w-1.5 rounded-full bg-[#9D00FF]"
                        />
                      )}
                    </button>
                  </motion.li>
                );
              })}
            </ul>

            {/* Mobile Login */}
            <div className="mt-2 border-t border-white/5 pt-4">
              <PrimaryBtn
                text="Login"
                onClick={() => setIsOpen(false)}
                icon={SignInIcon}
                additionalClasses="w-full justify-center"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
