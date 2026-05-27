"use client";

import { motion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useSound } from "@/components/providers/sound-provider";

export function CustomCursor() {
  const { playHover } = useSound();
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");
  const [isTouch, setIsTouch] = useState(false);
  const [pressed, setPressed] = useState(false);

  const springX = useSpring(-100, { damping: 30, stiffness: 340, mass: 0.35 });
  const springY = useSpring(-100, { damping: 30, stiffness: 340, mass: 0.35 });

  useEffect(() => {
    const query = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setIsTouch(query.matches);
    update();
    query.addEventListener("change", update);

    let lastInteractive: EventTarget | null = null;
    const onMove = (event: PointerEvent) => {
      springX.set(event.clientX);
      springY.set(event.clientY);
      setVisible(true);
    };
    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);

    const onOver = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [data-cursor], [data-magnetic]");
      if (!interactive || interactive === lastInteractive) {
        return;
      }

      lastInteractive = interactive;
      setCursorLabel(interactive.getAttribute("data-cursor") ?? "enter");
      playHover();
    };

    const onOut = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest("a, button, [data-cursor], [data-magnetic]")) {
        return;
      }
      setCursorLabel("");
      lastInteractive = null;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    document.addEventListener("pointerover", onOver, true);
    document.addEventListener("pointerout", onOut, true);

    return () => {
      query.removeEventListener("change", update);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointerover", onOver, true);
      document.removeEventListener("pointerout", onOut, true);
    };
  }, [playHover, springX, springY]);

  if (isTouch) {
    return null;
  }

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] hidden rounded-full border border-white/30 bg-white/8 backdrop-blur-md lg:flex"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: cursorLabel ? 84 : 22,
          height: cursorLabel ? 84 : 22,
          opacity: visible ? 1 : 0,
        }}
        animate={{ scale: pressed ? 0.84 : 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 26 }}
      >
        <span className="m-auto text-[10px] uppercase tracking-[0.3em] text-white/80">
          {cursorLabel}
        </span>
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[101] hidden h-1.5 w-1.5 rounded-full bg-[var(--color-highlight)] shadow-[0_0_18px_rgba(122,247,255,0.95)] lg:block"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
