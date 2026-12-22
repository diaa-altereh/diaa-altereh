"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Flip, gsap, MOTION } from "@/lib/gsap";
import { CheckIcon, WifiIcon } from "./Icons";

type Entry = { id: number; time: string; what: string; synced: boolean };

const SAMPLES = [
  ["11:30", "Crown fitting"],
  ["12:00", "Invoice paid"],
  ["12:15", "New prescription"],
  ["12:45", "Root canal, visit 2"],
  ["13:30", "X-ray attached"],
] as const;

const START: Entry[] = [
  { id: 1, time: "09:00", what: "Check-up", synced: true },
  { id: 2, time: "09:45", what: "Filling, tooth 26", synced: true },
];
const MAX = 6;

/** A small working model of offline-first: write locally, queue, sync on reconnect. */
export function OfflineDemo() {
  const [online, setOnline] = useState(true);
  const [entries, setEntries] = useState<Entry[]>(START);
  const next = useRef(3);
  const root = useRef<HTMLDivElement>(null);
  const before = useRef<Flip.FlipState | null>(null);

  const waiting = entries.filter((e) => !e.synced);
  const remember = () => {
    if (root.current && window.matchMedia(MOTION).matches) before.current = Flip.getState(root.current.querySelectorAll("[data-flip-id]"));
  };

  useLayoutEffect(() => {
    if (!before.current || !root.current) return;
    Flip.from(before.current, {
      targets: root.current.querySelectorAll("[data-flip-id]"),
      duration: 0.55,
      ease: "expo.out",
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, x: -48 }, { opacity: 1, x: 0, duration: 0.5, ease: "expo.out", clearProps: "transform,opacity" }),
    });
    before.current = null;
  }, [entries]);

  // Once the connection is back, the queue drains one record at a time, oldest first.
  useEffect(() => {
    if (!online || !waiting.length) return;
    const t = window.setTimeout(() => {
      remember();
      setEntries((list) => {
        const first = list.find((e) => !e.synced);
        return list.map((e) => (e === first ? { ...e, synced: true } : e));
      });
    }, 520);
    return () => window.clearTimeout(t);
  }, [online, waiting.length]);

  const add = () => {
    const [time, what] = SAMPLES[(next.current - 3) % SAMPLES.length];
    const entry = { id: next.current++, time, what, synced: false };
    remember();
    setEntries((list) => {
      const all = [...list, entry];
      if (all.length <= MAX) return all;
      const oldest = all.findIndex((e) => e.synced);
      return oldest < 0 ? list : all.filter((_, i) => i !== oldest);
    });
  };
  const full = waiting.length >= MAX;

  const note = !online
    ? waiting.length
      ? `Offline. ${waiting.length} ${waiting.length === 1 ? "change is" : "changes are"} safe on the phone, waiting to sync.`
      : "Offline. Add a record: the app doesn’t mind."
    : waiting.length
      ? `Back online. Syncing ${waiting.length}…`
      : "Online. Phone and server match.";

  return (
    <div ref={root} className="offline" data-online={online ? "" : undefined}>
      <div className="offline-intro">
        <h4>Cut the clinic’s internet</h4>
        <p>A simplified model of how the app handles it. Go offline, add a few records, then reconnect.</p>
        <div className="offline-controls">
          <button type="button" role="switch" aria-checked={online} className="switch" onClick={() => setOnline((v) => !v)}>
            <WifiIcon off={!online} />
            Clinic Wi-Fi
            <span className="switch-track" aria-hidden="true" />
          </button>
          <button type="button" className="btn btn-main" onClick={add} disabled={full}>
            Add a record
          </button>
        </div>
        <p className="offline-note" role="status">
          {note}
        </p>
      </div>
      <div className="offline-side">
        <h5>On the phone (SQLite)</h5>
        <ul>
          {entries.map((e) => (
            <li key={e.id} data-flip-id={`p${e.id}`} data-wait={e.synced ? undefined : ""}>
              <time>{e.time}</time> {e.what}
              {e.synced ? <CheckIcon /> : <span className="wait">waiting</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="offline-wire" aria-hidden="true">
        {online && waiting.length > 0 && <span key={waiting.length} />}
      </div>
      <div className="offline-side">
        <h5>On the server</h5>
        <ul>
          {entries
            .filter((e) => e.synced)
            .map((e) => (
              <li key={e.id} data-flip-id={`s${e.id}`}>
                <time>{e.time}</time> {e.what}
                <CheckIcon />
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
