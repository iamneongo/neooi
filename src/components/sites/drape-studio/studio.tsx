"use client";

import { ArrowUpRight, ChevronDown, FlaskConical, Handshake, Repeat2, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";
import { memo, useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, RefObject } from "react";
import styles from "./studio.module.css";
import { useScrollFrame } from "./motion";

const assets = "/sites/drape-studio";
const name = "Kedhareswer";
const navItems = [
  ["Home", "#top"], ["Work", "#work"], ["Process", "#process"], ["Reach", "#network"], ["About", "#about"],
] as const;
const pillars = [
  ["Tailored support", "Kedhareswer works closely with you from first sketch to launch, with clear notes and quick replies at every stage.", Handshake, 1],
  ["Rapid delivery", "Lean scopes and a tested component kit keep turnaround fast and launch dates reliable.", Truck, 2],
  ["Quality assurance", "Every build is checked across browsers, screen sizes and reduced-motion settings before it ships.", ShieldCheck, 3],
  ["Research backed", "Decisions start from your users and your numbers, then get tested against both.", FlaskConical, 4],
  ["Long-term care", "After launch Kedhareswer stays on for fixes, small features and the next round of ideas.", Repeat2, 1],
] as const;
const textures = ["Teal satin", "Crimson silk", "Olive sheen", "Lilac charmeuse", "Tangerine silk", "Champagne satin", "Cobalt silk", "Blush satin", "Emerald silk"];
const finishes = ["Perforated", "Carbon twill", "Quilted", "Crackle", "Croc emboss", "Knit mesh", "Brushed metal", "Honeycomb", "Suede"];
const industries = [
  ["Footwear", "Drop pages and product stories for sneaker and shoe labels."],
  ["Handbags", "Lookbooks and storefronts for bags and accessories."],
  ["Audio", "Launch sites for headphones and speakers, sound-first."],
  ["Interiors", "Catalogues for furniture makers, built to browse slowly."],
  ["Automotive", "Configurator screens and spec pages for seating and trim."],
  ["Sport", "Team and equipment sites that load fast on the field."],
] as const;
const letterGroups = [
  [["Y", 18, 13], ["O", 49, 13], ["U", 77, 13], ["D", 18, 49], ["E", 77, 49], ["S", 17, 86], ["I", 39, 86], ["G", 57, 86], ["N", 77, 86]],
  [["I", 50, 15], ["D", 37, 61], ["E", 63, 61], ["L", 22, 86], ["I", 36, 86], ["V", 50, 86], ["E", 64, 86], ["R", 78, 86]],
] as const;

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const number = (value: number) => String(value).padStart(2, "0");

function useScene(ref: RefObject<HTMLElement | null>, draw: (section: HTMLElement, progress: number, layoutChanged: boolean) => void) {
  const geometry = useRef({ top: 0, travel: 1, previous: -1 });
  useScrollFrame(({ y, layoutChanged }) => {
    const section = ref.current;
    const pin = section?.firstElementChild;
    if (!section || !pin) return;
    const metrics = geometry.current;
    if (layoutChanged) {
      const bounds = section.getBoundingClientRect();
      metrics.top = bounds.top + y;
      metrics.travel = Math.max(1, bounds.height - pin.getBoundingClientRect().height);
    }
    const progress = clamp((y - metrics.top) / metrics.travel);
    if (progress === metrics.previous && !layoutChanged) return;
    metrics.previous = progress;
    draw(section, progress, layoutChanged);
  });
}

function Mark({ glass = false }: { glass?: boolean }) {
  const gradient = useId();
  return (
    <svg className={glass ? styles.glassMark : styles.mark} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      {glass && <defs><linearGradient id={gradient} x1="12%" y1="0%" x2="84%" y2="100%">
        <stop stopColor="#fff" stopOpacity=".62" />
        <stop offset=".52" stopColor="#e38484" stopOpacity=".23" />
        <stop offset="1" stopColor="#fff" stopOpacity=".45" />
      </linearGradient></defs>}
      <path
        d="M50 9a22 22 0 0 1 21 28 22 22 0 1 1-21 37 22 22 0 1 1-21-37A22 22 0 0 1 50 9ZM50 21a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM33.5 50a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM66.5 50a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z"
        fill={glass ? `url(#${gradient})` : "currentColor"} fillRule="evenodd"
        stroke={glass ? "#fff" : "none"} strokeOpacity=".8" strokeWidth=".38"
      />
      {glass && <path d="M50 12a19 19 0 0 1 18 27 19 19 0 1 1-18 32 19 19 0 1 1-18-32A19 19 0 0 1 50 12ZM50 18a13 13 0 1 0 0 26 13 13 0 0 0 0-26ZM33.5 47a13 13 0 1 0 0 26 13 13 0 0 0 0-26ZM66.5 47a13 13 0 1 0 0 26 13 13 0 0 0 0-26Z" stroke="#fff" strokeOpacity=".64" strokeWidth=".35" />}
    </svg>
  );
}

export function Intro() {
  return (
    <div className={styles.intro} aria-hidden="true">
      <div className={styles.introPaper}>
        <p className={styles.introName}>{name}</p>
        <div className={styles.introCenter}>
          <svg className={styles.introRing} viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" />
            <circle cx="50" cy="50" r="48" pathLength="1" />
          </svg>
          <div className={styles.introEmblem}><Mark /></div>
          <small>Loading</small>
        </div>
        <p className={styles.introCaption}>Kedhareswer designs and builds websites<br />for brands around the world.</p>
      </div>
    </div>
  );
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState("en");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const sections = useRef<{ id: string; theme: string; top: number; bottom: number }[]>([]);
  useScrollFrame(({ y, layoutChanged }) => {
    if (layoutChanged) {
      sections.current = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"), (section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return { id: section.id, theme: section.dataset.tone ?? "dark", top: top + y, bottom: bottom + y };
      });
    }
    const current = sections.current.find(({ top, bottom }) => top <= y + 36 && bottom > y + 36);
    if (header.current) {
      const theme = current?.theme ?? "dark";
      const home = String(current?.id === "top");
      if (header.current.dataset.theme !== theme) header.current.dataset.theme = theme;
      if (header.current.dataset.home !== home) header.current.dataset.home = home;
    }
  });
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }
    function onPointer(event: globalThis.PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={header} className={styles.nav} data-theme="dark" data-home="true">
      <a href="#top" className={styles.brand} aria-label={`${name}, back to top`}><Mark />{name}</a>
      <div className={styles.languages} aria-label="Language">
        <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>Eng</button>
        <button type="button" lang="hi" aria-pressed={language === "hi"} onClick={() => setLanguage("hi")}>हिन्दी</button>
      </div>
      <nav className={styles.links} aria-label="Sections">
        {navItems.map(([label, href]) => <a href={href} key={href}>{label}{label === "Work" && <ChevronDown size={9} aria-hidden="true" />}</a>)}
      </nav>
      <button type="button" ref={toggle} className={styles.menuButton} aria-label="Menu" aria-expanded={open} aria-controls="studio-menu" onClick={() => setOpen(!open)}>
        <span aria-hidden="true" />
      </button>
      <nav id="studio-menu" className={styles.menu} aria-label="All sections" inert={!open} data-open={open} data-native-scroll>
        {[...navItems, ["Contact", "#letter"]].map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </header>
  );
}

function WorkLink() {
  function followPointer(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const link = event.currentTarget;
    const bounds = link.getBoundingClientRect();
    link.style.setProperty("--hover-x", `${((event.clientX - bounds.left) / bounds.width - .5) * 10}px`);
    link.style.setProperty("--hover-y", `${((event.clientY - bounds.top) / bounds.height - .5) * 8}px`);
  }
  function reset(event: PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.removeProperty("--hover-x");
    event.currentTarget.style.removeProperty("--hover-y");
  }
  return <a className={styles.pill} href="#work" onPointerMove={followPointer} onPointerLeave={reset}>Browse Selected Work<span><ArrowUpRight size={15} aria-hidden="true" /></span></a>;
}

export function Hero() {
  const mark = useRef<HTMLDivElement>(null);
  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    mark.current?.style.setProperty("--tilt-x", `${(0.5 - (event.clientY - top) / height) * 14}deg`);
    mark.current?.style.setProperty("--tilt-y", `${((event.clientX - left) / width - 0.5) * 14}deg`);
  }
  function reset() {
    mark.current?.style.removeProperty("--tilt-x");
    mark.current?.style.removeProperty("--tilt-y");
  }

  return (
    <section id="top" className={styles.hero} aria-label="Introduction" data-tone="dark" onPointerMove={tilt} onPointerLeave={reset}>
      <div className={styles.heroImageWrap}><Image className={styles.heroImage} src={`${assets}/hero.webp`} alt="Deep red leather draped in soft waves" fill sizes="100vw" preload unoptimized /></div>
      <div className={styles.heroWash} />
      <div className={styles.heroMark} ref={mark}><Mark glass /></div>
      <div className={styles.heroContent}>
        <h1><span><b>You Design.</b></span><span><b>I Deliver.</b></span></h1>
        <div className={styles.heroInfo}>
          <div>
            <p className={styles.heroLead}>Design and front-end, end to end</p>
            <p>Kedhareswer shapes brand sites and product interfaces, then builds them to ship.</p>
          </div>
          <WorkLink />
        </div>
      </div>
    </section>
  );
}

function SceneMeta({ first, topic, last }: { first: string; topic: string; last: string }) {
  return <div aria-hidden="true" className={styles.meta}><span>{first}</span><span>{topic}</span><span>(kedhareswer) <b>✦</b></span><span>{last}</span></div>;
}

export function Pillars() {
  const region = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const distance = useRef(0);
  useScene(region, (section, progress, layoutChanged) => {
    if (!track.current) return;
    if (layoutChanged) distance.current = Math.max(0, track.current.scrollWidth - section.clientWidth);
    section.style.setProperty("--progress", String(progress));
    track.current.style.setProperty("--track-offset", `${-distance.current * progress}px`);
  });
  return (
    <section className={styles.pillars} id="process" ref={region} aria-label="How Kedhareswer works" data-tone="dark">
      <div className={styles.pin}>
        <div className={styles.pillarImage}><Image src={`${assets}/perf.webp`} alt="" fill sizes="100vw" unoptimized /></div>
        <h2 className={styles.sectionTitle}>Core brand<br /><em>pillars.</em></h2>
        <div className={styles.track} ref={track}>
          {pillars.map(([title, description, Icon, image], i) => (
            <article className={styles.card} key={title}>
              <div className={styles.cardCopy}>
                <h3>{title}</h3>
                <span className={styles.cardIcon}><Icon size={23} strokeWidth={1.35} aria-hidden="true" /></span>
                <p>{description}</p>
              </div>
              <div className={styles.cardArt}>
                <Image src={`${assets}/m${image}.webp`} alt="" fill sizes="(max-width: 760px) 80vw, 280px" unoptimized />
                <span aria-hidden="true">{number(i + 1)}</span>
              </div>
            </article>
          ))}
        </div>
        <SceneMeta first="(2026)" topic="(pillars.05)" last="(sc.02)" />
      </div>
    </section>
  );
}

export function Wordmark() {
  return (
    <section className={styles.wordmark} aria-label={name} data-tone="light">
      <div aria-hidden="true">{Array.from(name, (letter, i) => <span key={i}>{letter}</span>)}</div>
    </section>
  );
}

export function Scatter() {
  const region = useRef<HTMLElement>(null);
  useScene(region, (section, progress) => section.style.setProperty("--progress", String(progress)));
  return (
    <section className={styles.scatter} ref={region} aria-label="You design. I deliver." data-tone="dark">
      <div className={`${styles.pin} ${styles.grid}`}>
        <div className={styles.scatterStage} aria-hidden="true">
          {letterGroups.map((letters, group) => letters.map(([letter, x, y], i) => (
            <span key={`${group}-${i}`} data-group={group} style={{ left: `${x}%`, top: `${y}%`, "--start": group ? .5 + i * .024 : .28 + i * .022 } as CSSProperties}>{letter}</span>
          )))}
          <b>{name}</b>
        </div>
      </div>
    </section>
  );
}

const SwatchWheel = memo(function SwatchWheel({ kind, labels }: { kind: "sc" | "sf"; labels: string[] }) {
  return (
    <div className={styles.wheel} data-side={kind} aria-hidden="true">
      {Array.from({ length: 36 }, (_, i) => {
        const index = i % labels.length;
        const angle = i * 10 + (kind === "sf" ? 180 : 0);
        return (
          <div className={styles.swatch} key={i} style={{ "--angle": `${angle}deg` } as CSSProperties}>
            <div><Image src={`${assets}/${kind}${index + 1}.webp`} alt="" fill sizes="121px" unoptimized /></div>
            <span>{labels[index]}</span>
          </div>
        );
      })}
    </div>
  );
});

export function Textures() {
  const region = useRef<HTMLElement>(null);
  const [active, setActive] = useState(4);
  useScene(region, (element, progress) => {
    const angle = -40 + 110 * progress;
    element.style.setProperty("--wheel-angle", `${angle}deg`);
    const index = Math.round(-angle / 10);
    const next = (index + textures.length) % textures.length;
    if (next !== active) setActive(next);
  });
  return (
    <section className={styles.textures} ref={region} aria-label="Design without limitations" data-tone="dark">
      <div className={`${styles.pin} ${styles.grid} ${styles.darkGlow}`}>
        <SwatchWheel kind="sc" labels={textures} />
        <SwatchWheel kind="sf" labels={finishes} />
        <h2 className={styles.textureTitle}>Design without<br />limitations.</h2>
        <span className={styles.textureLabel}>Textures<sup>°</sup></span>
        <span className={styles.finishLabel}><sup>°</sup>Finishes</span>
        <div className={styles.textureFrame}>
          <div>
            {textures.map((title, i) => <Image key={title} src={`${assets}/sc${i + 1}.webp`} alt={i === active ? `${title} swatch` : ""} fill sizes="340px" unoptimized data-active={i === active} />)}
          </div>
        </div>
        <div className={styles.texturesFoot}>
          <p>Bring your ideas to life with endless palettes, textures and motion combinations.</p>
          <WorkLink />
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  const region = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useScene(region, (section, progress) => {
    section.style.setProperty("--progress", String(progress));
    const next = Math.min(industries.length - 1, Math.floor(progress * industries.length));
    if (next !== active) setActive(next);
  });
  return (
    <section id="work" className={styles.industries} ref={region} aria-label="Industries Kedhareswer serves" data-tone="dark">
      <div className={`${styles.pin} ${styles.grid} ${styles.darkGlow}`}>
        <h2 className={styles.sectionTitle}>Industries<br /><em>I serve.</em></h2>
        <div className={styles.industryRing}>
          <div className={styles.disc} aria-hidden="true" />
          {industries.map(([title], i) => (
            <div key={title} className={styles.product} data-active={active === i} style={{ "--out-angle": i < active ? "-24deg" : "24deg" } as CSSProperties}>
              <Image src={`${assets}/p${i + 1}.webp`} alt={active === i ? title : ""} fill sizes="(max-width: 760px) 300px, 543px" unoptimized />
            </div>
          ))}
        </div>
        <p className={styles.counter}>{number(active + 1)}<small>/{number(industries.length)}</small></p>
        <div className={styles.industryLabel}><p>{industries[active][0]}</p><p>{industries[active][1]}</p></div>
        <SceneMeta first="▲(sc.14)" topic="▲(industries)" last="(2026)▲" />
        <div className={styles.ruler} aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
