"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useStore } from "@/store/useStore";

export default function CustomCursor() {
  const cursorType = useStore((state) => state.cursorType);
  const [isMounted, setIsMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Position coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for the ring to lag behind
  const ringX = useSpring(mouseX, { damping: 30, stiffness: 220, mass: 0.8 });
  const ringY = useSpring(mouseY, { damping: 30, stiffness: 220, mass: 0.8 });

  // Direct springs for the dot to make it responsive
  const dotX = useSpring(mouseX, { damping: 45, stiffness: 450 });
  const dotY = useSpring(mouseY, { damping: 45, stiffness: 450 });

  useEffect(() => {
    setIsMounted(true);

    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY, isVisible]);

  useEffect(() => {
    setIsHovered(cursorType === "hover");
  }, [cursorType]);

  if (!isMounted || !isVisible) return null;

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 bg-violet rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 16 : 8,
          height: isHovered ? 16 : 8,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />

      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 border border-violet/50 rounded-full pointer-events-none z-[9998]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 50 : 32,
          height: isHovered ? 50 : 32,
        }}
        transition={{ type: "spring", stiffness: 250, damping: 25 }}
      />
    </>
  );
}
