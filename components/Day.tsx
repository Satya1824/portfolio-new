"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import { projects } from "@/data/projects";
import { chapters, site } from "@/data/site";
import { gsap, ScrollSmoother, ScrollTrigger, SplitText, useGSAP } from "./gsap";
import ProjectArt from "./ProjectArt";

// The whole page is one pinned stage driven by one timeline. One unit of
// timeline is one step of the day; SCREENS_PER_UNIT sets how far you scroll for it.
const SCREENS_PER_UNIT = 0.85;
const STORY = 1;
const TILT = STORY + chapters.length;
const PROJECTS = TILT + 1;
const DUSK = PROJECTS + projects.length;
const END = DUSK + 1.3;

const DIAL_STEP = 17;
const dialAngle = (i: number) => (i - (projects.length - 1) / 2) * DIAL_STEP;

const HORIZON = 64; // % of the stage, morning
const DUSK_HORIZON = 70;

const FIRST_YEAR = Number(chapters[0].when.slice(-4));
const THIS_YEAR = Number(chapters[chapters.length - 1].when.slice(-4));

// The loading screen plays once per page load, not on every return from a case study.
let sunHasRisen = false;

const stops: Record<string, number> = {
  "#top": 0,
  "#story": STORY + 0.5,
  "#projects": PROJECTS + 0.35,
  "#contact": END,
  ...Object.fromEntries(chapters.map((c, i) => [`#${c.id}`, STORY + i + 0.5])),
  ...Object.fromEntries(projects.map((p, i) => [`#${p.slug}`, PROJECTS + i + 0.35])),
};

export default function Day() {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [chapter, setChapter] = useState(0);

  const scrollFor = (hash: string) => {
    const st = trigger.current;
    return st ? st.start + (stops[hash] / END) * (st.end - st.start) : 0;
  };

  // In the pinned layout sections share one screen, so links travel along the timeline.
  const travel = (e: MouseEvent<HTMLAnchorElement>) => {
    const hash = e.currentTarget.hash;
    if (!trigger.current || !(hash in stops)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    window.history.replaceState(window.history.state, "", hash);
    const smoother = ScrollSmoother.get();
    const top = scrollFor(hash);
    const state = { y: window.scrollY };
    gsap.to(state, {
      y: top,
      duration: gsap.utils.clamp(0.6, 2.4, Math.abs(top - state.y) / 3000),
      ease: "power2.inOut",
      overwrite: true,
      onUpdate: () => (smoother ? smoother.scrollTop(state.y) : window.scrollTo(0, state.y)),
    });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        document.documentElement.dataset.live = "";
        ScrollSmoother.create({ wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: 1.2 });

        const W = () => window.innerWidth;
        const H = () => document.querySelector<HTMLElement>(".stage")!.offsetHeight;
        const sunSize = () => document.querySelector<HTMLElement>(".sun")!.offsetWidth;
        const portrait = () => W() < H();

        /* Load: the sun comes up and the name stands on the horizon. */
        const name = SplitText.create(".name span", { type: "chars", aria: "none" });
        const intro = gsap
          .timeline({ paused: true, defaults: { ease: "power3.out", duration: 1.6 } })
          .from(".rings i", { scale: 0.2, stagger: 0.09 }, 0)
          .from(name.chars, { yPercent: 120, duration: 1.1, stagger: 0.05 }, 0.25)
          .from(".cast", { scaleY: 0, duration: 1.4 }, 0.7)
          .from(".hero-copy > *", { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.1 }, 1.1);

        /* Loading: the years run up to today while the sun rises into the opening scene. */
        gsap.set(".loader", { animation: "none" }); // the CSS failsafe is only for when this never runs
        const year = { value: FIRST_YEAR };
        const yearLabel = document.querySelector<HTMLElement>(".loader-year")!;
        const loader = gsap
          .timeline({
            paused: true,
            onComplete: () => {
              sunHasRisen = true;
              ScrollSmoother.get()?.paused(false);
              intro.play();
            },
          })
          .to(".loader-line", { scaleX: 1, duration: 1.9, ease: "power1.inOut" }, 0)
          .to(year, {
            value: THIS_YEAR,
            duration: 1.9,
            ease: "power1.inOut",
            onUpdate: () => { yearLabel.textContent = String(Math.round(year.value)); },
          }, 0)
          .to(".loader-sun", { y: 0, yPercent: 0, duration: 2.2, ease: "power2.inOut" }, 0.4)
          .to(".loader", { keyframes: { backgroundColor: ["#0C2530", "#3F3B52", "#E0A48C"] }, duration: 2, ease: "none" }, 0.5)
          .to(".loader-ground", { keyframes: { backgroundColor: ["#2B3520", "#4A5833", "#AEBB8C"] }, duration: 2, ease: "none" }, 0.5)
          .to(".loader-year", { yPercent: 40, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, 1.85)
          .to(".loader-line", { autoAlpha: 0, duration: 0.4 }, 1.85)
          .set(".loader", { autoAlpha: 0 }, 2.65);

        // Arriving part-way through the day (a link or a reload) skips the sunrise.
        let live = true;
        if (sunHasRisen || window.location.hash in stops || window.scrollY > 0) {
          loader.progress(1);
        } else {
          ScrollSmoother.get()?.paused(true);
          const patience = new Promise((done) => setTimeout(done, 2500));
          Promise.race([document.fonts.ready, patience]).then(() => { if (live) loader.play(); });
        }

        /* Resting state of everything that waits off stage. */
        gsap.set(".sun", { xPercent: -50, yPercent: -50 });
        gsap.set(".ground", { y: 0, yPercent: HORIZON }); // y: 0 clears the CSS starting offset
        gsap.set(".object, .object-shadow", { scaleY: 0, transformOrigin: "50% 100%" });
        gsap.set(".story, .chapter, .projects, .contact, .dial, .dusk-ring", { autoAlpha: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: ".stage",
            start: "top top",
            end: () => `+=${window.innerHeight * SCREENS_PER_UNIT * END}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            const t = tl.time();
            setActive(gsap.utils.clamp(0, projects.length - 1, Math.floor(t - PROJECTS + 0.15)));
            setChapter(gsap.utils.clamp(0, chapters.length - 1, Math.floor(t - STORY + 0.1)));
          },
        });
        trigger.current = tl.scrollTrigger!;

        /* Opening: the day rewinds to the night before 2021. */
        const first = chapters[0];
        tl.set(".sun", { x: () => W() / 2, y: () => H() * (HORIZON / 100) - sunSize() / 3, immediateRender: true }, 0)
          .to(".hero-copy", { y: -30, autoAlpha: 0, duration: 0.3 }, 0.05)
          .to(".name", { yPercent: 130, duration: 0.75, ease: "power1.in" }, 0.1)
          .to(".name-shadow", { scaleY: 0, duration: 0.75, ease: "power1.in" }, 0.1)
          .to(".name-shadow", { color: first.shade, duration: 0.5 }, 0.2)
          .to(".rings", { scale: 0, duration: 0.8, ease: "power1.in" }, 0.1)
          .to(".sun", { y: () => H() * (HORIZON / 100) + sunSize() * 0.6, scale: 0.55, duration: 0.8 }, 0.1)
          .to(".sky", { backgroundColor: first.sky, duration: 0.7 }, 0.25)
          .to(".ground", { backgroundColor: first.ground, duration: 0.7 }, 0.25)
          .to(".site-nav", { color: first.ink, duration: 0.3 }, 0.5)
          .set(".story", { autoAlpha: 1 }, STORY - 0.1)
          .set(".hero", { autoAlpha: 0 }, STORY);

        /* Story: the sun climbs while each chapter builds something on the horizon. */
        tl.set(".sun", { x: () => W() * (portrait() ? 0.7 : 0.6) }, STORY - 0.05)
          .to(".sun", { x: () => W() * (portrait() ? 0.82 : 0.84), duration: chapters.length }, STORY)
          .to(".sun", { y: () => H() * (portrait() ? 0.42 : 0.22), duration: chapters.length, ease: "sine.out" }, STORY)
          .fromTo(".ticks-fill", { scaleX: 0 }, { scaleX: 1, duration: chapters.length }, STORY);

        const items = gsap.utils.toArray<HTMLElement>(".chapter");
        const objects = gsap.utils.toArray<HTMLElement>(".object");
        const shadows = gsap.utils.toArray<HTMLElement>(".object-shadow");
        chapters.forEach((c, i) => {
          const at = STORY + i;
          const title = SplitText.create(items[i].querySelector("h3")!, { type: "chars", mask: "chars" });
          if (i > 0) {
            tl.to(".sky", { backgroundColor: c.sky, duration: 0.35 }, at - 0.15)
              .to(".ground", { backgroundColor: c.ground, duration: 0.35 }, at - 0.15)
              .to(".site-nav", { color: c.ink, duration: 0.2 }, at - 0.1);
          }
          tl.set(".objects path", { fill: c.object }, at - 0.02)
            .set(".object-shadows path", { fill: c.shade }, at - 0.02)
            .set(items[i], { autoAlpha: 1 }, at - 0.05)
            .from(title.chars, { yPercent: 110, duration: 0.2, stagger: 0.012, ease: "power2.out" }, at - 0.05)
            .from(items[i].querySelector("p"), { y: 30, autoAlpha: 0, duration: 0.22, ease: "power2.out" }, at + 0.06)
            .to(objects[i], { scaleY: 1, duration: 0.3, ease: "back.out(1.6)" }, at);
          // Shadows fall away from the sun, and shorten as it gets higher.
          const length = (k: number) => -(1.25 - 0.8 * k);
          const lean = (k: number) => 36 * k - 48;
          const k0 = (i + 0.3) / chapters.length;
          tl.fromTo(shadows[i], { scaleY: 0, skewX: lean(i / chapters.length) }, { scaleY: length(k0), skewX: lean(k0), duration: 0.3 }, at)
            .to(shadows[i], { scaleY: length(1), skewX: lean(1), duration: chapters.length - i - 0.3 }, at + 0.3);
          const last = i === chapters.length - 1;
          tl.to(items[i], { autoAlpha: 0, y: -40, duration: 0.14, ease: "power1.in" }, at + (last ? 0.92 : 0.8));
        });

        /* Noon: the camera tips over until the ground fills the view. */
        tl.to(".ticks", { autoAlpha: 0, duration: 0.15 }, TILT - 0.05)
          .to(".ground", { yPercent: 0, duration: 0.8, ease: "power2.inOut" }, TILT)
          .to(".ground", { backgroundColor: "#AEBB8C", duration: 0.5 }, TILT)
          .to(objects, { scaleY: 0, duration: 0.45, ease: "power1.in" }, TILT)
          .to(shadows, { scaleY: 0, duration: 0.45, ease: "power1.in" }, TILT)
          .to(".sun", { y: () => -sunSize(), duration: 0.6, ease: "power1.in" }, TILT)
          .set(".dial", { autoAlpha: 1 }, TILT + 0.1)
          .fromTo(
            ".dial",
            { rotationX: 80, y: () => H() * 0.75, transformPerspective: 1400 },
            { rotationX: 0, y: 0, duration: 0.8, ease: "power2.inOut" },
            TILT + 0.1,
          )
          .set(".projects", { autoAlpha: 1 }, TILT + 0.6)
          .set(".story", { autoAlpha: 0 }, TILT + 0.6)
          .from(".hour", { autoAlpha: 0, duration: 0.2, stagger: 0.03 }, TILT + 0.65)
          .from(".previews", { x: 80, autoAlpha: 0, duration: 0.3, ease: "power2.out" }, TILT + 0.7);

        /* Afternoon: the shadow sweeps from project to project. */
        tl.fromTo(".hand", { rotation: dialAngle(0) - 40 }, { rotation: dialAngle(0), duration: 0.35, ease: "power2.out" }, TILT + 0.65);
        projects.slice(1).forEach((_, i) => {
          tl.to(".hand", { rotation: dialAngle(i + 1), duration: 0.3, ease: "power2.inOut" }, PROJECTS + i + 0.7);
        });

        /* Dusk. */
        tl.to(".projects", { autoAlpha: 0, x: -60, duration: 0.25 }, DUSK)
          .to(".dial", { xPercent: -130, rotation: -30, duration: 0.6, ease: "power2.in" }, DUSK)
          .set(".sky", { backgroundColor: "#0C2530" }, DUSK)
          .set(".sun", { x: () => W() * 0.76, y: () => H() * 0.45, scale: 0.93 }, DUSK)
          .set(".sun i", { backgroundColor: "#E0A48C" }, DUSK)
          .set(".dusk-ring", { autoAlpha: 1 }, DUSK)
          .to(".ground", { yPercent: DUSK_HORIZON, duration: 0.8, ease: "power2.inOut" }, DUSK + 0.2)
          .to(".ground", { backgroundColor: "#4A5833", duration: 0.12 }, DUSK + 0.12)
          .to(".site-nav", { color: "#F9EFD0", duration: 0.12 }, DUSK + 0.3)
          .to(".sun", { y: () => H() * (DUSK_HORIZON / 100) + sunSize() * 0.1, duration: 0.8 }, DUSK + 0.4)
          .set(".contact", { autoAlpha: 1 }, DUSK + 0.55)
          .from(".contact-lead > *", { y: 50, autoAlpha: 0, duration: 0.35, stagger: 0.1, ease: "power2.out" }, DUSK + 0.6)
          .from(".contact-links", { autoAlpha: 0, duration: 0.25 }, DUSK + 0.85)
          .set({}, {}, END);

        // Resizing or rotating keeps you at the same moment of the day.
        const moveTo = (y: number) => {
          const smoother = ScrollSmoother.get();
          if (smoother) smoother.scrollTop(y);
          else window.scrollTo(0, y);
        };
        const st = tl.scrollTrigger!;
        let progress = 0;
        const remember = () => { progress = st.progress; };
        const restore = () => {
          if (progress > 0) moveTo(st.start + progress * (st.end - st.start));
        };

        const { hash } = window.location;
        if (hash in stops) {
          ScrollTrigger.refresh();
          moveTo(scrollFor(hash));
        }
        ScrollTrigger.addEventListener("refreshInit", remember);
        ScrollTrigger.addEventListener("refresh", restore);

        return () => {
          live = false;
          ScrollTrigger.removeEventListener("refreshInit", remember);
          ScrollTrigger.removeEventListener("refresh", restore);
          trigger.current = null;
          delete document.documentElement.dataset.live;
        };
      });
    },
    { scope: root },
  );

  const shape = (d: string) => (
    <svg viewBox="0 0 120 120"><path fillRule="evenodd" d={d} /></svg>
  );

  return (
    <div ref={root} id="top">
      <div className="loader" aria-hidden="true">
        <div className="loader-sun" />
        <div className="loader-ground">
          <div className="loader-line" />
          <div className="loader-year">{FIRST_YEAR}</div>
        </div>
      </div>
      <noscript><style>{".loader{display:none}"}</style></noscript>
      <nav className="site-nav" aria-label="Main">
        <a href="#top" onClick={travel} className="site-nav-name">{site.name}</a>
        <div>
          <a href="#story" onClick={travel}>Story</a>
          <a href="#projects" onClick={travel}>Projects</a>
          <a href="#contact" onClick={travel}>Contact</a>
        </div>
      </nav>

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="stage">
            <div className="scene" aria-hidden="true">
              <div className="sky" />
              <div className="rings"><i /><i /><i /></div>
              <div className="dusk-ring" />
              <div className="sun"><i /></div>
              <div className="ground">
                <div className="horizon">
                  <div className="name-shadow">
                    <div className="cast">
                      <span className="cast-near"><b>SATYA</b> <b>PRAKASH</b></span>
                      <span className="cast-far"><b>SATYA</b> <b>PRAKASH</b></span>
                    </div>
                  </div>
                  <div className="objects object-shadows">
                    {chapters.map((c) => <div key={c.id} className="object-shadow">{shape(c.shape)}</div>)}
                  </div>
                  <div className="objects">
                    {chapters.map((c) => <div key={c.id} className="object">{shape(c.shape)}</div>)}
                  </div>
                </div>
              </div>
            </div>

            <section className="hero">
              <div className="name-window">
                <h1 className="name" aria-label={site.name}><span>SATYA</span> <span>PRAKASH</span></h1>
              </div>
              <div className="hero-copy">
                <p>{site.intro}</p>
                <a href="#story" onClick={travel}>Scroll back to 2021</a>
              </div>
            </section>

            <section className="story" id="story" aria-labelledby="story-title">
              <h2 id="story-title" className="sr-only">Story</h2>
              <ol>
                {chapters.map((c) => (
                  <li key={c.id} id={c.id} className="chapter" style={{ "--sky": c.sky, "--ink": c.ink } as React.CSSProperties}>
                    <h3>{c.when}</h3>
                    <p>{c.text}</p>
                  </li>
                ))}
              </ol>
              <div className="ticks" style={{ color: chapters[chapter].groundInk }}>
                <div className="ticks-line"><div className="ticks-fill" /></div>
                {chapters.map((c, i) => (
                  <a key={c.id} href={`#${c.id}`} onClick={travel} aria-current={i === chapter ? "step" : undefined}>{c.when}</a>
                ))}
              </div>
            </section>

            <div className="dial">
              <div className="plate" aria-hidden="true"><div className="hand" /></div>
              <div className="gnomon" aria-hidden="true" />
              {projects.map((p, i) => (
                <a
                  key={p.slug}
                  href={`#${p.slug}`}
                  onClick={travel}
                  className="hour"
                  aria-current={i === active ? "true" : undefined}
                  style={{ rotate: `${dialAngle(i)}deg` }}
                >
                  {p.name}
                </a>
              ))}
            </div>

            <section className="projects" id="projects" aria-labelledby="projects-title">
              <h2 id="projects-title">Projects, told by the shadow</h2>
              <div className="previews">
                {projects.map((p, i) => (
                  <article key={p.slug} id={p.slug} className="preview" data-active={i === active || undefined}>
                    <ProjectArt project={p} />
                    <div className="preview-copy">
                      <h3>{p.name}</h3>
                      <p className="preview-kind">{p.kind}{p.sample && <span>Sample project</span>}</p>
                      <p>{p.summary}</p>
                      {p.caseStudy && <Link href={`/work/${p.slug}`} className="button">Read the case study</Link>}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="contact" id="contact" aria-labelledby="contact-title">
              <div className="contact-lead">
                <h2 id="contact-title">Got something to build?</h2>
                <p>Tell me what it is, who it is for, and when you need it. Websites and mobile apps are what I do best.</p>
              </div>
              <footer className="contact-links">
                <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
                <div>
                  {site.links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
                </div>
              </footer>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
