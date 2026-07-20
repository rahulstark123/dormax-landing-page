"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import CustomCursor from "@/components/CustomCursor";
import StarCanvas from "@/components/StarCanvas";
import HeroSection from "@/components/HeroSection";
import WhySection from "@/components/WhySection";
import InitiativesSection from "@/components/InitiativesSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-violet to-blue origin-left z-[1000]"
        style={{ scaleX }}
      />

      {/* Premium Visual Elements */}
      <CustomCursor />
      <div className="noise" />
      <StarCanvas />

      {/* Ambient Pulsing Glows */}
      <div
        className="fixed rounded-full pointer-events-none z-1 filter blur-[120px] opacity-[0.18] animate-ambient-pulse w-[600px] h-[600px] bg-violet -top-[200px] -left-[100px]"
        aria-hidden="true"
      />
      <div
        className="fixed rounded-full pointer-events-none z-1 filter blur-[120px] opacity-[0.18] animate-ambient-pulse w-[500px] h-[500px] bg-blue -bottom-[100px] -right-[100px] [animation-delay:-3s]"
        aria-hidden="true"
      />
      <div
        className="fixed rounded-full pointer-events-none z-1 filter blur-[120px] opacity-[0.08] animate-ambient-pulse w-[400px] h-[400px] bg-purple top-[40%] left-[40%] [animation-delay:-6s]"
        aria-hidden="true"
      />

      {/* Main Content Sections */}
      <main className="relative z-10 select-none">
        <HeroSection />
        <WhySection />
        <InitiativesSection />
        <FooterSection />
      </main>
    </>
  );
}
