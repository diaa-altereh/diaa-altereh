"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Flip, MOTION } from "@/lib/gsap";
import { person, previewSkills, projects, searchSkills, skillById, skillGroups } from "@/lib/data";
import { ArrowDown, CloseIcon, MailIcon, SearchIcon } from "./Icons";

const EXAMPLES = ["offline-first", "Riverpod", "video calls", "payments", "CI/CD", "Google Maps"];

export function SkillFinder() {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [example, setExample] = useState(EXAMPLES[0]);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const before = useRef<Flip.FlipState | null>(null);
  const loaded = useRef(false);

  const matches = useMemo(() => searchSkills(query), [query]);
  const matchIds = useMemo(() => new Set(matches.map((s) => s.id)), [matches]);
  const typing = query.trim().length > 0;

  // While typing, preview the best matches so results show up before anything is clicked.
  const active = useMemo(() => {
    if (picked.length || !typing) return picked;
    return previewSkills(query).map((s) => s.id);
  }, [picked, typing, query]);

  const ranked = useMemo(() => {
    const scored = projects.map((p, i) => ({
      p,
      i,
      hits: active.filter((id) => skillById[id].used[p.id]).map((id) => skillById[id]),
    }));
    return scored.sort((a, b) => b.hits.length - a.hits.length || a.i - b.i);
  }, [active]);

  const used = ranked.filter((r) => r.hits.length > 0);
  const untied = active.filter((id) => Object.keys(skillById[id].used).length === 0).map((id) => skillById[id]);

  const remember = () => {
    if (list.current && window.matchMedia(MOTION).matches) before.current = Flip.getState(list.current.children, { props: "opacity" });
  };

  useLayoutEffect(() => {
    if (!before.current) return;
    const tween = Flip.from(before.current, { duration: 0.6, ease: "expo.out", stagger: 0.02 });
    before.current = null;
    return () => {
      tween.progress(1);
    };
  }, [active]);

  const toggle = (id: string) => {
    remember();
    setPicked((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]));
    setQuery("");
  };
  const reset = () => {
    remember();
    setPicked([]);
    setQuery("");
    input.current?.focus();
  };

  // Shareable: /?skills=sqlite,bloc#skills
  useEffect(() => {
    const ids = new URLSearchParams(window.location.search).get("skills")?.split(",").filter((id) => skillById[id]) ?? [];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is only readable after hydration
    if (ids.length) setPicked(ids);
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    const url = new URL(window.location.href);
    if (picked.length) url.searchParams.set("skills", picked.join(","));
    else url.searchParams.delete("skills");
    window.history.replaceState(window.history.state, "", url.toString().replace(/%2C/g, ","));
  }, [picked]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || t.closest("input, textarea, [contenteditable]")) return;
      e.preventDefault();
      document.getElementById("skills")?.scrollIntoView();
      input.current?.focus({ preventScroll: true });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!window.matchMedia(MOTION).matches) return;
    let n = 0;
    const t = window.setInterval(() => {
      n += 1;
      setExample(EXAMPLES[n % EXAMPLES.length]);
      if (n >= EXAMPLES.length) window.clearInterval(t);
    }, 2200);
    return () => window.clearInterval(t);
  }, []);

  let status = "Pick a skill to see which apps used it and what for.";
  if (typing && !matches.length) status = `Nothing on my CV matches “${query.trim()}”.`;
  else if (active.length) {
    const names = active.map((id) => skillById[id].label).join(", ");
    status = used.length
      ? `${names}: used in ${used.length} ${used.length === 1 ? "project" : "projects"}.`
      : `${names}: on my CV, but not tied to one of these projects.`;
  }

  return (
    <section id="skills" className="finder">
      <div className="finder-head">
        <h2>Looking for a skill? See where I’ve used it.</h2>
        <form
          role="search"
          className="finder-field"
          onSubmit={(e) => {
            e.preventDefault();
            if (!typing || !matches.length) return;
            const add = previewSkills(query).map((s) => s.id);
            remember();
            setPicked((now) => [...now, ...add.filter((id) => !now.includes(id))]);
            setQuery("");
          }}
        >
          <SearchIcon />
          <label htmlFor="skill-q" className="sr-only">
            Search skills
          </label>
          <input
            id="skill-q"
            ref={input}
            value={query}
            onChange={(e) => {
              remember();
              setQuery(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery("");
              if (e.key === "Backspace" && !query && picked.length) toggle(picked[picked.length - 1]);
            }}
            placeholder={`Try “${example}”`}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
          />
          {(typing || picked.length > 0) && (
            <button type="button" className="finder-clear" onClick={reset}>
              Clear <CloseIcon />
            </button>
          )}
        </form>
      </div>

      <div className="finder-body">
        <div className="finder-skills">
          {skillGroups.map((g) => (
            <fieldset key={g.name}>
              <legend>{g.name}</legend>
              <div>
                {g.skills.map((s) => {
                  const on = picked.includes(s.id);
                  const n = Object.keys(s.used).length;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className="chip"
                      aria-pressed={on}
                      data-dim={typing && !matchIds.has(s.id) ? "" : undefined}
                      data-best={typing && !picked.length && active.includes(s.id) ? "" : undefined}
                      onClick={() => toggle(s.id)}
                    >
                      {s.label}
                      {n > 0 && (
                        <span className="chip-n">
                          {n}
                          <span className="sr-only"> projects</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
          {picked.length > 0 && (
            <button type="button" className="finder-peek" onClick={() => results.current?.scrollIntoView({ block: "start" })}>
              <span>{used.length ? `Used in ${used.length} ${used.length === 1 ? "project" : "projects"}` : "On my CV, no project here"}</span>
              <span className="finder-peek-go">Show me</span>
            </button>
          )}
        </div>

        <div ref={results} className="finder-results">
          <p className="finder-status" role="status">
            {status}
          </p>
          {(untied.length > 0 || (typing && !matches.length)) && (
            <a className="finder-ask" href={`mailto:${person.email}?subject=${encodeURIComponent(`Your experience with ${untied[0]?.label ?? query.trim()}`)}`}>
              <MailIcon /> Ask me about {untied.map((s) => s.label).join(", ") || `“${query.trim()}”`}
            </a>
          )}
          <ul ref={list}>
            {ranked.map(({ p, hits }) => {
              const off = active.length > 0 && hits.length === 0;
              const body = (
                <>
                  <span className="result-icon">
                    {p.icon ? <Image src={p.icon} alt="" width={56} height={56} /> : <span className="result-mono">W</span>}
                  </span>
                  <span className="result-text">
                    <strong>{p.name}</strong>
                    {hits.length > 0 ? (
                      hits.map((s) => (
                        <span key={s.id} className="result-why">
                          {active.length > 1 && <b>{s.label}. </b>}
                          {s.used[p.id]}
                        </span>
                      ))
                    ) : (
                      <span className="result-why">{p.kind}</span>
                    )}
                  </span>
                  <ArrowDown className="result-go" />
                </>
              );
              return (
                <li key={p.id} className="result" data-off={off ? "" : undefined} data-hit={hits.length ? "" : undefined}>
                  <a href={p.id === "willow" ? "#experience" : `#${p.id}`}>{body}</a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
