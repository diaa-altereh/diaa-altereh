"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { gsap, MOTION, STAGE, useGSAP } from "@/lib/gsap";
import { person, projects, type Project } from "@/lib/data";
import { useDamascusTime } from "./DamascusTime";
import { IPhone } from "./IPhone";
import { StatusBar } from "./StatusBar";
import { ArrowDown, ChevronLeft, ChevronRight, DownloadIcon, GitHubGlyph, GitLabGlyph, LinkedInGlyph, MailIcon, PauseIcon, PlayIcon, SearchIcon } from "./Icons";

const apps = projects.filter((p) => p.icon);
/** The screen each app opens on. */
const opening: Record<string, number> = { moalem: 1, hyper: 0, tajir: 2, sijili: 1, study: 0 };
const startOf = (p: Project) => opening[p.id] ?? 0;
const calm = () => !window.matchMedia(MOTION).matches;

function Letters({ word }: { word: string }) {
  return (
    <span className="word" aria-hidden="true">
      {[...word].map((c, i) => (
        <span key={i} className="letter">
          {c}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const appLayer = useRef<HTMLDivElement>(null);
  const icons = useRef<Record<string, HTMLButtonElement | null>>({});
  const track = useRef<HTMLDivElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  /** The app whose screens are loaded. It outlives `front` by the length of the closing animation. */
  const [open, setOpen] = useState<Project | null>(null);
  const [front, setFront] = useState(false);
  const [shot, setShot] = useState(0);
  const [touring, setTouring] = useState(false);
  const time = useDamascusTime();
  const { contextSafe } = useGSAP({ scope: root });

  /** Scale and crop that make the full-screen app sit exactly on its icon. */
  const fromIcon = (id: string) => {
    const layer = appLayer.current;
    const icon = icons.current[id];
    if (!layer || !icon) return { scale: 0.2, x: 0, y: 0 };
    const w = layer.offsetWidth;
    const scale = icon.offsetWidth / w;
    let x = 0;
    let y = 0;
    let n: HTMLElement | null = icon;
    while (n && n !== layer.parentElement) {
      x += n.offsetLeft;
      y += n.offsetTop;
      n = n.offsetParent as HTMLElement | null;
    }
    return { scale, x, y };
  };

  // eslint-disable-next-line react-hooks/refs -- contextSafe only wraps the callback, nothing is read during render
  const launch = contextSafe((p: Project) => {
    setOpen(p);
    setFront(true);
    setShot(startOf(p));
    if (track.current) gsap.set(track.current, { x: 0, xPercent: -100 * startOf(p) });
    const layer = appLayer.current;
    if (!layer) return;
    const at = fromIcon(p.id);
    const h = layer.offsetHeight;
    const w = layer.offsetWidth;
    gsap.killTweensOf(layer);
    gsap.fromTo(
      layer,
      { x: at.x, y: at.y, scale: at.scale, autoAlpha: 1, clipPath: `inset(0px 0px ${h - w}px 0px round ${w * 0.24}px)` },
      { x: 0, y: 0, scale: 1, clipPath: `inset(0px 0px 0px 0px round ${w * 0.14}px)`, duration: calm() ? 0 : 0.62, ease: "expo.out" },
    );
  });

  // eslint-disable-next-line react-hooks/refs -- see above
  const close = contextSafe(() => {
    const layer = appLayer.current;
    if (!layer || !open) return;
    setFront(false);
    const at = fromIcon(open.id);
    const h = layer.offsetHeight;
    const w = layer.offsetWidth;
    gsap.killTweensOf(layer);
    gsap.to(layer, {
      x: at.x,
      y: at.y,
      scale: at.scale,
      clipPath: `inset(0px 0px ${h - w}px 0px round ${w * 0.24}px)`,
      duration: calm() ? 0 : 0.48,
      ease: "expo.out",
      onComplete: () => {
        gsap.set(layer, { autoAlpha: 0 });
        setOpen(null);
      },
    });
  });

  // A freshly opened app mounts its screens, so line them up before the first paint.
  useLayoutEffect(() => {
    if (open && track.current) gsap.set(track.current, { x: 0, xPercent: -100 * startOf(open) });
  }, [open]);

  // One guided pass through the apps, then the phone goes back to being the visitor's.
  const step = useRef(0);
  const taken = useRef(false);
  const launchRef = useRef(launch);
  const closeRef = useRef(close);
  useEffect(() => {
    launchRef.current = launch;
    closeRef.current = close;
  });

  useEffect(() => {
    const t = window.setTimeout(() => {
      if (!taken.current && window.matchMedia(STAGE).matches && window.scrollY < 200) setTouring(true);
    }, 2400);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!touring) return;
    let timer = 0;
    const tick = () => {
      if (step.current >= apps.length * 2) {
        step.current = 0;
        setTouring(false);
        return;
      }
      const opens = step.current % 2 === 0;
      if (opens) launchRef.current(apps[step.current / 2]);
      else closeRef.current();
      step.current += 1;
      timer = window.setTimeout(tick, opens ? 2100 : 750);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [touring]);

  const takeOver = () => {
    taken.current = true;
    step.current = 0;
    setTouring(false);
  };

  const total = open?.screens.length ?? 0;

  /** Slide to a screen of the open app; past either end it just springs back. */
  const show = (i: number) => {
    const to = Math.max(0, Math.min(total - 1, i));
    setShot(to);
    gsap.to(track.current, { x: 0, xPercent: -100 * to, duration: calm() ? 0 : 0.5, ease: "expo.out", overwrite: true });
  };

  const goHome = () => {
    takeOver();
    close();
  };

  /** Retrace towards the screen the app opened on, then leave the app. */
  const back = () => {
    if (!open || !front) return;
    takeOver();
    const start = startOf(open);
    if (shot === start) close();
    else show(shot + (shot > start ? -1 : 1));
  };

  // Swiping between screens. The track follows the pointer, and a plain tap moves on.
  const swipe = useRef<{ id: number; x: number; t: number; w: number; moved: boolean } | null>(null);
  const swipeStart = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    takeOver();
    swipe.current = { id: e.pointerId, x: e.clientX, t: e.timeStamp, w: e.currentTarget.getBoundingClientRect().width, moved: false };
  };
  const swipeMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = swipe.current;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x;
    if (!s.moved) {
      if (Math.abs(dx) < 7) return;
      s.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const stuck = (shot === 0 && dx > 0) || (shot === total - 1 && dx < 0);
    gsap.killTweensOf(track.current);
    gsap.set(track.current, { x: 0, xPercent: -100 * shot + (dx / s.w) * 100 * (stuck ? 0.25 : 1) });
  };
  const swipeEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = swipe.current;
    if (!s || s.id !== e.pointerId) return;
    swipe.current = null;
    const dx = e.clientX - s.x;
    if (e.type === "pointercancel") return show(shot);
    if (!s.moved) {
      const box = e.currentTarget.getBoundingClientRect();
      return show(shot + ((e.clientX - box.left) / box.width < 0.33 ? -1 : 1));
    }
    const far = Math.abs(dx) > s.w * 0.22 || Math.abs(dx) / Math.max(1, e.timeStamp - s.t) > 0.45;
    show(far ? shot - Math.sign(dx) : shot);
  };

  // The home indicator works like the real one: push it up and the app shrinks away.
  const lift = useRef<{ id: number; y: number; moved: boolean } | null>(null);
  const lifted = useRef(false);
  const liftStart = (e: ReactPointerEvent<HTMLButtonElement>) => {
    lift.current = { id: e.pointerId, y: e.clientY, moved: false };
    lifted.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const liftMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const l = lift.current;
    const layer = appLayer.current;
    if (!l || !layer || l.id !== e.pointerId) return;
    const up = Math.max(0, l.y - e.clientY);
    if (up > 6) l.moved = true;
    if (!l.moved) return;
    const w = layer.offsetWidth;
    const h = layer.offsetHeight;
    const scale = 1 - Math.min(0.5, (up / h) * 0.9);
    gsap.killTweensOf(layer);
    gsap.set(layer, { scale, x: (w * (1 - scale)) / 2, y: h * (1 - scale) - up * 0.35 });
  };
  const liftEnd = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const l = lift.current;
    lift.current = null;
    if (!l?.moved) return;
    lifted.current = true;
    if (l.y - e.clientY > 36 && e.type !== "pointercancel") goHome();
    else gsap.to(appLayer.current, { x: 0, y: 0, scale: 1, duration: 0.4, ease: "expo.out" });
  };

  // Keyboard visitors keep their place: into the app, then back to the icon they came from.
  const byKey = useRef(false);
  useEffect(() => {
    if (!byKey.current) return;
    if (front) backButton.current?.focus({ preventScroll: true });
    else {
      byKey.current = false;
      if (open) icons.current[open.id]?.focus({ preventScroll: true });
    }
  }, [front, open]);

  const onKeys = (e: KeyboardEvent) => {
    if (!front) return;
    if (e.key === "Escape") back();
    else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      takeOver();
      show(shot + (e.key === "ArrowRight" ? 1 : -1));
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.from(".hero .letter", {
          fontVariationSettings: '"wdth" 125',
          yPercent: 38,
          duration: 1.3,
          stagger: { each: 0.045, from: "center" },
          ease: "expo.out",
          clearProps: "transform,fontVariationSettings",
        });
        gsap.from(".hero-rig", { yPercent: 26, rotateY: 64, rotateX: 14, duration: 1.7, ease: "expo.out" });
        gsap.from(".home-icon", { scale: 0.4, duration: 0.8, delay: 0.55, stagger: 0.06, ease: "back.out(1.6)", clearProps: "transform" });
      });
      mm.add(STAGE, () => {
        const rig = root.current!.querySelector<HTMLElement>(".hero-tilt")!;
        const ry = gsap.quickTo(rig, "rotationY", { duration: 0.9, ease: "power3" });
        const rx = gsap.quickTo(rig, "rotationX", { duration: 0.9, ease: "power3" });
        const letters = gsap.utils.toArray<HTMLElement>(".hero .letter");
        const want = letters.map(() => 88);
        const have = letters.map(() => 88);
        const stretch = () => {
          letters.forEach((l, i) => {
            if (Math.abs(want[i] - have[i]) < 0.1) return;
            have[i] += (want[i] - have[i]) * 0.14;
            l.style.setProperty("--wd", have[i].toFixed(1));
          });
        };
        gsap.ticker.add(stretch);
        let centres: { x: number; y: number }[] = [];
        const measure = () => {
          centres = letters.map((l) => {
            const r = l.getBoundingClientRect();
            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
          });
        };
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          // Hold steadier under the pointer, so it can be used.
          const held = (e.target as Element).closest(".iphone") ? 0.3 : 1;
          ry(nx * 26 * held);
          rx(-ny * 14 * held);
          if (!centres.length) measure();
          centres.forEach((c, i) => {
            const d = Math.hypot(e.clientX - c.x, (e.clientY - c.y) * 1.2);
            want[i] = 88 + 37 * Math.max(0, 1 - d / 260);
          });
        };
        const leave = () => {
          ry(0);
          rx(0);
          want.fill(88);
        };
        const drop = () => {
          centres = [];
        };
        const el = root.current!;
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        window.addEventListener("resize", drop);
        window.addEventListener("scroll", drop, { passive: true });

        gsap.to(".word-first", { xPercent: -16, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".word-last", { xPercent: 16, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
        // Never on .hero-rig: its entrance would be frozen halfway if the visitor scrolls during it.
        gsap.to(".hero-phone", { y: 60, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-lean", { rotation: -4, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
        return () => {
          gsap.ticker.remove(stretch);
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
          window.removeEventListener("resize", drop);
          window.removeEventListener("scroll", drop);
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="hero">
      <h1>
        <span className="sr-only">
          {person.name}, {person.role}
        </span>
        <span className="word-first">
          <Letters word="Diaa" />
        </span>
        <span className="word-last">
          <Letters word="Altereh" />
        </span>
      </h1>

      <div className="hero-pitch">
        <p className="hero-role">{person.role}</p>
        <p>I take Flutter apps from the first commit to Google Play and the App Store, then keep them healthy once people depend on them.</p>
        <div className="actions">
          <a className="btn btn-main" href={person.cv} download>
            <DownloadIcon /> Download CV
          </a>
          <a className="btn btn-line" href="#skills">
            <SearchIcon /> Find a skill
          </a>
        </div>
      </div>

      <div className="hero-phone" onKeyDown={onKeys}>
        <div className="hero-hold">
          <div className="hero-lean">
            <div className="hero-rig">
              <div className="hero-tilt">
                <IPhone finish="burgundy" solid>
                  <div className="home" inert={front ? true : undefined}>
                    <StatusBar ink="light" time={time || undefined} />
                    <ul className="home-grid">
                      {apps.map((p) => (
                        <li key={p.id}>
                          <button
                            ref={(el) => {
                              icons.current[p.id] = el;
                            }}
                            className="home-icon"
                            onClick={(e) => {
                              byKey.current = e.detail === 0;
                              takeOver();
                              launch(p);
                            }}
                            aria-label={`Open ${p.name}`}
                          >
                            <Image src={p.icon!} alt="" fill sizes="80px" loading="eager" draggable={false} />
                          </button>
                          <span aria-hidden="true">{p.id === "hyper" ? "Hyper Market" : p.name}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="home-widget">
                      <span>In Damascus it’s</span>
                      <strong>{time || "–:–"}</strong>
                      <span>Open to remote roles</span>
                    </p>
                    <ul className="home-dock">
                      <li>
                        <a href={`mailto:${person.email}`} aria-label="Email Diaa" className="home-icon dock-mail">
                          <MailIcon />
                        </a>
                      </li>
                      <li>
                        <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="home-icon dock-in">
                          <LinkedInGlyph />
                        </a>
                      </li>
                      <li>
                        <a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="home-icon dock-gh">
                          <GitHubGlyph />
                        </a>
                      </li>
                      <li>
                        <a href={person.gitlab} target="_blank" rel="noreferrer" aria-label="GitLab profile" className="home-icon dock-gl">
                          <GitLabGlyph />
                        </a>
                      </li>
                      <li>
                        <a href={person.cv} download aria-label="Download CV" className="home-icon dock-cv">
                          <DownloadIcon />
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div ref={appLayer} className="home-app" inert={front ? undefined : true}>
                    {open && (
                      <>
                        <div className="app-view" onPointerDown={swipeStart} onPointerMove={swipeMove} onPointerUp={swipeEnd} onPointerCancel={swipeEnd}>
                          <div ref={track} className="app-track">
                            {open.screens.map((s, i) => (
                              <div key={s.src} className="app-shot" aria-hidden={i !== shot}>
                                <Image src={s.src} alt={s.alt} fill sizes="340px" loading="eager" draggable={false} />
                                {s.status && <StatusBar ink={s.status} />}
                              </div>
                            ))}
                          </div>
                        </div>
                        <button
                          className="home-bar"
                          onPointerDown={liftStart}
                          onPointerMove={liftMove}
                          onPointerUp={liftEnd}
                          onPointerCancel={liftEnd}
                          onClick={() => {
                            if (lifted.current) lifted.current = false;
                            else goHome();
                          }}
                          aria-label={`Close ${open.name}`}
                        />
                      </>
                    )}
                  </div>
                </IPhone>
              </div>
            </div>
          </div>
          {front && total > 1 && (
            <>
              <button className="round hero-prev" onClick={() => (takeOver(), show(shot - 1))} disabled={shot === 0} aria-label="Previous screen">
                <ChevronLeft />
              </button>
              <button className="round hero-next" onClick={() => (takeOver(), show(shot + 1))} disabled={shot === total - 1} aria-label="Next screen">
                <ChevronRight />
              </button>
            </>
          )}
        </div>
        <div className="hero-caption">
          <button ref={backButton} className="hero-back" onClick={back} disabled={!front}>
            <ChevronLeft /> Back
          </button>
          <p aria-live={touring ? "off" : "polite"}>
            {front && open ? (
              <>
                <a href={`#${open.id}`} onClick={takeOver}>
                  See {open.id === "hyper" ? "Hyper Market" : open.name} <ArrowDown />
                </a>
                <small>
                  {total > 1 && `${shot + 1} of ${total}: `}
                  {open.screens[shot]?.caption}
                </small>
              </>
            ) : (
              <span>Tap an app to open it</span>
            )}
          </p>
          <button className="round" onClick={() => (touring ? takeOver() : setTouring(true))} aria-label={touring ? "Pause the app tour" : "Play the app tour"}>
            {touring ? <PauseIcon /> : <PlayIcon />}
          </button>
        </div>
      </div>

      <dl className="hero-facts">
        <div>
          <dt>Shipped</dt>
          <dd>10+ live apps, one past 100K downloads</dd>
        </div>
        <div>
          <dt>Experience</dt>
          <dd>4+ years, plus a B.Sc. in IT engineering</dd>
        </div>
        <div>
          <dt>Based in</dt>
          <dd>Damascus, open to remote</dd>
        </div>
      </dl>
    </section>
  );
}
