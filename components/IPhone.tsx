import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Screen } from "@/lib/data";
import { StatusBar } from "./StatusBar";

/** Finishes Apple ships the iPhone 18 Pro Max in. */
export type Finish = "burgundy" | "glacier" | "silver" | "black";

type Props = {
  screen?: Screen;
  children?: ReactNode;
  finish?: Finish;
  /** Adds stacked layers and a back so the phone holds up when it turns in 3D. */
  solid?: boolean;
  preload?: boolean;
  /** Fetch now but behind everything else, for screens that slide in from the side. */
  early?: boolean;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
};

const LAYERS = [1, 2, 3, 4, 5, 6, 7];

/**
 * iPhone 18 Pro Max, drawn to Apple's published size: 78.0 × 163.4 × 8.75 mm
 * around a 1320 × 2868 display. Everything inside is sized in cqw, so 1cqw is
 * 0.78 mm at any scale.
 */
export function IPhone({
  screen,
  children,
  finish = "black",
  solid = false,
  preload = false,
  early = false,
  className = "",
  style,
  sizes = "(max-width: 900px) 62vw, 300px",
}: Props) {
  return (
    <div className={`iphone finish-${finish} ${solid ? "is-solid" : ""} ${className}`} style={style}>
      {solid && (
        <>
          <span className="iphone-back" aria-hidden="true">
            <span className="iphone-plateau">
              <i />
              <i />
              <i />
              <b />
            </span>
          </span>
          {LAYERS.map((n) => (
            <span key={n} className="iphone-layer" style={{ "--n": n } as CSSProperties} aria-hidden="true" />
          ))}
        </>
      )}
      <span className="iphone-btn action" aria-hidden="true" />
      <span className="iphone-btn vol-up" aria-hidden="true" />
      <span className="iphone-btn vol-down" aria-hidden="true" />
      <span className="iphone-btn side" aria-hidden="true" />
      <span className="iphone-btn camera" aria-hidden="true" />
      <div className="iphone-face">
        <div className="iphone-screen">
          {screen && (
            <>
              <Image src={screen.src} alt={screen.alt} fill sizes={sizes} preload={preload} loading={early ? "eager" : undefined} fetchPriority={early ? "low" : undefined} draggable={false} />
              {screen.status && <StatusBar ink={screen.status} />}
            </>
          )}
          {children}
        </div>
        <span className="iphone-island" aria-hidden="true" />
      </div>
    </div>
  );
}
