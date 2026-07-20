"use client";

import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function InitiativesSection() {
  const setCursorType = useStore((state) => state.setCursorType);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  } as const;

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 15,
      },
    },
  } as const;

  return (
    <section
      id="initiatives"
      className="py-24 sm:py-32 px-6 sm:px-16 md:px-24 lg:px-40 relative z-10"
    >
      {/* Two-column layout */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-start gap-16 md:gap-24">

        {/* LEFT — sticky heading */}
        <div className="md:w-[40%] md:sticky md:top-32 shrink-0">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-space-grotesk text-[40px] sm:text-[5vw] md:text-[64px] font-bold tracking-[-0.03em] leading-[1.05] text-white"
          >
            Our
            <br />
            Initiatives
          </motion.h2>
        </div>

        {/* RIGHT — Cards list */}
        <div className="md:w-[60%] w-full flex flex-col gap-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-6"
          >
            {/* Initiative Card */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="initiative-card group relative bg-white/[0.03] border border-glass-border backdrop-blur-3xl rounded-[20px] p-6 sm:p-10 overflow-hidden transition-all duration-300 hover:border-violet/40 hover:bg-white/[0.05]"
              onMouseEnter={() => setCursorType("hover")}
              onMouseLeave={() => setCursorType("default")}
            >
              {/* Glow effect */}
              <div
                className="absolute top-[-60px] right-[-60px] w-[200px] h-[200px] bg-[radial-gradient(circle,rgba(123,97,255,0.2)_0%,transparent_70%)] rounded-full blur-[30px] pointer-events-none z-0"
                aria-hidden="true"
              />
              {/* Card inner gradient overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-violet/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[20px] z-0"
                aria-hidden="true"
              />

              <div className="relative z-10">
                {/* Logo Image */}
                <div className="relative w-24 h-24 overflow-hidden mb-0">
                  <Image
                    src="/logoAnshapps.png"
                    alt="ANSH Apps Logo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>

                {/* Title */}
                <h3 className="font-space-grotesk text-[22px] font-semibold tracking-[-0.02em] text-white mb-3">
                  ANSH Apps
                </h3>

                {/* Description */}
                <p className="font-inter text-[15px] font-light leading-[1.7] text-white/60">
                  Building simple, powerful, and affordable software for startups,
                  businesses, and modern teams across Bharat and beyond.
                </p>

                {/* Link */}
                <motion.a
                  href="https://anshapps.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-6 font-space-grotesk text-[13px] font-medium text-violet tracking-wide decoration-0 group/link"
                  initial={{ opacity: 0.7, y: 0 }}
                  whileHover={{ x: 3 }}
                  animate={{
                    opacity: 1,
                  }}
                >
                  anshapps.com
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-200 group-hover/link:translate-x-1" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* More note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-inter text-[13px] font-light text-white/30 flex items-center gap-2.5 tracking-wide select-none"
          >
            <span className="block w-5 h-[1px] bg-white/30" />
            More initiatives will be revealed over time.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
