"use client";

import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

const jobs = [
  {
    role: "Flutter Developer",
    where: "IXCoders",
    href: "https://ixcoders.com/",
    dates: "Feb 2024 to now",
    kind: "Full-time, Damascus",
    points: [
      "Build and maintain client apps in e-commerce, services and e-learning, on both Android and iOS.",
      "Shipped Moalem, One Hyper Market and Study Loop.",
      "Wrote the CI/CD pipelines in Codemagic and look after them.",
      "Scope features, agree on API contracts and plan releases with product, design and backend.",
      "Support live apps after launch: monitoring, bug fixes and regular updates.",
    ],
  },
  {
    role: "Flutter Developer",
    where: "Willow Technology",
    dates: "Mar 2022 to Sep 2023",
    kind: "Part-time, remote for Sweden",
    points: [
      "Built both Willow Care apps, one for doctors and one for patients.",
      "Added online appointment booking, real-time chat, and video calls with Agora.",
      "Fixed bugs and improved performance so consultations stayed smooth on both platforms.",
    ],
  },
];

const routes = [
  { name: "New version", stops: ["Merge", "Codemagic builds it", "Store review", "On people’s phones"], className: "slow" },
  { name: "Critical fix", stops: ["Merge", "Shorebird patch", "On people’s phones"], className: "fast" },
];

export function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        // Both releases leave together; the patch gets there first because it skips review.
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: ".release", start: "top 70%", toggleActions: "play none none restart" },
        });
        const run = (sel: string, hops: number[], pause: number) => {
          let at = 0;
          hops.forEach((h, i) => {
            tl.fromTo(`${sel} .release-fill`, { "--p": i ? hops[i - 1] : 0 }, { "--p": h, duration: 0.8, immediateRender: i === 0 }, at);
            tl.to(`${sel} li:nth-child(${i + 2})`, { "--on": 1, duration: 0.2 }, at + 0.65);
            at += 0.8 + pause * (sel === ".slow" && i === 1 ? 5 : 1);
          });
        };
        tl.set(".release li", { "--on": 0 }, 0).set(".release li:first-child", { "--on": 1 }, 0);
        run(".slow", [1 / 3, 2 / 3, 1], 0.45);
        run(".fast", [1 / 2, 1], 0.2);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="experience" className="experience">
      <h2>Experience</h2>
      <ol className="jobs">
        {jobs.map((j) => (
          <li key={j.where}>
            <div className="job-head">
              <h3>{j.href ? <a href={j.href} target="_blank" rel="noreferrer">{j.where}</a> : j.where}</h3>
              <p>{j.role}</p>
              <p className="job-when">
                {j.dates}
                <br />
                {j.kind}
              </p>
            </div>
            <ul>
              {j.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="release">
        <div className="release-intro">
          <h3>Fixes don’t wait for store review</h3>
          <p>Every version goes through Codemagic and the stores. When something critical breaks, a Shorebird patch reaches users without that wait.</p>
        </div>
        <div className="release-routes">
          {routes.map((r) => (
            <div key={r.name} className={`release-route ${r.className}`}>
              <h4>{r.name}</h4>
              <div className="release-line">
                <span className="release-fill" aria-hidden="true" />
                <ol>
                  {r.stops.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </div>

      <dl className="background">
        <div>
          <dt>Education</dt>
          <dd>
            B.Sc. Information Technology Engineering, Artificial Intelligence
            <span>Damascus University, 2019 to 2025</span>
          </dd>
        </div>
        <div>
          <dt>Languages</dt>
          <dd>
            Arabic, native
            <span>English, advanced</span>
          </dd>
        </div>
        <div>
          <dt>References</dt>
          <dd>Available on request</dd>
        </div>
      </dl>
    </section>
  );
}
