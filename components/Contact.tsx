"use client";

import { useEffect, useState } from "react";
import { person } from "@/lib/data";
import { ArrowOut, CheckIcon, CopyIcon, DownloadIcon, MailIcon } from "./Icons";

export function Contact() {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");

  useEffect(() => {
    if (copied === "idle") return;
    const t = window.setTimeout(() => setCopied("idle"), 2200);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  };

  return (
    <footer id="contact" className="contact">
      <h2>Hiring a Flutter developer? Let’s talk.</h2>
      <p className="contact-lead">I’m open to remote roles. Email is the quickest way to reach me.</p>
      <div className="contact-mail">
        <a href={`mailto:${person.email}`}>{person.email}</a>
        <button type="button" onClick={copy}>
          {copied === "done" ? <CheckIcon /> : <CopyIcon />}
          <span role="status">{copied === "done" ? "Copied" : copied === "failed" ? "Couldn’t copy, select it instead" : "Copy"}</span>
        </button>
      </div>
      <div className="actions">
        <a className="btn btn-main" href={person.cv} download>
          <DownloadIcon /> Download CV (PDF)
        </a>
        <a className="btn btn-line" href={`mailto:${person.email}`}>
          <MailIcon /> Write to me
        </a>
      </div>
      <ul className="contact-links">
        <li>
          <a href={person.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowOut />
          </a>
        </li>
        <li>
          <a href={person.github} target="_blank" rel="noreferrer">
            GitHub <ArrowOut />
          </a>
        </li>
        <li>
          <a href={person.gitlab} target="_blank" rel="noreferrer">
            GitLab <ArrowOut />
          </a>
        </li>
        <li>
          <a href={person.phoneHref}>{person.phone}</a>
        </li>
        <li>Damascus, Syria</li>
      </ul>
      <p className="contact-end">
        {person.fullName}, {person.role}
      </p>
    </footer>
  );
}
