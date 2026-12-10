"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRightIcon,
  CheckIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  SparkleIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react";

import Badge from "./Badge";

const plans = [
  {
    name: "Free",
    subtitle: "Perfect for individuals",
    price: "$0",
    period: "/ month",
    features: [
      "Store up to 50 passwords",
      "Basic security features",
      "Cross-device sync",
    ],
    button: "Get Started",
    icon: ShieldCheckIcon,
    popular: false,
  },
  {
    name: "Pro",
    subtitle: "For power users",
    price: "$2.99",
    period: "/ month",
    features: [
      "Unlimited passwords",
      "Advanced security tools",
      "Priority support",
    ],
    button: "Start Pro Trial",
    icon: SparkleIcon,
    popular: true,
  },
  {
    name: "Enterprise",
    subtitle: "For teams & businesses",
    price: "$9.99",
    period: "/ user/month",
    features: ["Team management", "Advanced policies", "Dedicated support"],
    button: "Contact Sales",
    icon: UsersThreeIcon,
    popular: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Pricing() {
  const [activePlan, setActivePlan] = useState(1);

  const PricingCard = ({ plan }: { plan: (typeof plans)[number] }) => {
    const PlanIcon = plan.icon;

    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className={`group relative flex min-h-0 flex-col rounded-2xl border p-5 transition-colors duration-300 sm:min-h-86.25 sm:p-7 ${
          plan.popular
            ? "border-purple-600/80 bg-linear-to-br from-purple-950/70 via-[#180729] to-[#0b0613] shadow-[0_0_45px_rgba(126,34,206,0.12)]"
            : "border-[#292333] bg-linear-to-br from-[#100e18] to-[#08070f] hover:border-purple-500/50"
        }`}
      >
        {/* Popular Badge */}
        {plan.popular && (
          <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-linear-to-r from-purple-500 to-violet-700 px-5 py-1.5 text-[11px] font-bold shadow-[0_0_25px_rgba(147,51,234,0.35)] sm:px-8 sm:text-xs space">
            <SparkleIcon size={13} weight="fill" />
            Most Popular
          </div>
        )}

        {/* Plan Heading */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold tracking-tight sm:text-2xl poppins">
              {plan.name}
            </h3>

            <p className="mt-1 text-xs text-gray-400 sm:text-sm space">
              {plan.subtitle}
            </p>
          </div>

          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border sm:h-11 sm:w-11 ${
              plan.popular
                ? "border-purple-400/20 bg-purple-500/15 text-purple-300"
                : "border-white/6 bg-white/4 text-gray-400"
            }`}
          >
            <PlanIcon size={22} weight="duotone" />
          </div>
        </div>

        {/* Price */}
        <div className="mb-6 mt-6 flex items-baseline gap-2 sm:mb-8">
          <span className="text-3xl font-bold tracking-tight sm:text-4xl poppins">
            {plan.price}
          </span>

          <span className="text-xs text-gray-400 sm:text-sm space">
            {plan.period}
          </span>
        </div>

        {/* Divider */}
        <div className="mb-5 h-px w-full bg-white/[0.07] sm:mb-6" />

        {/* Features */}
        <ul className="mb-7 space-y-4 sm:mb-8">
          {plan.features.map((feature, index) => (
            <motion.li
              key={feature}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.35,
                delay: 0.1 + index * 0.08,
              }}
              className="flex items-center gap-3 text-xs text-gray-300 sm:gap-3.5 sm:text-sm space"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-fuchsia-500/10">
                <CheckIcon
                  size={14}
                  weight="bold"
                  className="text-fuchsia-400"
                />
              </span>

              {feature}
            </motion.li>
          ))}
        </ul>

        {/* CTA */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          className={`group/button mt-auto flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition-all duration-300 space ${
            plan.popular
              ? "border-transparent bg-linear-to-r from-purple-600 to-violet-700 shadow-lg shadow-purple-600/20 hover:from-purple-500 hover:to-violet-600 hover:shadow-purple-600/40"
              : "border-[#30283e] bg-transparent hover:border-purple-500/70 hover:bg-purple-500/8"
          }`}
        >
          {plan.button}

          <ArrowRightIcon
            size={16}
            weight="bold"
            className="transition-transform duration-300 group-hover/button:translate-x-1"
          />
        </motion.button>
      </motion.div>
    );
  };

  return (
    <section
      id="pricing"
      className="relative isolate overflow-hidden bg-[#05040b] px-4 py-16 text-white sm:px-8 sm:py-20 lg:px-16 lg:py-24"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-700/8 blur-[120px] sm:h-125 sm:w-125 sm:blur-[150px]" />

        <div className="absolute -right-40 top-1/3 h-80 w-80 rounded-full bg-violet-700/6 blur-[110px] sm:h-100 sm:w-100 sm:blur-[130px]" />

        <div className="absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-fuchsia-700/5 blur-[110px] sm:h-87.5 sm:w-87.5 sm:blur-[130px]" />
      </div>

      <div className="mx-auto max-w-355">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="mb-9 text-center sm:mb-14"
        >
          <Badge text="Simple Pricing" icon={CreditCardIcon} weight="regular" />

          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl lg:text-[42px] poppins">
            Flexible plans for{" "}
            <span className="bg-linear-to-r from-purple-300 via-fuchsia-400 to-purple-500 bg-clip-text text-transparent">
              every need.
            </span>
          </h2>

          <p className="mt-3 text-xs text-gray-400 sm:mt-4 sm:text-base space">
            Start free. Upgrade anytime.
          </p>
        </motion.div>

        {/* Mobile Plan Selector */}
        <div className="mb-7 md:hidden">
          <div className="mx-auto flex max-w-md items-center gap-1 rounded-xl border border-[#292333] bg-[#100e18] p-1">
            {plans.map((plan, index) => (
              <button
                key={plan.name}
                type="button"
                onClick={() => setActivePlan(index)}
                aria-pressed={activePlan === index}
                className={`relative flex-1 rounded-lg px-2 py-3 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                  activePlan === index
                    ? "bg-linear-to-r from-purple-600 to-violet-700 text-white shadow-lg shadow-purple-600/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {plan.name}

                {plan.popular && (
                  <span
                    className={`absolute -right-1 -top-1 h-2 w-2 rounded-full ${
                      activePlan === index ? "bg-fuchsia-200" : "bg-purple-400"
                    }`}
                  />
                )}
              </button>
            ))}
          </div>

          <p className="mt-3 text-center text-[11px] text-gray-500">
            Select a plan to explore its features
          </p>
        </div>

        {/* Mobile Pricing Card */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <PricingCard
              key={plans[activePlan].name}
              plan={plans[activePlan]}
            />
          </AnimatePresence>
        </div>

        {/* Desktop Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="hidden grid-cols-1 gap-7 md:grid md:grid-cols-2 xl:grid-cols-3"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              whileHover={{
                y: -7,
                transition: { duration: 0.25 },
              }}
            >
              <PricingCard plan={plan} />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center text-[11px] text-gray-500 sm:mt-10 sm:text-xs space"
        >
          All plans include secure encryption and reliable cloud protection.
        </motion.p>
      </div>
    </section>
  );
}
