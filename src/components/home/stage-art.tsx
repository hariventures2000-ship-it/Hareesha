"use client";
import { motion } from "motion/react";

/* One line drawing per stage, drawn on as its panel opens. */
const art: Record<string, string[]> = {
  discover: ["M96 30a58 58 0 1 1 0 116a58 58 0 0 1 0-116z", "M138 130l44 42", "M66 92c8-22 32-32 52-22", "M78 108h36M78 122h22"],
  define: ["M40 24h120v150H40z", "M62 58l8 8 14-16M62 98l8 8 14-16M62 138l8 8 14-16", "M100 58h42M100 98h42M100 138h26"],
  design: ["M24 40h152v110H24z", "M24 66h152M76 66v84", "M92 82h66v26H92zM92 120h28v16H92z", "M150 176l34-58 10 6-34 58-12 6z"],
  develop: ["M22 34h156v126H22z", "M22 60h156", "M68 86l-22 22 22 22M132 86l22 22-22 22M110 80l-20 58"],
  validate: ["M100 20l66 24v50c0 42-28 66-66 82c-38-16-66-40-66-82V44z", "M68 98l24 24 44-50"],
  launch: ["M100 18c28 22 36 58 28 98H72c-8-40 0-76 28-98z", "M100 60a13 13 0 1 1 0 26a13 13 0 0 1 0-26z", "M72 92l-24 30v24l28-18M128 92l24 30v24l-28-18", "M86 132v34M100 132v50M114 132v34"],
  evolve: ["M164 84a66 66 0 0 0-122-16", "M36 116a66 66 0 0 0 122 16", "M42 36v32h32M158 164v-32h-32", "M76 116l18-20 14 12 22-28"],
};
export function StageArt({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      {art[id].map((d, i) => <motion.path key={d} d={d} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ pathLength: { duration: 0.75, ease: [0.5, 0, 0.2, 1], delay: i * 0.1 }, opacity: { duration: 0.05, delay: i * 0.1 } }} />)}
    </svg>
  );
}
