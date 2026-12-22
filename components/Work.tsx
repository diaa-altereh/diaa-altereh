"use client";

import { useRef, type CSSProperties } from "react";
import { gsap, MOTION, STAGE, useGSAP } from "@/lib/gsap";
import { projectById, type Project } from "@/lib/data";
import { Courses } from "./Courses";
import { IPhone, type Finish } from "./IPhone";
import { OfflineDemo } from "./OfflineDemo";
import { ProjectText } from "./ProjectText";
import { Tazkiyah } from "./Tazkiyah";

function Phones({ project, finish, solid, early, className }: { project: Project; finish: Finish; solid?: boolean; early?: boolean; className: string }) {
  return (
    <ul className={`phones ${className}`} aria-label={`${project.name} screens`} tabIndex={0}>
      {project.screens.map((s, i) => (
        <li key={s.src} className="phone-slot" style={{ "--i": i } as CSSProperties}>
          <IPhone screen={s} finish={finish} solid={solid} early={early} />
          <span className="phone-caption">{s.caption}</span>
        </li>
      ))}
    </ul>
  );
}

/** Phones start as one deck and deal out into a hand. */
function Moalem() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE, () => {
        const slots = gsap.utils.toArray<HTMLElement>(".phone-slot");
        const mid = (slots.length - 1) / 2;
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: { trigger: root.current, start: "top 55%", end: "bottom bottom", scrub: 0.6 },
        });
        slots.forEach((s, i) => {
          tl.from(
            s,
            { x: () => (mid - i) * s.offsetWidth * 0.62, y: 260 + i * 14, rotate: (mid - i) * 5, rotateY: -46, duration: 1 },
            i * 0.06,
          );
        });
        tl.from(".phone-caption", { autoAlpha: 0, duration: 0.25, stagger: 0.05 }, 0.8);
        tl.to({}, { duration: 0.35 });
      });
    },
    { scope: root },
  );
  const p = projectById.moalem;
  return (
    <article ref={root} id="moalem" className="chapter ch-moalem">
      <div className="stage">
        <ProjectText project={p} />
        <Phones project={p} finish="glacier" className="hand" />
      </div>
    </article>
  );
}

/** One order, six screens, with the delivery route drawing itself past them. */
function Hyper() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE, () => {
        const el = root.current!;
        const belt = el.querySelector<HTMLElement>(".belt")!;
        const track = el.querySelector<HTMLElement>(".belt-track")!;
        const path = el.querySelector<SVGPathElement>(".route-line")!;
        const pin = el.querySelector<SVGGElement>(".route-pin")!;
        const len = path.getTotalLength();
        const travel = () => track.scrollWidth - belt.clientWidth;
        const place = (t: number) => {
          const at = path.getPointAtLength(len * t);
          pin.setAttribute("transform", `translate(${at.x} ${at.y})`);
          path.style.strokeDashoffset = String(len * (1 - t));
        };
        path.style.strokeDasharray = String(len);
        place(0.02);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
        });
        tl.to(track, { x: () => -travel(), ease: "none", duration: 1 }, 0);
        const at = { t: 0.02 };
        tl.to(at, { t: 1, ease: "none", duration: 1, onUpdate: () => place(at.t) }, 0);
        gsap.utils.toArray<HTMLElement>(".belt .iphone").forEach((ph, i) => {
          gsap.from(ph, {
            rotateZ: i % 2 ? -5 : 5,
            yPercent: 14,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 75%", end: "top top", scrub: 0.6 },
          });
        });
        return () => {
          path.style.strokeDasharray = "";
          path.style.strokeDashoffset = "";
        };
      });
    },
    { scope: root },
  );
  const p = projectById.hyper;
  return (
    <article ref={root} id="hyper" className="chapter ch-hyper">
      <div className="stage">
        <ProjectText project={p} />
        <div className="belt">
          <div className="belt-track">
            <svg className="route" viewBox="0 0 2400 300" preserveAspectRatio="none" aria-hidden="true">
              <path
                className="route-line"
                d="M20 230 H260 L330 90 H640 L700 210 H1010 L1090 60 H1380 L1440 190 H1760 L1830 80 H2110 L2180 220 H2370"
                vectorEffect="non-scaling-stroke"
              />
              <g className="route-pin">
                <circle r="17" />
                <circle r="7" />
              </g>
            </svg>
            <Phones project={p} finish="silver" early className="line" />
          </div>
        </div>
      </div>
    </article>
  );
}

/** Three phones lying on a counter, picked up and turned to face you. */
function Tajir() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE, () => {
        const slots = gsap.utils.toArray<HTMLElement>(".phone-slot");
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom bottom", scrub: 0.6 } });
        tl.from(".counter", { rotateX: 58, rotateZ: -38, scale: 0.82, y: 40, ease: "power2.inOut", duration: 1 }, 0);
        slots.forEach((s, i) => tl.from(s, { z: [40, 190, 340][i], ease: "power2.inOut", duration: 0.85 }, 0.05 + i * 0.05));
        tl.from(".phone-caption", { autoAlpha: 0, duration: 0.2 }, 0.9);
        tl.to({}, { duration: 0.3 });
      });
    },
    { scope: root },
  );
  const p = projectById.tajir;
  return (
    <article ref={root} id="tajir" className="chapter ch-tajir">
      <div className="stage">
        <Phones project={p} finish="black" solid className="counter" />
        <ProjectText project={p} />
      </div>
    </article>
  );
}

function Sijili() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE, () => {
        gsap.utils.toArray<HTMLElement>(".phone-slot").forEach((s, i) => {
          gsap.from(s, {
            y: [230, 110, 320][i],
            rotate: [-9, 0, 9][i],
            ease: "none",
            scrollTrigger: { trigger: ".sijili-top", start: "top 80%", end: "bottom 70%", scrub: 0.6 },
          });
        });
      });
    },
    { scope: root },
  );
  const p = projectById.sijili;
  return (
    <article ref={root} id="sijili" className="chapter ch-sijili">
      <div className="sijili-top">
        <ProjectText project={p} />
        <Phones project={p} finish="silver" className="rise" />
      </div>
      <OfflineDemo />
    </article>
  );
}

/** Three phones orbiting on a loop. */
function Study() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE, () => {
        const ring = root.current!.querySelector<HTMLElement>(".ring")!;
        const slots = gsap.utils.toArray<HTMLElement>(".ring .phone-slot");
        const state = { a: -40 };
        const place = () => {
          const r = slots[0].offsetWidth * 1.12;
          slots.forEach((s, i) => {
            const deg = state.a + i * 120;
            const rad = (deg * Math.PI) / 180;
            const z = Math.cos(rad) * r - r;
            const facing = ((((deg % 360) + 540) % 360) - 180) * 0.92;
            gsap.set(s, { x: Math.sin(rad) * r, z, rotateY: facing, zIndex: Math.round(z) + 2000 });
          });
        };
        ring.classList.add("is-live");
        place();
        gsap.to(state, {
          a: 360,
          ease: "none",
          onUpdate: place,
          scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom bottom", scrub: 0.7, onRefresh: place },
        });
        return () => {
          ring.classList.remove("is-live");
          gsap.set(slots, { clearProps: "all" });
        };
      });
    },
    { scope: root },
  );
  const p = projectById.study;
  return (
    <article ref={root} id="study" className="chapter ch-study">
      <div className="stage">
        <ProjectText project={p} />
        <Phones project={p} finish="burgundy" solid className="ring" />
      </div>
    </article>
  );
}

export function Work() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.utils.toArray<HTMLElement>(".chapter h3").forEach((h) => {
          gsap.from(h, {
            "--wd": 75,
            letterSpacing: "-0.04em",
            ease: "none",
            scrollTrigger: { trigger: h, start: "top bottom", end: "top 35%", scrub: 0.5 },
          });
        });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">
        Selected work
      </h2>
      <Courses from="var(--paper)" to="var(--moalem)" />
      <Moalem />
      <Courses from="var(--moalem)" to="var(--hyper)" />
      <Hyper />
      <Courses from="var(--hyper)" to="var(--tajir)" />
      <Tajir />
      <Courses from="var(--tajir)" to="var(--sijili)" />
      <Sijili />
      <Courses from="var(--sijili)" to="var(--study)" />
      <Study />
      <Courses from="var(--study)" to="var(--tazkiyah)" />
      <Tazkiyah />
      <Courses from="var(--tazkiyah)" to="var(--paper)" />
    </section>
  );
}
