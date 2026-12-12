"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import styles from "./closing.module.css";

const email = "kedhareswer.12110626@gmail.com";
const mailTo = `mailto:${email}`;

const sections = [
  ["Home", "#top"],
  ["Work", "#work"],
  ["Process", "#process"],
  ["Reach", "#network"],
  ["About", "#about"],
] as const;

export function Newsletter() {
  const [validEmail, setValidEmail] = useState(false);
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const ready = validEmail && consent;

  useEffect(() => {
    if (submitted) confirmation.current?.focus({ preventScroll: true });
  }, [submitted]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || !event.currentTarget.reportValidity()) return;
    setSubmitted(true);
  }

  return (
    <section id="letter" className={styles.newsletter} data-tone="light" aria-label="Newsletter">
      <div className={styles.guides} aria-hidden="true" />
      {([0, 5] as const).map((start) => (
        <div key={start} className={styles.ticks} data-side={start === 0 ? "left" : "right"} aria-hidden="true">
          {Array.from({ length: 5 }, (_, position) => (
            <span key={position}>{String(start + position + 1).padStart(2, "0")}</span>
          ))}
        </div>
      ))}
      <form className={`${styles.envelope} ${submitted ? styles.sent : ""}`} onSubmit={handleSubmit}>
        <div className={styles.envelopeBack} aria-hidden="true" />
        <div className={styles.thanks} aria-hidden={!submitted}>
          <div className={styles.thanksLeather} />
          <div className={styles.thanksNote}>
            {submitted && (
              <>
                <h2 tabIndex={-1} ref={confirmation}>Thank you!</h2>
                <p>This is a preview. Your email was not sent or added to a mailing list.</p>
              </>
            )}
            <span aria-hidden="true">Kedhareswer</span>
          </div>
        </div>
        <div className={styles.letter} aria-hidden={submitted}>
          <h2>
            Sign up for Kedhareswer&apos;s letter today and receive
            <span>new work and notes straight to your inbox.</span>
          </h2>
          <label className={styles.emailLabel}>
            <span className="sr-only">Email</span>
            <input
              type="email"
              autoComplete="email"
              placeholder="Email"
              required
              disabled={submitted}
              onChange={(event) => setValidEmail(event.currentTarget.validity.valid)}
            />
          </label>
          <label className={styles.consent}>
            <input
              type="checkbox"
              required
              disabled={submitted}
              onChange={(event) => setConsent(event.currentTarget.checked)}
            />
            <span>I agree to receive occasional updates. <em>This preview does not send or save my email.</em></span>
          </label>
        </div>
        <div className={styles.envelopeFront} aria-hidden="true">
          <span className={styles.deboss}><i /><i /><i /></span>
        </div>
        <button className={styles.submit} type="submit" disabled={!ready || submitted} hidden={submitted}>
          Submit <span><ArrowUpRight size={16} aria-hidden="true" /></span>
        </button>
      </form>
      <div className={styles.newsMeta}>
        <span>(2026)</span>
        <span>(letter.01)</span>
        <a href={mailTo}>({email})</a>
        <span>(sc.08)</span>
      </div>
    </section>
  );
}

export function Footer() {
  const [time, setTime] = useState("IST");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });
    const update = () => setTime(`${formatter.format(new Date())} IST`);
    update();
    const timer = window.setInterval(update, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer id="footer" className={styles.footer} data-tone="dark" aria-label="Footer">
      <div className={styles.footerTop}>
        <div>
          <h2>Let&apos;s make<br /><em>something that lasts.</em></h2>
          <a className={styles.footerEmail} href={mailTo}>{email}</a>
        </div>
        <div className={styles.footerColumns}>
          <nav aria-label="Footer sections">
            <h3>Sections</h3>
            {sections.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div>
            <h3>Studio</h3>
            <p>Kedhareswer</p>
            <p>Design + front-end</p>
            <p>India, working worldwide</p>
          </div>
          <div>
            <h3>Now</h3>
            <p>{time}</p>
            <p>Booking projects for 2026</p>
            <p>Replies within a day</p>
          </div>
        </div>
      </div>
      <div className={styles.footerWord} aria-hidden="true">Kedhareswer</div>
      <div className={styles.footerBase}>
        <span>© 2026 Kedhareswer. Designed and built by hand.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
