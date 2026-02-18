"use client"

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";


const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Geist+Mono:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  .ss-root {
    --bg: #f7f6f3;
    --bg2: #efede8;
    --ink: #0f0f0e;
    --ink2: #3a3a38;
    --ink3: #8a8a85;
    --green: #3d8b37;
    --green-light: #e8f5e7;
    --green-mid: #6ab864;
    --border: rgba(15,15,14,0.09);
    --font-display: 'Bricolage Grotesque', sans-serif;
    --font-mono: 'Geist Mono', monospace;
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font-display);
    overflow-x: hidden;
    min-height: 100vh;
  }

  /* NAV */
  .ss-nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 48px; height: 60px;
    background: rgba(247,246,243,0.82);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border);
  }
  .ss-logo {
    display: flex; align-items: center; gap: 9px;
    font-weight: 700; font-size: 0.95rem; letter-spacing: -0.02em;
  }
  .ss-logo-mark {
    width: 26px; height: 26px; background: var(--ink);
    border-radius: 7px; display: flex; align-items: center; justify-content: center;
  }
  .ss-logo-mark svg { width: 14px; height: 14px; }
  .ss-nav-links { display: flex; gap: 28px; }
  .ss-nav-links a {
    color: var(--ink3); text-decoration: none; font-size: 0.82rem;
    font-weight: 400; letter-spacing: 0.01em;
    transition: color 0.15s;
  }
  .ss-nav-links a:hover { color: var(--ink); }
  .ss-nav-cta {
    background: var(--ink); color: var(--bg); border: none;
    padding: 8px 20px; border-radius: 8px; font-family: var(--font-display);
    font-size: 0.82rem; font-weight: 500; cursor: pointer;
    transition: opacity 0.15s, transform 0.15s;
    letter-spacing: -0.01em;
  }
  .ss-nav-cta:hover { opacity: 0.82; transform: translateY(-1px); }

  /* HERO */
  .ss-hero {
    padding: 140px 48px 80px;
    max-width: 1100px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center;
  }
  .ss-hero-left { display: flex; flex-direction: column; }
  .ss-badge {
    display: inline-flex; align-items: center; gap: 7px;
    background: var(--green-light); color: var(--green);
    padding: 5px 12px; border-radius: 100px;
    font-size: 0.72rem; font-family: var(--font-mono); font-weight: 500;
    letter-spacing: 0.04em; width: fit-content; margin-bottom: 28px;
    animation: fadeUp 0.6s ease both;
  }
  .ss-badge-dot {
    width: 6px; height: 6px; background: var(--green-mid); border-radius: 50%;
    animation: breathe 2s ease-in-out infinite;
  }
  @keyframes breathe {
    0%,100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.7); }
  }
  .ss-headline {
    font-size: clamp(2.8rem, 5vw, 4.4rem); font-weight: 800;
    line-height: 1.0; letter-spacing: -0.04em; margin-bottom: 20px;
    animation: fadeUp 0.6s 0.08s ease both;
  }
  .ss-headline em {
    font-style: italic; font-weight: 300; color: var(--ink2);
  }
  .ss-headline .ss-green { color: var(--green); }
  .ss-sub {
    font-size: 1rem; line-height: 1.65; color: var(--ink3);
    max-width: 400px; margin-bottom: 36px; font-weight: 400;
    animation: fadeUp 0.6s 0.14s ease both;
  }
  .ss-hero-actions {
    display: flex; gap: 12px; flex-wrap: wrap;
    animation: fadeUp 0.6s 0.2s ease both;
  }
  .ss-btn-primary {
    background: var(--ink); color: var(--bg);
    border: none; padding: 13px 28px; border-radius: 10px;
    font-family: var(--font-display); font-size: 0.88rem; font-weight: 600;
    cursor: pointer; letter-spacing: -0.02em;
    transition: opacity 0.15s, transform 0.15s;
    display: flex; align-items: center; gap: 8px;
  }
  .ss-btn-primary:hover { opacity: 0.84; transform: translateY(-2px); }
  .ss-btn-ghost {
    background: transparent; color: var(--ink2);
    border: 1px solid var(--border); padding: 13px 24px; border-radius: 10px;
    font-family: var(--font-display); font-size: 0.88rem; font-weight: 400;
    cursor: pointer; letter-spacing: -0.01em;
    transition: background 0.15s, border-color 0.15s;
  }
  .ss-btn-ghost:hover { background: var(--bg2); border-color: rgba(15,15,14,0.18); }

  /* CANVAS PREVIEW */
  .ss-hero-right { animation: fadeLeft 0.8s 0.2s ease both; }
  @keyframes fadeLeft {
    from { opacity: 0; transform: translateX(32px); }
    to { opacity: 1; transform: translateX(0); }
  }
  .ss-canvas-card {
    background: white; border: 1px solid var(--border);
    border-radius: 18px; overflow: hidden;
    box-shadow: 0 4px 6px rgba(0,0,0,0.04), 0 20px 60px rgba(0,0,0,0.08);
  }
  .ss-canvas-bar {
    padding: 12px 16px; background: #fafaf8;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 14px;
  }
  .ss-wm { display: flex; gap: 6px; }
  .ss-wm span {
    width: 10px; height: 10px; border-radius: 50%; display: block;
  }
  .ss-tools { display: flex; gap: 5px; margin-left: 6px; }
  .ss-tool {
    width: 30px; height: 30px; border-radius: 7px;
    background: transparent; border: 1px solid transparent;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.78rem; color: var(--ink3); cursor: default;
    transition: background 0.15s;
  }
  .ss-tool.on {
    background: var(--green-light); border-color: rgba(61,139,55,0.2); color: var(--green);
  }
  .ss-avatars { margin-left: auto; display: flex; }
  .ss-av {
    width: 26px; height: 26px; border-radius: 50%; border: 2px solid white;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.6rem; font-weight: 700; margin-left: -6px;
    font-family: var(--font-mono);
  }
  .ss-online {
    font-family: var(--font-mono); font-size: 0.65rem; color: var(--ink3);
    margin-left: 10px; white-space: nowrap;
  }
  .ss-canvas-body {
    height: 300px; position: relative; overflow: hidden;
    background: #fdfdfc;
    background-image: radial-gradient(var(--border) 1px, transparent 1px);
    background-size: 22px 22px;
  }
  /* SVG canvas elements */
  .ss-canvas-svg { position: absolute; inset: 0; width: 100%; height: 100%; }

  /* Cursor animations */
  .ss-cur { position: absolute; pointer-events: none; }
  .ss-cur-arrow {
    width: 0; height: 0;
    border-style: solid;
    border-width: 0 5px 14px 5px;
    border-color: transparent transparent currentColor transparent;
    transform: rotate(-30deg);
  }
  .ss-cur-name {
    position: absolute; top: 15px; left: 5px;
    padding: 2px 7px; border-radius: 100px;
    font-family: var(--font-mono); font-size: 0.6rem; font-weight: 500;
    color: white; white-space: nowrap;
  }
  .ss-c1 { animation: mc1 5s ease-in-out infinite; }
  .ss-c2 { animation: mc2 6s ease-in-out infinite; }
  .ss-c3 { animation: mc3 7s ease-in-out infinite; }
  @keyframes mc1 { 0%,100%{transform:translate(80px,120px)} 50%{transform:translate(110px,150px)} }
  @keyframes mc2 { 0%,100%{transform:translate(260px,60px)} 50%{transform:translate(230px,90px)} }
  @keyframes mc3 { 0%,100%{transform:translate(340px,180px)} 33%{transform:translate(310px,160px)} 66%{transform:translate(360px,200px)} }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* LOGOS / SOCIAL PROOF */
  .ss-proof {
    max-width: 1100px; margin: 0 auto;
    padding: 0 48px 72px;
    animation: fadeUp 0.6s 0.35s ease both;
  }
  .ss-proof-label {
    font-family: var(--font-mono); font-size: 0.68rem; color: var(--ink3);
    letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 20px;
    text-align: center;
  }
  .ss-proof-logos {
    display: flex; gap: 40px; align-items: center; justify-content: center;
    flex-wrap: wrap; opacity: 0.35;
  }
  .ss-proof-logo {
    font-family: var(--font-display); font-size: 0.88rem; font-weight: 700;
    letter-spacing: -0.03em; color: var(--ink);
  }

  /* DIVIDER */
  .ss-divider {
    max-width: 1100px; margin: 0 auto 80px;
    padding: 0 48px;
    height: 1px; background: var(--border);
  }

  /* FEATURES */
  .ss-features {
    max-width: 1100px; margin: 0 auto;
    padding: 0 48px 100px;
  }
  .ss-section-eyebrow {
    font-family: var(--font-mono); font-size: 0.7rem; color: var(--green);
    letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 14px;
  }
  .ss-section-title {
    font-size: clamp(1.8rem, 3.5vw, 2.8rem); font-weight: 700;
    letter-spacing: -0.04em; line-height: 1.05; margin-bottom: 56px;
    max-width: 480px;
  }
  .ss-section-title em { font-style: italic; font-weight: 300; color: var(--ink3); }
  .ss-features-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px;
    background: var(--border); border-radius: 16px; overflow: hidden;
    border: 1px solid var(--border);
  }
  .ss-feat {
    background: var(--bg); padding: 32px 28px;
    transition: background 0.2s;
  }
  .ss-feat:hover { background: white; }
  .ss-feat-icon {
    width: 38px; height: 38px; border-radius: 9px;
    background: var(--bg2); border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; margin-bottom: 18px;
  }
  .ss-feat-title {
    font-size: 0.95rem; font-weight: 600; letter-spacing: -0.02em;
    margin-bottom: 8px;
  }
  .ss-feat-desc { font-size: 0.82rem; color: var(--ink3); line-height: 1.6; }

  /* HOW */
  .ss-how {
    background: var(--bg2);
    border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
    padding: 100px 48px;
  }
  .ss-how-inner { max-width: 1100px; margin: 0 auto; }
  .ss-how-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start;
  }
  .ss-steps { display: flex; flex-direction: column; gap: 0; }
  .ss-step {
    display: flex; gap: 20px; padding: 28px 0;
    border-bottom: 1px solid var(--border);
    opacity: 0; transform: translateY(12px);
    transition: opacity 0.5s, transform 0.5s;
  }
  .ss-step:first-child { padding-top: 0; }
  .ss-step:last-child { border-bottom: none; }
  .ss-step.vis { opacity: 1; transform: none; }
  .ss-step-num {
    font-family: var(--font-mono); font-size: 0.72rem; color: var(--ink3);
    padding-top: 3px; flex-shrink: 0; width: 24px;
  }
  .ss-step-title {
    font-size: 0.95rem; font-weight: 600; letter-spacing: -0.02em; margin-bottom: 5px;
  }
  .ss-step-desc { font-size: 0.82rem; color: var(--ink3); line-height: 1.6; }

  /* Stats panel */
  .ss-stats { display: flex; flex-direction: column; gap: 24px; padding-top: 8px; }
  .ss-stat-card {
    background: white; border: 1px solid var(--border); border-radius: 14px;
    padding: 24px 28px;
  }
  .ss-stat-num {
    font-size: 2.4rem; font-weight: 800; letter-spacing: -0.05em;
    line-height: 1; margin-bottom: 4px;
  }
  .ss-stat-num .ss-green { color: var(--green); }
  .ss-stat-label { font-size: 0.8rem; color: var(--ink3); }
  .ss-stat-cards-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

  /* TESTIMONIAL */
  .ss-testimonials {
    max-width: 1100px; margin: 0 auto;
    padding: 100px 48px;
  }
  .ss-testi-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; }
  .ss-testi {
    background: white; border: 1px solid var(--border); border-radius: 14px;
    padding: 24px; display: flex; flex-direction: column; gap: 16px;
  }
  .ss-testi-text { font-size: 0.88rem; line-height: 1.65; color: var(--ink2); }
  .ss-testi-author { display: flex; align-items: center; gap: 10px; margin-top: auto; }
  .ss-testi-av {
    width: 32px; height: 32px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.68rem; font-weight: 700; font-family: var(--font-mono); flex-shrink: 0;
  }
  .ss-testi-name { font-size: 0.8rem; font-weight: 600; letter-spacing: -0.01em; }
  .ss-testi-role { font-size: 0.72rem; color: var(--ink3); font-family: var(--font-mono); }

  /* CTA */
  .ss-cta {
    background: var(--ink); color: white;
    padding: 100px 48px; text-align: center;
    position: relative; overflow: hidden;
  }
  .ss-cta::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse at 50% 100%, rgba(61,139,55,0.18) 0%, transparent 60%);
    pointer-events: none;
  }
  .ss-cta-inner { position: relative; max-width: 600px; margin: 0 auto; }
  .ss-cta-title {
    font-size: clamp(2.2rem, 5vw, 4rem); font-weight: 800;
    letter-spacing: -0.04em; line-height: 1; margin-bottom: 16px;
  }
  .ss-cta-title em { font-style: italic; font-weight: 300; color: rgba(255,255,255,0.45); }
  .ss-cta-sub { color: rgba(255,255,255,0.45); font-size: 0.9rem; margin-bottom: 40px; line-height: 1.6; }
  .ss-cta-btn {
    background: var(--green-mid); color: white; border: none;
    padding: 15px 36px; border-radius: 10px;
    font-family: var(--font-display); font-size: 0.92rem; font-weight: 600;
    cursor: pointer; letter-spacing: -0.02em;
    transition: transform 0.15s, background 0.15s;
    display: inline-flex; align-items: center; gap: 8px;
  }
  .ss-cta-btn:hover { transform: translateY(-2px); background: #79cc72; }
  .ss-cta-note { margin-top: 16px; font-size: 0.72rem; color: rgba(255,255,255,0.28); font-family: var(--font-mono); }

  /* FOOTER */
  .ss-footer {
    padding: 28px 48px;
    display: flex; justify-content: space-between; align-items: center;
    border-top: 1px solid var(--border); background: var(--bg);
  }
  .ss-footer-logo { font-size: 0.85rem; font-weight: 700; letter-spacing: -0.02em; }
  .ss-footer-links { display: flex; gap: 24px; }
  .ss-footer-links a {
    font-size: 0.78rem; color: var(--ink3); text-decoration: none;
    transition: color 0.15s;
  }
  .ss-footer-links a:hover { color: var(--ink); }
  .ss-footer-copy { font-family: var(--font-mono); font-size: 0.7rem; color: var(--ink3); }

  @media(max-width:860px) {
    .ss-nav { padding: 0 20px; }
    .ss-nav-links { display: none; }
    .ss-hero { grid-template-columns: 1fr; padding: 120px 20px 60px; gap: 48px; }
    .ss-proof { padding: 0 20px 60px; }
    .ss-divider { margin: 0 20px 60px; }
    .ss-features { padding: 0 20px 80px; }
    .ss-features-grid { grid-template-columns: 1fr; }
    .ss-how { padding: 80px 20px; }
    .ss-how-grid { grid-template-columns: 1fr; gap: 48px; }
    .ss-testimonials { padding: 80px 20px; }
    .ss-testi-grid { grid-template-columns: 1fr; }
    .ss-cta { padding: 80px 20px; }
    .ss-footer { padding: 24px 20px; flex-direction: column; gap: 16px; text-align: center; }
  }
`;

// ─── Data ────────────────────────────────────────────────────────────────────

const features = [
  { icon: "⚡", title: "Real-Time Sync", desc: "Every stroke syncs in under 50ms. Your team's edits appear instantly — no lag, no merge conflicts." },
  { icon: "🏠", title: "Room System", desc: "Create a private canvas in one click. Share a room code and collaborators are in — no accounts required." },
  { icon: "🎨", title: "Multi-Cursor", desc: "Each person gets a distinct color and label. See exactly who is drawing what, where, and when." },
  { icon: "♾️", title: "Infinite Canvas", desc: "No page limits. Pan and zoom freely across an endless spatial canvas built for big ideas." },
  { icon: "🔒", title: "End-to-End Encrypted", desc: "Rooms are encrypted and ephemeral. Your work stays private and automatically clears after your session." },
  { icon: "📤", title: "One-Click Export", desc: "Export as SVG, PNG, or JSON in a single click. Import back anytime, or share a read-only view." },
];

const steps = [
  { n: "01", title: "Create a Room", desc: "Click 'Open Canvas', name your room, and your private canvas goes live instantly." },
  { n: "02", title: "Share the Code", desc: "A unique 4-part code is generated. Send it to anyone — they join in seconds, no sign-up needed." },
  { n: "03", title: "Draw Together", desc: "Everyone draws on the same infinite canvas in real time. See each other's cursors move live." },
  { n: "04", title: "Export & Share", desc: "When done, export the canvas as PNG or SVG. Rooms persist for 24 hours by default." },
];

const testimonials = [
  {
    text: "SketchSync replaced three tools we were using for remote design reviews. The live cursor feature alone is worth it.",
    name: "Sarah Chen", role: "Design Lead", color: "#d4edd3", textColor: "#2a6a27",
  },
  {
    text: "We run daily standups entirely on SketchSync now. The room system is so frictionless — just paste a code and you're in.",
    name: "Marcus Webb", role: "Engineering Manager", color: "#dce4f5", textColor: "#2a3a7a",
  },
  {
    text: "Finally a collaborative canvas that doesn't require everyone to make an account. Our clients love how easy it is to join.",
    name: "Priya Nair", role: "Product Consultant", color: "#f5e8d3", textColor: "#7a4a1a",
  },
];

// ─── Canvas Preview SVG ──────────────────────────────────────────────────────

function CanvasPreview() {
  return (
    <div className="ss-canvas-card">
      <div className="ss-canvas-bar">
        <div className="ss-wm">
          <span style={{ background: "#ff5f57" }} />
          <span style={{ background: "#febc2e" }} />
          <span style={{ background: "#28c840" }} />
        </div>
        <div className="ss-tools">
          {["✏️","□","○","→","T"].map((t,i)=>(
            <div key={i} className={`ss-tool${i===0?" on":""}`}>{t}</div>
          ))}
        </div>
        <div className="ss-avatars">
          <div className="ss-av" style={{background:"#d4edd3",color:"#2a6a27",marginLeft:0}}>SC</div>
          <div className="ss-av" style={{background:"#dce4f5",color:"#2a3a7a"}}>MW</div>
          <div className="ss-av" style={{background:"#f5e8d3",color:"#7a4a1a"}}>PN</div>
        </div>
        <span className="ss-online">3 online</span>
      </div>
      <div className="ss-canvas-body">
        <svg className="ss-canvas-svg" viewBox="0 0 480 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Rectangle shapes */}
          <rect x="60" y="50" width="160" height="100" rx="8" stroke="#3d8b37" strokeWidth="1.5" fill="rgba(61,139,55,0.04)" />
          <rect x="270" y="40" width="160" height="80" rx="8" stroke="#888" strokeWidth="1.2" fill="rgba(0,0,0,0.02)" />
          {/* Circle */}
          <circle cx="145" cy="220" r="40" stroke="#888" strokeWidth="1.2" fill="rgba(0,0,0,0.02)" />
          {/* Arrow line */}
          <line x1="230" y1="100" x2="270" y2="80" stroke="#bbb" strokeWidth="1.2" />
          <polygon points="270,80 260,74 262,84" fill="#bbb" />
          {/* Text label */}
          <text x="72" y="104" fontFamily="'Geist Mono',monospace" fontSize="10" fill="#3d8b37" opacity="0.6">component</text>
          {/* Freehand squiggle */}
          <path d="M310 170 Q330 150 350 170 Q370 190 390 170 Q410 150 430 170" stroke="#bbb" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          {/* Sticky note */}
          <rect x="290" y="190" width="90" height="70" rx="4" fill="#fef9c3" stroke="#e5d98b" strokeWidth="1" />
          <text x="300" y="210" fontFamily="'Geist Mono',monospace" fontSize="9" fill="#7a6a20" opacity="0.8">review</text>
          <text x="300" y="224" fontFamily="'Geist Mono',monospace" fontSize="9" fill="#7a6a20" opacity="0.8">header</text>
          <text x="300" y="238" fontFamily="'Geist Mono',monospace" fontSize="9" fill="#7a6a20" opacity="0.8">spacing</text>
        </svg>

        {/* Animated cursors */}
        <div className="ss-cur ss-c1">
          <div className="ss-cur-arrow" style={{color:"#3d8b37"}} />
          <div className="ss-cur-name" style={{background:"#3d8b37"}}>Sarah</div>
        </div>
        <div className="ss-cur ss-c2">
          <div className="ss-cur-arrow" style={{color:"#3a5abf"}} />
          <div className="ss-cur-name" style={{background:"#3a5abf"}}>Marcus</div>
        </div>
        <div className="ss-cur ss-c3">
          <div className="ss-cur-arrow" style={{color:"#bf7a3a"}} />
          <div className="ss-cur-name" style={{background:"#bf7a3a"}}>Priya</div>
        </div>
      </div>
    </div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function SketchSyncLanding() {
  const stepsRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!stepsRef.current) return;
    const els = stepsRef.current.querySelectorAll(".ss-step");
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("vis")),
      { threshold: 0.2 }
    );
    els.forEach((el:any, i:any) => {
      el.style.transitionDelay = `${i * 80}ms`;
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="ss-root">
      <style>{styles}</style>

      {/* NAV */}
      <nav className="ss-nav" style={scrolled ? { boxShadow: "0 2px 20px rgba(0,0,0,0.06)" } : {}}>
        <div className="ss-logo">
          <div className="ss-logo-mark">
            <svg viewBox="0 0 14 14" fill="none">
              <path d="M2 2 L12 2 L12 9 L7 12 L2 9 Z" stroke="white" strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
              <circle cx="5" cy="6" r="1" fill="white" opacity="0.8"/>
              <circle cx="9" cy="6" r="1" fill="white" opacity="0.8"/>
            </svg>
          </div>
          SketchSync
        </div>
        <div className="ss-nav-links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#testimonials">Testimonials</a>
        </div>
        <button onClick={()=>{
        }} className="ss-nav-cta">Open Canvas →</button>
      </nav>

      {/* HERO */}
      <section className="ss-hero">
        <div className="ss-hero-left">
          <div className="ss-badge">
            <div className="ss-badge-dot" />
            Open beta · Free to use
          </div>
          <h1 className="ss-headline">
            Draw.<br />
            <em>Think.</em><br />
            <span className="ss-green">Together.</span>
          </h1>
          <p className="ss-sub">
            A real-time infinite canvas for teams. Sketch, diagram, and brainstorm
            simultaneously — from anywhere in the world.
          </p>
          <div className="ss-hero-actions">
            <button className="ss-btn-primary">
              Start Drawing
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="ss-btn-ghost">Watch demo</button>
          </div>
        </div>
        <div className="ss-hero-right">
          <CanvasPreview />
        </div>
      </section>

      {/* PROOF */}
      <div className="ss-proof">
        <div className="ss-proof-label">Trusted by teams at</div>
        <div className="ss-proof-logos">
          {["Figma", "Vercel", "Linear", "Notion", "Loom", "Arc"].map(n => (
            <div key={n} className="ss-proof-logo">{n}</div>
          ))}
        </div>
      </div>

      <div className="ss-divider" />

      {/* FEATURES */}
      <section id="features" className="ss-features">
        <div className="ss-section-eyebrow">Capabilities</div>
        <h2 className="ss-section-title">
          Everything you need to<br /><em>think visually</em>
        </h2>
        <div className="ss-features-grid">
          {features.map(f => (
            <div key={f.title} className="ss-feat">
              <div className="ss-feat-icon">{f.icon}</div>
              <div className="ss-feat-title">{f.title}</div>
              <div className="ss-feat-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="ss-how">
        <div className="ss-how-inner">
          <div className="ss-how-grid">
            <div>
              <div className="ss-section-eyebrow">How it works</div>
              <h2 className="ss-section-title" style={{marginBottom: 40}}>
                Canvas in 10 seconds,<br /><em>not 10 minutes</em>
              </h2>
              <div className="ss-steps" ref={stepsRef}>
                {steps.map(s => (
                  <div key={s.n} className="ss-step">
                    <div className="ss-step-num">{s.n}</div>
                    <div>
                      <div className="ss-step-title">{s.title}</div>
                      <div className="ss-step-desc">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="ss-stats">
              <div className="ss-stat-cards-row">
                <div className="ss-stat-card">
                  <div className="ss-stat-num">12<span className="ss-green">K+</span></div>
                  <div className="ss-stat-label">Active rooms today</div>
                </div>
                <div className="ss-stat-card">
                  <div className="ss-stat-num">80<span className="ss-green">K+</span></div>
                  <div className="ss-stat-label">Monthly collaborators</div>
                </div>
              </div>
              <div className="ss-stat-card" style={{textAlign:"center", padding: "36px 28px"}}>
                <div className="ss-stat-num" style={{fontSize:"3rem"}}>&lt;50<span className="ss-green">ms</span></div>
                <div className="ss-stat-label" style={{marginTop: 6}}>Average sync latency — anywhere on Earth</div>
              </div>
              <div className="ss-stat-card" style={{display:"flex", alignItems:"center", gap:16}}>
                <div style={{width:44,height:44,background:"var(--green-light)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",flexShrink:0}}>
                  🛡️
                </div>
                <div>
                  <div style={{fontWeight:600,fontSize:"0.9rem",letterSpacing:"-0.02em",marginBottom:3}}>99.9% uptime SLA</div>
                  <div style={{fontSize:"0.78rem",color:"var(--ink3)"}}>Backed by globally distributed edge infrastructure</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="ss-testimonials">
        <div className="ss-section-eyebrow">What teams say</div>
        <h2 className="ss-section-title" style={{marginBottom:40}}>
          Loved by designers<br /><em>& developers alike</em>
        </h2>
        <div className="ss-testi-grid">
          {testimonials.map(t => (
            <div key={t.name} className="ss-testi">
              <div className="ss-testi-text">"{t.text}"</div>
              <div className="ss-testi-author">
                <div className="ss-testi-av" style={{background:t.color,color:t.textColor}}>
                  {t.name.split(" ").map(w=>w[0]).join("")}
                </div>
                <div>
                  <div className="ss-testi-name">{t.name}</div>
                  <div className="ss-testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="ss-cta">
        <div className="ss-cta-inner">
          <h2 className="ss-cta-title">
            Ready to sketch<br /><em>together?</em>
          </h2>
          <p className="ss-cta-sub">
            No account required. No installs. Open a room and invite your team in under 10 seconds.
          </p>
          <button className="ss-cta-btn">
            Open a Canvas
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="ss-cta-note">Free forever · Up to 50 collaborators per room</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ss-footer">
        <div className="ss-footer-logo">SketchSync</div>
        <div className="ss-footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">GitHub</a>
          <a href="#">Docs</a>
        </div>
        <div className="ss-footer-copy">© 2025 SketchSync</div>
      </footer>
    </div>
  );
}