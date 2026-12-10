"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRightIcon,
  PlusIcon,
  MinusIcon,
  ShieldCheckIcon,
  LockKeyIcon,
  HeadsetIcon,
} from "@phosphor-icons/react";

const faqs = [
  {
    question: "How secure are my passwords?",
    answer:
      "Your passwords are protected using strong encryption and security-focused architecture. We prioritize your privacy and work to keep your sensitive information safe.",
  },
  {
    question: "Can I access my passwords across devices?",
    answer:
      "Yes! You can sync your saved passwords across supported devices, making it easy to access your credentials whenever you need them.",
  },
  {
    question: "What is included in the Free plan?",
    answer:
      "The Free plan includes storage for up to 50 passwords, basic security features, and cross-device sync. It's a great way to get started.",
  },
  {
    question: "What do I get with the Pro plan?",
    answer:
      "The Pro plan includes unlimited password storage, advanced security tools, and priority support for users who want more control and convenience.",
  },
  {
    question: "Can I upgrade or downgrade my plan anytime?",
    answer:
      "Absolutely! You can change your subscription as your needs evolve. Choose the plan that works best for you.",
  },
  {
    question: "Is there a plan for teams and businesses?",
    answer:
      "Yes! Our Enterprise plan is designed for teams and businesses. It includes team management, advanced policies, and dedicated support.",
  },
  {
    question: "What happens if I forget my master password?",
    answer:
      "Account recovery depends on the recovery options supported by your service. We recommend configuring available recovery methods before you need them.",
  },
  {
    question: "How can I contact support?",
    answer:
      "You can contact our support team for assistance. Pro members receive priority support, while Enterprise customers get dedicated support.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative isolate overflow-hidden bg-[#05040b] px-4 py-14 text-white sm:px-8 sm:py-24 lg:px-16 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-72 w-72 rounded-full bg-purple-700/8 blur-[110px] sm:-right-48 sm:top-20 sm:h-100 sm:w-100 sm:blur-[150px]" />

      <div className="mx-auto max-w-355">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center gap-3 sm:mb-16"
        >
          <span className="h-px w-7 bg-purple-500 sm:w-8" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-300 sm:text-[11px] sm:tracking-[0.25em] space">
            Frequently Asked Questions
          </span>
        </motion.div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col lg:sticky lg:top-28 lg:h-fit"
          >
            <h2 className="max-w-lg text-[2.45rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl poppins">
              Questions?
              <br />
              <span className="bg-linear-to-r from-purple-300 via-fuchsia-400 to-purple-500 bg-clip-text text-transparent">
                We've got answers.
              </span>
            </h2>

            <p className="mt-4 max-w-md text-[13px] leading-6 text-gray-400 sm:mt-6 sm:text-base space">
              Everything you need to know about your passwords, account
              security, subscriptions, and keeping your digital life protected.
            </p>

            {/* Security Highlight */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-purple-500/15 bg-purple-500/4.5 p-4 sm:mt-9 sm:gap-4 sm:rounded-none sm:border-0 sm:border-l sm:border-purple-500/40 sm:bg-transparent sm:py-2 sm:pl-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 sm:h-auto sm:w-auto sm:bg-transparent">
                <ShieldCheckIcon
                  size={24}
                  weight="duotone"
                  className="text-purple-300"
                />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-200 poppins">
                  Your security comes first.
                </h3>
                <p className="mt-1 text-xs leading-5 text-gray-500 space">
                  We're committed to making password management simple, secure,
                  and convenient.
                </p>
              </div>
            </div>

            {/* Contact Card */}
            <a
              href="mailto:support@example.com"
              className="group mt-4 flex w-full items-center justify-between rounded-2xl border border-white/8 bg-white/[0.035] p-4 transition-all duration-300 hover:border-purple-500/30 hover:bg-purple-500/4 sm:mt-10 sm:max-w-sm sm:p-5"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-300">
                  <HeadsetIcon size={23} weight="duotone" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white poppins">
                    Still need help?
                  </p>
                  <p className="mt-1 text-xs text-gray-500 space">
                    Talk to our support team
                  </p>
                </div>
              </div>

              <ArrowUpRightIcon
                size={20}
                className="text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-300"
              />
            </a>
          </motion.div>

          {/* Right FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            className="min-w-0"
          >
            {/* Accordion Header */}
            <div className="mb-4 flex items-center justify-between sm:mb-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500 sm:text-[11px] poppins">
                Common questions
              </span>

              <span className="rounded-full border border-white/[0.07] bg-white/[0.035] px-3 py-1 text-[10px] text-gray-500 sm:text-xs space">
                {String(faqs.length).padStart(2, "0")} answers
              </span>
            </div>

            <div className="border-t border-white/9">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={faq.question}
                    className={`border-b border-white/9 transition-colors duration-300 ${
                      isOpen ? "bg-purple-500/2.5" : ""
                    } px-4`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      className="group flex min-h-17 w-full cursor-pointer items-center gap-3 px-2 py-4 text-left transition-colors sm:min-h-0 sm:items-start sm:gap-6 sm:px-0 sm:py-6"
                    >
                      {/* Number */}
                      <span
                        className={`w-5 shrink-0 pt-0.5 text-[10px] font-medium tabular-nums transition-colors duration-300 sm:w-auto sm:text-xs space ${
                          isOpen
                            ? "text-purple-300"
                            : "text-gray-600 group-hover:text-gray-400"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* Question */}
                      <span
                        className={`flex-1 text-[13px] font-semibold leading-[1.6] transition-colors duration-300 sm:text-base sm:leading-6 space ${
                          isOpen
                            ? "text-white"
                            : "text-gray-300 group-hover:text-white"
                        }`}
                      >
                        {faq.question}
                      </span>

                      {/* Icon */}
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 sm:mt-0.5 sm:h-7 sm:w-7 ${
                          isOpen
                            ? "bg-purple-500/15 text-purple-300"
                            : "bg-white/4 text-gray-500 group-hover:bg-purple-500/10 group-hover:text-purple-300"
                        }`}
                      >
                        {isOpen ? (
                          <MinusIcon size={15} weight="bold" />
                        ) : (
                          <PlusIcon size={15} weight="bold" />
                        )}
                      </span>
                    </button>

                    {/* Answer */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-answer-${index}`}
                          key="answer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: {
                              duration: 0.35,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: { duration: 0.25 },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pl-10 pr-5 sm:pb-6 sm:pl-12 sm:pr-12">
                            <p className="max-w-xl text-[13px] leading-[1.85] text-gray-400 sm:text-sm sm:leading-7 poppins">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Bottom Note */}
            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-white/5 bg-white/2 py-3 text-[10px] text-gray-500 sm:mt-6 sm:justify-start sm:border-0 sm:bg-transparent sm:py-0 sm:text-xs space">
              <LockKeyIcon
                size={15}
                weight="duotone"
                className="text-purple-400"
              />
              Your privacy and security matter to us.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
