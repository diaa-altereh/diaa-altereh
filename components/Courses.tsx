"use client";

import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

const ROWS = 5;

/**
 * The join between two sections. Damascus masonry alternates light and dark
 * courses of stone (ablaq); here the next section's colour is laid in course by
 * course, from alternate sides, as you scroll.
 */
export function Courses({ from, to }: { from: string; to: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.fromTo(
          ".course",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            stagger: { each: 0.35, from: "end" },
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom 45%", scrub: 0.4 },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="courses" style={{ background: from }} aria-hidden="true">
      {Array.from({ length: ROWS }, (_, i) => (
        <span key={i} className="course" style={{ background: to, transformOrigin: i % 2 ? "right" : "left" }} />
      ))}
    </div>
  );
}
