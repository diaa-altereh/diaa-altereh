import Image from "next/image";
import type { CSSProperties } from "react";
import type { WebPage } from "@/lib/data";

/** Key widths per row of a 14-inch MacBook Pro keyboard, in key units. */
const ROWS = [
  [1.5, ...Array(12).fill(1), 1],
  [...Array(13).fill(1), 1.5],
  [1.5, ...Array(13).fill(1)],
  [1.8, ...Array(11).fill(1), 1.7],
  [2.3, ...Array(10).fill(1), 2.2],
  [1, 1, 1, 1.25, 5.1, 1.25, 1, 0.95, 0.95, 1],
];

/**
 * 14-inch MacBook Pro: 312.6 × 221.2 mm body, 3024 × 1964 display with notch.
 * Built in 3D so the lid can swing on its hinge; everything is sized in cqw,
 * where 1cqw is 3.126 mm. The browser is full screen, as macOS draws it.
 */
export function MacBook({ pages, active, host }: { pages: WebPage[]; active: number; host: string }) {
  return (
    <div className="mac">
      <div className="mac-body">
        <div className="mac-deck" aria-hidden="true">
          <div className="mac-keys">
            {ROWS.map((row, r) => (
              <div key={r} className="mac-row">
                {row.map((w, k) => (
                  <i key={k} style={{ flexGrow: w }} />
                ))}
              </div>
            ))}
          </div>
          <div className="mac-pad" />
          <div className="mac-lip" />
        </div>
        <div className="mac-lid">
          <div className="mac-back" aria-hidden="true" />
          <div className="mac-front">
            <div className="mac-screen">
              <div className="mac-bar" aria-hidden="true">
                <span className="mac-lights">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="mac-url">
                  {host}
                  {pages[active].path === "/" ? "" : pages[active].path}
                </span>
              </div>
              <div className="mac-pages">
                {pages.map((p, i) => (
                  <div key={p.src} className="mac-page" data-in={i <= active ? "" : undefined} aria-hidden={i !== active} style={{ zIndex: i } as CSSProperties}>
                    <Image src={p.src} alt={p.alt} fill sizes="(max-width: 900px) 96vw, 62vw" draggable={false} />
                  </div>
                ))}
              </div>
            </div>
            <span className="mac-notch" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
