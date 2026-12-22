"use client";

import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip);

/** Full choreography: wide screens where the visitor hasn't asked for less motion. */
export const STAGE = "(min-width: 1000px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)";
export const MOTION = "(prefers-reduced-motion: no-preference)";

export { gsap, Flip, ScrollTrigger, useGSAP };
