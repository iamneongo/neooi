"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import styles from "./editorial.module.css";

const assets = "/sites/drape-studio";
const contactEmail = "kedhareswer.12110626@gmail.com";

const locations = [
  {
    tab: "Clients",
    subtitle: "India / UAE / China / Japan",
    places: [
      { name: "India", text: "Home studio of Kedhareswer. Brand sites and product UI, designed and built end to end.", x: 28, y: 33, dx: 22, dy: -158 },
      { name: "UAE", text: "Client 1: a launch site and booking flow, shipped in six weeks.", x: 14, y: 25, dx: -210, dy: -150 },
      { name: "China", text: "Client 2: a product catalogue with a hundred-plus materials, built to filter fast.", x: 63, y: 24, dx: -248, dy: -176 },
      { name: "Japan", text: "Client 3: a quiet, motion-led portfolio for a design studio.", x: 72, y: 22, dx: 26, dy: -40 },
    ],
  },
  {
    tab: "Studio",
    subtitle: "India",
    places: [
      { name: "India", text: "Where Kedhareswer designs, writes the code and tests every page before it ships.", x: 28, y: 33, dx: 24, dy: -150 },
    ],
  },
  {
    tab: "Partners",
    subtitle: "Nepal / Korea",
    places: [
      { name: "Nepal", text: "Project 01: photography and retouching partner for product shoots.", x: 34, y: 22, dx: -250, dy: -140 },
      { name: "Korea", text: "Project 02: motion and 3D partner for launch films.", x: 66, y: 20, dx: 26, dy: -140 },
    ],
  },
];

function EditorialGrid() {
  return (
    <div className={styles.gridOverlay} aria-hidden="true">
      <div className={styles.gridLines}><i /><i /><i /><i /><i /></div>
      <div className={`${styles.ticks} ${styles.ticksLeft}`}>
        <span>01</span><span>02</span><span>03</span><span>04</span><span>05</span>
      </div>
      <div className={`${styles.ticks} ${styles.ticksRight}`}>
        <span>06</span><span>07</span><span>08</span><span>09</span><span>10</span>
      </div>
    </div>
  );
}

export function Globe() {
  const [activeTab, setActiveTab] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const globeRef = useRef<HTMLElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motionPreference.matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.45 });

    updateMotion();
    observer.observe(globe);
    motionPreference.addEventListener("change", updateMotion);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!visible || paused || reducedMotion) return;

    const timer = window.setTimeout(() => {
      setActiveTab((current) => (current + 1) % locations.length);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [activeTab, visible, paused, reducedMotion]);

  function handleTabKey(event: KeyboardEvent<HTMLDivElement>) {
    const lastTab = locations.length - 1;
    const shortcuts: Record<string, number> = {
      ArrowLeft: activeTab === 0 ? lastTab : activeTab - 1,
      ArrowRight: activeTab === lastTab ? 0 : activeTab + 1,
      Home: 0,
      End: lastTab,
    };
    const nextTab = shortcuts[event.key];
    if (nextTab === undefined) return;

    event.preventDefault();
    setActiveTab(nextTab);
    tabs.current[nextTab]?.focus();
  }

  return (
    <section ref={globeRef} id="network" data-tone="light" className={`${styles.section} ${styles.globe}`} aria-labelledby="network-title">
      <div className={styles.blinds} />
      <EditorialGrid />
      <div className={styles.globeCopy}>
        <h2 id="network-title" className={styles.heading}>
          <span className={styles.inkFirst}>A global network</span><br />
          <span className={styles.inkSecond}>built around you.</span>
        </h2>
        <p>Kedhareswer works with teams in every time zone, from first call to launch day.</p>
        <a className={styles.pill} href="#about">About <span><ArrowUpRight size={16} aria-hidden="true" /></span></a>
      </div>
      <div className={styles.earth}>
        <Image fill unoptimized sizes="(max-width: 760px) 118vw, 81vw" src={`${assets}/globe.webp`} alt="Earth seen from space over Asia" />
        {locations.map(({ tab, places }, index) => (
          <div key={tab} id={`network-panel-${index}`} role="tabpanel" aria-labelledby={`network-tab-${index}`} hidden={index !== activeTab}>
            {places.map(({ name, text, x, y, dx, dy }, placeIndex) => {
              const position = {
                "--map-x": `${x}%`,
                "--map-y": `${y}%`,
                "--card-x": `${dx}px`,
                "--card-y": `${dy}px`,
                "--place-delay": `${placeIndex * 120}ms`,
              } as CSSProperties;

              return (
                <div key={name} style={position} className={visible ? styles.visiblePlace : undefined}>
                  <span className={styles.pin} aria-hidden="true" />
                  <div className={styles.placeCard}>
                    <h3>{name}</h3><p>{text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className={styles.tabs} role="tablist" aria-label="Places" onKeyDown={handleTabKey} onFocus={() => setPaused(true)} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}>
        {locations.map(({ tab, subtitle }, index) => (
          <button key={tab} ref={(element) => { tabs.current[index] = element; }} type="button" role="tab" id={`network-tab-${index}`} aria-controls={`network-panel-${index}`} aria-selected={index === activeTab} tabIndex={index === activeTab ? 0 : -1} onClick={() => setActiveTab(index)}>
            {tab}<small>{subtitle}</small>
            {index === activeTab && <span className={visible && !paused ? styles.tabProgress : styles.tabUnderline} aria-hidden="true" />}
          </button>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" data-tone="light" className={`${styles.section} ${styles.contact}`} aria-labelledby="contact-title">
      <div className={styles.blinds} />
      <EditorialGrid />
      <h2 id="contact-title" className={`${styles.heading} ${styles.contactHeading}`}>
        <span className={styles.inkFirst}>Ready to take the</span><br />
        <span className={styles.inkSecond}><em>next</em> step?</span>
      </h2>
      <div className={styles.orbCluster}>
        <span className={`${styles.orb} ${styles.orbTop}`} aria-hidden="true" />
        <span className={`${styles.orb} ${styles.orbRight}`} aria-hidden="true" />
        <span className={`${styles.orb} ${styles.orbLeft}`} aria-hidden="true" />
        <a href={`mailto:${contactEmail}`} className={styles.contactLink}><span>Contact Us</span></a>
      </div>
      <div className={styles.metadata} aria-hidden="true">
        <span>(2026)</span><span>(contact.01)</span><span>(kedhareswer) <b>✦</b></span><span>(sc.04)</span>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" data-tone="light" className={`${styles.section} ${styles.about}`} aria-label="About Kedhareswer">
      <EditorialGrid />
      <div className={styles.letterColumns}>
        <div className={styles.letterColumn}>
          <span className={styles.letter} aria-hidden="true">K</span>
          <p className={styles.aboutNote}>(2026)<small>Every page here is designed and built by Kedhareswer, end to end.</small></p>
          <span className={styles.letter} aria-hidden="true">K</span>
        </div>
        <div className={styles.letterColumn}>
          <ol className={styles.services}>
            {["Brand sites", "Product UI", "Motion", "Front-end"].map((service, index) => (
              <li key={service}><span aria-hidden="true">[0{index + 1}]</span>{service}</li>
            ))}
          </ol>
          <span className={styles.letter} aria-hidden="true">E</span>
          <span className={styles.letter} aria-hidden="true">E</span>
        </div>
        <div className={styles.letterColumn}>
          <span className={styles.letter} aria-hidden="true">/</span>
          <p className={styles.aboutNote}>(kedhareswer)<b aria-hidden="true">✦</b><small>(sc.05)</small></p>
          <span className={styles.letter} aria-hidden="true">/</span>
        </div>
        <div className={styles.letterColumn}>
          <p className={styles.aboutNote}>(Perfect base)<small>For your product.<br />For you.</small></p>
          <span className={styles.letter} aria-hidden="true">D</span>
          <span className={styles.letter} aria-hidden="true">D</span>
        </div>
      </div>
    </section>
  );
}
