"use client";

import { useEffect, useRef, useState } from "react";

const footerLinks = [
  { title: "Explore", links: [["About", "#about"], ["Skills & tools", "#skills"], ["Projects", "#projects"]] },
  { title: "Journey", links: [["Experience", "#experience"], ["Certifications", "#certifications"], ["Back to top", "#top"]] },
];

const socials = [
  { label: "GitHub", href: "https://github.com/Krithik0908", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/krithiksaravanan090802/", icon: "linkedin" },
  { label: "Email", href: "mailto:krithiksaravanan0902@gmail.com", icon: "email" },
  { label: "Resume", href: "/assets/resume/Krithik_S_Resume.pdf", icon: "resume" },
];

function SocialIcon({ name }: { name: string }) {
  if (name === "github") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>;
  }
  if (name === "linkedin") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>;
  }
  if (name === "email") {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3 6.75A2.25 2.25 0 015.25 4.5h13.5A2.25 2.25 0 0121 6.75v10.5a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 17.25V6.75z" /><path strokeLinecap="round" strokeLinejoin="round" d="m3.75 6 7.02 5.265a2 2 0 002.46 0L20.25 6" /></svg>;
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M7 3.5h7l3 3V20.5H7a2 2 0 01-2-2v-13a2 2 0 012-2z" /><path strokeLinecap="round" strokeLinejoin="round" d="M14 3.5v4h3M12 10v6m0 0-2-2m2 2 2-2" /></svg>;
}

export default function BeamWordmarkFooter() {
  const rootRef = useRef<HTMLElement>(null);
  const [beam, setBeam] = useState(58);
  const [visible, setVisible] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.08 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - started) / 1000;
      setBeam(58 + 9 * (0.7 * Math.sin(elapsed * 0.21) + 0.3 * Math.sin(elapsed * 0.077 + 1.3)));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <footer ref={rootRef} id="top" className={`beam-footer ${visible ? "is-visible" : ""}`} style={{ "--beam": `${beam}%` } as React.CSSProperties}>
      <div className="beam-footer__light" aria-hidden="true" />
      <div className="beam-footer__inner">
        <div className="beam-footer__intro">
          <p className="beam-footer__label">CONTACT / CONNECT</p>
          <h2>Let&apos;s build something<br />clear and useful.</h2>
          <p className="beam-footer__muted">Software Engineer · AI Builder · Chennai, India</p>
          <a className="beam-footer__email" href="mailto:krithiksaravanan0902@gmail.com">krithiksaravanan0902@gmail.com</a>
          <div className="beam-footer__socials">
            {socials.map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label} title={social.label} target={social.href.startsWith("http") ? "_blank" : undefined} rel={social.href.startsWith("http") ? "noreferrer" : undefined}><SocialIcon name={social.icon} /></a>
            ))}
          </div>
        </div>

        {footerLinks.map((column) => (
          <nav key={column.title} className="beam-footer__column" aria-label={column.title}>
            <p className="beam-footer__label">{column.title}</p>
            {column.links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          </nav>
        ))}
      </div>

      <div className="beam-footer__wordmark" aria-label="Krithik">Krithik</div>
      <div className="beam-footer__bottom">
        <span>© {year} Krithik. All rights reserved.</span>
        <span>Designed & built by Krithik</span>
      </div>

      <style>{`
        .beam-footer { --bg: 2,4,11; --ink: 238,241,248; --accent: 61,107,255; position: relative; isolation: isolate; overflow: hidden; color: rgb(var(--ink)); background: rgb(var(--bg)); font-family: var(--font-inter), system-ui, sans-serif; }
        .beam-footer::before { content: ""; position: absolute; inset: 0; z-index: -2; background: radial-gradient(80% 80% at 12% 0%, rgba(var(--accent),.2), transparent 60%), radial-gradient(70% 80% at 90% 10%, rgba(54,211,255,.1), transparent 65%), linear-gradient(180deg, #050914, #02040b 70%); }
        .beam-footer::after { content: ""; position: absolute; inset: 0; z-index: -1; opacity: .15; pointer-events: none; background-image: linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px); background-size: 72px 100%; }
        .beam-footer__light { position: absolute; inset: -35%; z-index: -1; pointer-events: none; transform: rotate(-18deg); background: linear-gradient(90deg, transparent 40%, rgba(var(--accent),.02) 47%, rgba(75,211,255,.1) 50%, rgba(var(--accent),.025) 53%, transparent 60%); filter: blur(30px); animation: footer-beam 10s ease-in-out infinite alternate; }
        .beam-footer__inner { position: relative; display: grid; grid-template-columns: minmax(0,1.6fr) repeat(2,minmax(130px,.7fr)); gap: clamp(28px,6vw,88px); max-width: 1120px; margin: 0 auto; padding: clamp(56px,8vw,104px) clamp(20px,6vw,88px) 0; }
        .beam-footer__intro { max-width: 430px; }
        .beam-footer__label { margin: 0 0 16px; padding-bottom: 12px; border-bottom: 1px solid rgba(var(--accent),.55); color: rgb(var(--accent)); font: 600 11px/1 var(--font-jetbrains-mono), monospace; letter-spacing: .16em; text-transform: uppercase; }
        .beam-footer h2 { margin: 0; font: 600 clamp(1.8rem,3.5vw,3.4rem)/1.04 var(--font-space-grotesk), sans-serif; letter-spacing: -.04em; }
        .beam-footer__muted, .beam-footer__email { display: block; margin: 22px 0 0; color: rgba(var(--ink),.6); font-size: 14px; }
        .beam-footer__email { margin-top: 6px; color: rgb(var(--ink)); }
        .beam-footer__email:hover { color: rgb(var(--accent)); }
        .beam-footer__socials { display: flex; gap: 10px; margin-top: 22px; }
        .beam-footer__socials a { display: grid; place-items: center; width: 34px; height: 34px; border: 1px solid rgba(var(--ink),.18); border-radius: 5px; color: rgba(var(--ink),.68); font: 700 10px var(--font-jetbrains-mono), monospace; transition: .25s ease; }
        .beam-footer__socials a:hover { color: white; border-color: rgb(var(--accent)); background: rgba(var(--accent),.18); transform: translateY(-2px); }
        .beam-footer__column { display: flex; flex-direction: column; align-items: flex-start; }
        .beam-footer__column > a { padding: 7px 0; color: rgba(var(--ink),.68); font-size: 14px; transition: color .2s, transform .2s; }
        .beam-footer__column > a:hover { color: white; transform: translateX(5px); }
        .beam-footer__wordmark { position: relative; height: clamp(10rem,24vw,24rem); max-width: 1120px; margin: clamp(58px,9vw,120px) auto 0; padding: 0 clamp(20px,6vw,88px); box-sizing: border-box; overflow: hidden; color: transparent; text-align: left; white-space: nowrap; font: 700 clamp(8rem,27vw,26rem)/.68 var(--font-space-grotesk), sans-serif; letter-spacing: -.1em; background: linear-gradient(180deg, rgba(42,85,190,.9), rgba(5,10,30,.9)); -webkit-background-clip: text; background-clip: text; }
        .beam-footer__wordmark::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(110deg, transparent 30%, rgba(74,211,255,.35) var(--beam), transparent calc(var(--beam) + 9%)); mix-blend-mode: screen; }
        .beam-footer__bottom { display: flex; justify-content: space-between; gap: 16px; max-width: 1120px; margin: 0 auto; padding: 24px clamp(20px,6vw,88px) 28px; border-top: 1px solid rgba(var(--ink),.1); color: rgba(var(--ink),.48); font: 11px var(--font-jetbrains-mono), monospace; }
        @keyframes footer-beam { from { transform: rotate(-18deg) translateX(-4%); } to { transform: rotate(-18deg) translateX(4%); } }
        @media (max-width: 680px) { .beam-footer__inner { grid-template-columns: 1fr 1fr; } .beam-footer__intro { grid-column: 1 / -1; } .beam-footer__bottom { flex-direction: column; } }
        @media (prefers-reduced-motion: reduce) { .beam-footer__light { animation: none; } .beam-footer__socials a, .beam-footer__column > a { transition: none; } }
      `}</style>
    </footer>
  );
}
