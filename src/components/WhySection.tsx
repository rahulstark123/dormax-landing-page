"use client";

import { motion } from "framer-motion";

export default function WhySection() {
  const revealVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 15,
        duration: 0.8,
      },
    },
  } as const;

  return (
    <section
      id="why"
      className="min-h-screen flex items-center py-24 sm:py-32 px-6 sm:px-16 md:px-24 lg:px-40 relative overflow-hidden z-10"
    >
      {/* Background Glow */}
      <div
        className="absolute w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(123,97,255,0.15)_0%,transparent_70%)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none rounded-full blur-3xl z-0"
        aria-hidden="true"
      />

      {/* Two-column layout */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-center gap-16 md:gap-24">

        {/* LEFT — sticky heading */}
        <div className="md:w-[40%] md:sticky md:top-32 shrink-0">
          {/* Heading */}
          <motion.h2
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="font-space-grotesk text-[40px] sm:text-[5vw] md:text-[64px] font-bold leading-[1.05] tracking-[-0.03em] text-white"
          >
            Why
            <br />
            <span className="bg-gradient-to-r from-violet to-blue bg-clip-text text-transparent">
              DOMRAX
            </span>
            <br />
            Exists
          </motion.h2>
        </div>

        {/* RIGHT — description */}
        <div className="md:w-[60%] flex flex-col gap-7 font-inter text-[15px] sm:text-[1.8vw] md:text-[18px] font-light leading-[1.85] text-white/60">
          <motion.p
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Technology is evolving faster than ever, yet many of the world&apos;s
            biggest challenges remain unsolved.
          </motion.p>

          <motion.p
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            DOMRAX exists to build meaningful technology that empowers people,
            businesses, and future generations. We believe innovation should
            simplify life, unlock human potential, and shape a better tomorrow.
          </motion.p>

          <motion.p
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Today, this vision begins with software. Tomorrow, it could extend to
            AI, cloud computing, robotics, digital infrastructure, and technologies
            yet to be imagined.
          </motion.p>

          <motion.p
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="font-space-grotesk text-[18px] sm:text-[2.2vw] md:text-[24px] font-medium text-white leading-[1.4] tracking-[-0.01em] mt-2"
          >
            DOMRAX is not just building products.
            <br />
            It is building the future.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
