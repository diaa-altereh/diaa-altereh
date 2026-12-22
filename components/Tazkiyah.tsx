"use client";

import { useRef, useState } from "react";
import { gsap, MOTION, ScrollTrigger, STAGE, useGSAP } from "@/lib/gsap";
import { projectById } from "@/lib/data";
import { MacBook } from "./MacBook";
import { ProjectText } from "./ProjectText";

const p = projectById.tazkiyah;
const pages = p.pages!;

/** A web project, so it gets a Mac: the lid opens, then the site's pages turn as you scroll. */
export function Tazkiyah() {
  const root = useRef<HTMLElement>(null);
  const turning = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE, () => {
        const el = root.current!;
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 72%", end: "top -25%", scrub: 0.6 } })
          .from(".mac-lid", { rotationX: -90, ease: "power1.inOut", duration: 1 }, 0)
          .from(".mac-body", { rotationX: -42, ease: "power2.inOut", duration: 1 }, 0)
          .from(".mac", { yPercent: -22, scale: 0.86, ease: "power2.inOut", duration: 1 }, 0)
          .from(".mac-screen", { "--lit": 0, ease: "none", duration: 0.35 }, 0.5);
        turning.current = ScrollTrigger.create({
          trigger: el.querySelector(".taz-scroll"),
          start: "top -30%",
          end: "bottom bottom",
          onUpdate: (self) => setActive(Math.min(pages.length - 1, Math.floor(self.progress * pages.length))),
        });
        return () => {
          turning.current = null;
        };
      });
      // Phones and short windows: nothing is pinned, the lid just opens on the way in.
      mm.add(`${MOTION} and (max-width: 999.98px), ${MOTION} and (max-height: 619.98px)`, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ".mac", start: "top 85%", end: "top 30%", scrub: 0.5 } })
          .from(".mac-lid", { rotationX: -84, ease: "power1.inOut", duration: 1 }, 0)
          .from(".mac-screen", { "--lit": 0, ease: "none", duration: 0.35 }, 0.45);
      });
    },
    { scope: root },
  );

  const show = (i: number) => {
    const t = turning.current;
    if (!t) return setActive(i);
    window.scrollTo({ top: t.start + ((i + 0.5) / pages.length) * (t.end - t.start), behavior: "smooth" });
  };

  return (
    <article ref={root} id="tazkiyah" className="chapter ch-tazkiyah">
      <div className="taz-scroll">
        <div className="stage">
          <ProjectText project={p} />
          <div className="mac-stand">
            <MacBook pages={pages} active={active} host="tazkiyah-islam.vercel.app" />
            <div className="mac-tabs" role="group" aria-label="Pages of Tazkiyah">
              {pages.map((pg, i) => (
                <button key={pg.path} type="button" aria-pressed={i === active} onClick={() => show(i)}>
                  {pg.caption}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="taz-more">
        <h4>What’s in it, and how it works</h4>
        <dl>
          {p.details!.map((d) => (
            <div key={d.title}>
              <dt>{d.title}</dt>
              <dd>{d.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
