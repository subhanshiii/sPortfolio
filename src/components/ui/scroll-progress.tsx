"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
  });

  return (
    <div className="fixed right-4 top-1/2 z-50 hidden h-40 -translate-y-1/2 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-md lg:flex">
      <motion.div
        className="w-1 origin-top rounded-full bg-gradient-to-b from-cyan-300 via-sky-400 to-violet-400"
        style={{ scaleY }}
      />
    </div>
  );
}
