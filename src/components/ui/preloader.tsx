"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader({
  active,
  onComplete,
}: {
  active: boolean;
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }

    const start = performance.now();
    let frame = 0;
    const tick = (time: number) => {
      const elapsed = time - start;
      const next = Math.min(100, Math.round((elapsed / 1800) * 100));
      setProgress(next);
      if (next >= 100) {
        window.setTimeout(onComplete, 260);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [active, onComplete]);

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#03050d]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeInOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 px-8 py-10 text-center shadow-[0_0_50px_rgba(79,168,255,0.15)] backdrop-blur-xl"
          >
            <p className="eyebrow mb-4">Cinematic Portfolio Loading</p>
            <h1 className="display-title text-4xl font-semibold sm:text-6xl">
              Subhanshi Agrawal
            </h1>
            <p className="mt-3 text-sm tracking-[0.35em] text-white/55 uppercase">
              Developer · Designer · Technologist
            </p>
            <div className="mt-8 h-px w-72 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/45">
              <span>Rendering Atmosphere</span>
              <span>{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
