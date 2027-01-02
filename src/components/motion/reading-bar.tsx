"use client";
import { motion, useScroll, useSpring } from "motion/react";

export function ReadingBar() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[51] h-1 origin-left bg-brand" style={{ scaleX: x }} />;
}
