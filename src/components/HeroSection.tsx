"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";

interface StatusData {
  launchStatus: string;
  eyebrow: string;
  welcome: string;
  tagline: string;
  companyNote: string;
}

export default function HeroSection() {
  const setCursorType = useStore((state) => state.setCursorType);

  const { data, isLoading } = useQuery<StatusData>({
    queryKey: ["status"],
    queryFn: async () => {
      const res = await fetch("/api/status");
      if (!res.ok) throw new Error("Failed to fetch status");
      return res.json();
    },
  });

  // Default values to render in case of load or fallback
  const eyebrow = data?.eyebrow ?? "Est. 2025 · Future Technology";
  const welcome = data?.welcome ?? "Welcome to the Future";
  const tagline = data?.tagline ?? "Crafting the Future, Bit by Bit.";
  const companyNote = data?.companyNote ?? "A next-generation technology company currently being built.";
  const launchStatus = data?.launchStatus ?? "Launching in the Future";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
      },
    },
  } as const;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center p-8 overflow-hidden z-10"
    >
      {/* Skeleton / Initial loading state overlay */}
      {isLoading ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-20">
          <div className="w-48 h-4 bg-white/10 rounded animate-pulse mb-8" />
          <div className="w-80 h-24 bg-white/10 rounded animate-pulse mb-8" />
          <div className="w-64 h-6 bg-white/10 rounded animate-pulse mb-4" />
          <div className="w-96 h-4 bg-white/10 rounded animate-pulse mb-12" />
          <div className="w-40 h-10 bg-white/10 rounded-full animate-pulse" />
        </div>
      ) : null}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center max-w-4xl"
      >
        {/* Wordmark — Michroma, big, spaced, gradient */}
        <motion.div
          variants={itemVariants}
          className="relative select-none flex items-center justify-center mb-4 w-full px-4"
        >
          {/* Glow bloom behind wordmark */}
          <div
            className="absolute inset-0 pointer-events-none z-0 blur-[60px] opacity-35 flex items-center justify-center"
            aria-hidden="true"
          >
            <span
              style={{
                fontFamily: "var(--font-michroma), sans-serif",
                fontSize: "clamp(32px, 12vw, 190px)",
                fontWeight: 400,
                letterSpacing: "0.08em",
                lineHeight: 1,
                color: "#7B61FF",
              }}
            >
              DOMRAX
            </span>
          </div>

          {/* Main wordmark */}
          <h1
            className="relative z-10 flex items-center leading-none"
            aria-label="DOMRAX"
          >
            <span
              style={{
                fontFamily: "var(--font-michroma), sans-serif",
                fontSize: "clamp(32px, 12vw, 190px)",
                fontWeight: 400,
                lineHeight: 1,
                letterSpacing: "0.08em",
                background: "linear-gradient(135deg, #ffffff 0%, #c0b8ff 45%, #7B61FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              DOMRAX
            </span>
          </h1>
        </motion.div>

        {/* Welcome */}
        <motion.p
          variants={itemVariants}
          className="font-space-grotesk text-[18px] sm:text-[3vw] md:text-[28px] font-light text-white/60 mt-8 tracking-wide"
        >
          {welcome}
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="font-inter text-[14px] sm:text-[2vw] md:text-[18px] font-light text-white/30 mt-4 tracking-widest"
        >
          {tagline}
        </motion.p>

        {/* Status */}
        <motion.div
          variants={itemVariants}
          className="mt-14 flex flex-col items-center gap-4"
        >
          <p className="font-inter text-[13px] font-light text-white/30 tracking-[0.06em]">
            {companyNote}
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-2.5"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/30 font-space-grotesk select-none">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-violet to-transparent animate-scroll-drop" />
      </motion.div>
    </section>
  );
}
