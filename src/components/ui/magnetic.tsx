"use client";

import gsap from "gsap";
import { type HTMLAttributes, useRef } from "react";
import { cn } from "@/lib/utils";

type MagneticProps = HTMLAttributes<HTMLDivElement> & {
  strength?: number;
};

export function Magnetic({
  children,
  className,
  strength = 24,
  ...props
}: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={ref}
      className={cn("will-change-transform", className)}
      data-magnetic
      onMouseMove={(event) => {
        const element = ref.current;
        if (!element) {
          return;
        }

        const bounds = element.getBoundingClientRect();
        const x = event.clientX - (bounds.left + bounds.width / 2);
        const y = event.clientY - (bounds.top + bounds.height / 2);
        gsap.to(element, {
          x: (x / bounds.width) * strength,
          y: (y / bounds.height) * strength,
          duration: 0.35,
          ease: "power3.out",
        });
      }}
      onMouseLeave={() => {
        if (!ref.current) {
          return;
        }

        gsap.to(ref.current, {
          x: 0,
          y: 0,
          duration: 0.55,
          ease: "elastic.out(1, 0.4)",
        });
      }}
      {...props}
    >
      {children}
    </div>
  );
}
