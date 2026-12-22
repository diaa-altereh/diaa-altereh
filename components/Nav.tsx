"use client";

import { useEffect, useState } from "react";
import { person } from "@/lib/data";
import { DownloadIcon } from "./Icons";

const items = [
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["top", ...items.map((i) => i.id)]) {
      const el = document.getElementById(id);
      if (el) seen.observe(el);
    }
    return () => seen.disconnect();
  }, []);

  return (
    <header className="nav">
      <a href="#top" className="nav-name">
        {person.name}
      </a>
      <nav aria-label="Main">
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined}>
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a href={person.cv} download className="nav-cv">
        <DownloadIcon />
        <span>
          <span className="wide">Download </span>CV
        </span>
      </a>
    </header>
  );
}
