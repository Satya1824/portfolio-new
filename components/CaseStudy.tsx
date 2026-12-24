"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/data/projects";
import { site } from "@/data/site";
import { gsap, ScrollSmoother, SplitText, useGSAP } from "./gsap";
import ProjectArt from "./ProjectArt";

export default function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const root = useRef<HTMLDivElement>(null);
  const study = project.caseStudy!;

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        ScrollSmoother.create({ wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: 1.2 });
        const title = SplitText.create(".case h1", { type: "words,chars", mask: "words" });
        gsap.from(title.chars, { yPercent: 110, duration: 0.9, stagger: 0.03, ease: "power3.out" });
        gsap.from(".case-art .art", { y: 140, duration: 1.2, ease: "power3.out" });
        gsap.to(".case-sun", {
          yPercent: -70,
          ease: "none",
          scrollTrigger: { trigger: ".case-art", start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>(".case-body section").forEach((el) => {
          gsap.from(el.children, {
            y: 50, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 82%" },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <nav className="site-nav" aria-label="Main">
        <Link href="/" className="site-nav-name">{site.name}</Link>
        <div><Link href={`/#${project.slug}`}>Back to projects</Link></div>
      </nav>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="case">
            <header>
              <h1>{project.name}</h1>
              <p>{project.summary}</p>
              <p className="preview-kind">{project.kind}{project.sample && <span>Sample project</span>}</p>
            </header>
            <div className="case-art">
              <div className="case-sun" aria-hidden="true" />
              <ProjectArt project={project} />
            </div>
            <div className="case-body">
              <section><h2>Problem</h2><p>{study.problem}</p></section>
              <section><h2>Approach</h2><p>{study.approach}</p></section>
              <section><h2>Result</h2><p>{study.result}</p></section>
              <section><h2>Built with</h2><ul>{study.stack.map((s) => <li key={s}>{s}</li>)}</ul></section>
            </div>
            <Link href={`/work/${next.slug}`} className="case-next">
              <span>Next project</span>
              <strong>{next.name}</strong>
            </Link>
          </main>
        </div>
      </div>
    </div>
  );
}
