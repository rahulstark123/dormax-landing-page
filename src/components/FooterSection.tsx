"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function FooterSection() {
  const fillVariants = {
    hidden: { clipPath: "inset(0 100% 0 0)" },
    visible: {
      clipPath: "inset(0 0% 0 0)",
      transition: {
        duration: 1.5,
        ease: [0.16, 1, 0.3, 1] as const,
        delay: 0.2,
      },
    },
  };

  const revealVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="footer"
      className="min-h-screen flex flex-col items-center justify-center text-center py-16 px-6 relative overflow-hidden z-10"
    >
      {/* Large 3D Revolving Earth (Right Side overlapping edge) */}
      <motion.div
        className="absolute right-[-100px] sm:right-[-220px] md:right-[-320px] lg:right-[-380px] top-[78%] -translate-y-1/2 w-64 h-64 sm:w-[420px] sm:h-[420px] md:w-[600px] md:h-[600px] lg:w-[720px] lg:h-[720px] pointer-events-none select-none z-0"
        animate={{
          y: ["-50%", "-52%", "-50%"],
        }}
        style={{ top: "78%", y: "-50%" }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Planet Sphere Mask with outer blue atmospheric glow */}
        <div className="relative w-full h-full rounded-full overflow-hidden shadow-[0_0_80px_4px_rgba(59,130,246,0.22),inset_0_0_40px_rgba(59,130,246,0.15)] bg-[#030712]">
          {/* Earth Moving Map Texture */}
          <div
            className="absolute inset-0 bg-repeat-x animate-planet-spin opacity-85"
            style={{
              backgroundImage: "url('/earth_texture.png')",
              backgroundSize: "cover",
              animationDuration: "60s",
            }}
          />
          {/* Spherical Shadow Overlay (creates 3D globe depth, light source from top-left) */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,transparent_30%,rgba(0,0,0,0.95)_85%)]" />
          {/* Blue atmospheric rim highlight on the lit side */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(96,165,250,0.2)_0%,transparent_50%)]" />
        </div>
      </motion.div>

      {/* Background Glow */}
      <div
        className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse,rgba(123,97,255,0.12)_0%,transparent_70%)] blur-3xl pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* COMING SOON Text Reveal */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="relative inline-block"
        >
          {/* Outline Text */}
          <div
            className="font-space-grotesk text-[48px] sm:text-[12vw] md:text-[160px] font-bold tracking-[-0.04em] leading-none text-transparent select-none"
            style={{
              WebkitTextStroke: "1px rgba(255,255,255,0.12)",
            }}
          >
            COMING SOON
          </div>

          {/* Filled Text Overlay */}
          <motion.div
            variants={fillVariants}
            className="absolute inset-0 font-space-grotesk text-[48px] sm:text-[12vw] md:text-[160px] font-bold tracking-[-0.04em] leading-none select-none bg-gradient-to-br from-violet via-blue to-purple bg-clip-text text-transparent"
            style={{
              WebkitTextStroke: "0px",
            }}
            aria-hidden="true"
          >
            COMING SOON
          </motion.div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-inter text-[16px] sm:text-[2vw] md:text-[20px] font-light text-white/30 tracking-widest mt-8"
        >
          The journey has just begun.
        </motion.p>

        {/* Vertical Divider */}
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-white/15 to-transparent my-16" />

        {/* Copyright */}
        <motion.p
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-space-grotesk text-[12px] font-medium tracking-[0.25em] uppercase text-white/30"
        >
          © <span className="text-white/60 font-semibold">DOMRAX</span>
        </motion.p>
      </div>
    </section>
  );
}
