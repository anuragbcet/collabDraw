import { useState, useEffect } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Geist+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .auth-root {
    --dur: 0.3s;
    font-family: 'Bricolage Grotesque', sans-serif;
    min-height: 100vh;
    transition: background var(--dur), color var(--dur);
  }

  /* ── LIGHT ── */
  .auth-root.light {
    --bg:       #f6f5f2;
    --bg2:      #edece8;
    --bg3:      #ffffff;
    --border:   rgba(0,0,0,0.08);
    --border2:  rgba(0,0,0,0.13);
    --ink:      #0e0e0c;
    --ink2:     #3a3a38;
    --ink3:     #8a8a85;
    --green:    #3a8833;
    --green-bg: #e8f4e7;
    --green-mid:#5db857;
    --panel-bg: #ffffff;
    --input-bg: #f6f5f2;
    --shadow:   0 8px 40px rgba(0,0,0,0.10);
    --shadow2:  0 2px 8px  rgba(0,0,0,0.06);
    --muted-art:#e0dfd9;
  }

  /* ── DARK ── */
  .auth-root.dark {
    --bg:       #0d0d0b;
    --bg2:      #161614;
    --bg3:      #1e1e1b;
    --border:   rgba(255,255,255,0.07);
    --border2:  rgba(255,255,255,0.13);
    --ink:      #f0efe9;
    --ink2:     #b0afa8;
    --ink3:     #5a5a54;
    --green:    #6ac964;
    --green-bg: rgba(106,201,100,0.10);
    --green-mid:#5db857;
    --panel-bg: #1a1a17;
    --input-bg: #141412;
    --shadow:   0 8px 48px rgba(0,0,0,0.55);
    --shadow2:  0 2px 12px rgba(0,0,0,0.4);
    --muted-art:#252520;
  }

  .auth-root { background: var(--bg); color: var(--ink); }

  /* ── LAYOUT ── */
  .auth-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    min-height: 100vh;
  }

  /* ── LEFT PANEL – art ── */
  .auth-art {
    position: relative; overflow: hidden;
    background: var(--bg2);
    border-right: 1px solid var(--border);
    display: flex; flex-direction: column;
    justify-content: space-between;
    padding: 36px;
  }

  /* grid dot background */
  .auth-art::before {
    content: '';
    position: absolute; inset: 0;
    background-image: radial-gradient(var(--border2) 1px, transparent 1px);
    background-size: 24px 24px;
    pointer-events: none;
  }

  .art-logo {
    position: relative; z-index: 2;
    display: flex; align-items: center; gap: 10px;
    font-weight: 700; font-size: 0.95rem; letter-spacing: -0.02em;
    color: var(--ink);
  }
  .art-logo-mark {
    width: 30px; height: 30px; border-radius: 8px;
    background: var(--ink); display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .art-logo-mark svg { width: 16px; height: 16px; }

  /* Canvas illustration */
  .art-canvas {
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: min(420px, 90%);
    z-index: 1;
  }
  .art-card {
    background: var(--panel-bg);
    border: 1px solid var(--border2);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: var(--shadow);
  }
  .art-card-bar {
    padding: 10px 14px;
    background: var(--bg2);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 12px;
  }
  .art-dots { display: flex; gap: 5px; }
  .art-dots span { width: 9px; height: 9px; border-radius: 50%; display: block; }
  .art-card-body {
    height: 240px; position: relative;
    background-image: radial-gradient(var(--border) 1px, transparent 1px);
    background-size: 20px 20px;
    background-color: var(--panel-bg);
    overflow: hidden;
  }
  .art-card-body svg { position: absolute; inset: 0; width: 100%; height: 100%; }

  /* floating cursor bubbles */
  .art-cursor { position: absolute; pointer-events: none; }
  .art-cursor-dot {
    width: 10px; height: 10px; border-radius: 50%;
    border: 2px solid var(--panel-bg);
  }
  .art-cursor-label {
    position: absolute; top: 12px; left: -4px;
    padding: 2px 8px; border-radius: 100px;
    font-family: 'Geist Mono', monospace; font-size: 0.6rem; font-weight: 500;
    color: white; white-space: nowrap;
  }
  .art-c1 { animation: artC1 5s ease-in-out infinite; }
  .art-c2 { animation: artC2 6s ease-in-out infinite; }
  @keyframes artC1 { 0%,100%{transform:translate(80px,100px)} 50%{transform:translate(108px,128px)} }
  @keyframes artC2 { 0%,100%{transform:translate(260px,60px)} 50%{transform:translate(234px,88px)} }

  /* quote at bottom */
  .art-quote {
    position: relative; z-index: 2;
  }
  .art-quote-text {
    font-size: 1.1rem; font-weight: 500; letter-spacing: -0.025em;
    line-height: 1.45; color: var(--ink2); margin-bottom: 14px;
    max-width: 340px;
  }
  .art-quote-text strong { color: var(--ink); }
  .art-quote-meta {
    display: flex; align-items: center; gap: 10px;
  }
  .art-quote-av {
    width: 30px; height: 30px; border-radius: 50%;
    background: var(--green-bg); color: var(--green);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Geist Mono', monospace; font-size: 0.62rem; font-weight: 600;
  }
  .art-quote-name { font-size: 0.8rem; font-weight: 600; letter-spacing: -0.01em; }
  .art-quote-role { font-size: 0.72rem; color: var(--ink3); font-family: 'Geist Mono', monospace; }

  /* ── RIGHT PANEL – form ── */
  .auth-form-panel {
    display: flex; flex-direction: column;
    justify-content: center; align-items: center;
    padding: 48px 40px;
    position: relative;
  }

  /* Theme toggle */
  .theme-toggle {
    position: absolute; top: 28px; right: 28px;
    width: 40px; height: 40px; border-radius: 10px;
    background: var(--bg2); border: 1px solid var(--border2);
    color: var(--ink2); font-size: 1rem; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background var(--dur), border-color var(--dur), transform 0.15s;
  }
  .theme-toggle:hover { background: var(--bg3); transform: rotate(15deg); }

  .auth-form-inner { width: 100%; max-width: 380px; }

  /* Tabs */
  .auth-tabs {
    display: flex; gap: 0; margin-bottom: 32px;
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: 10px; padding: 4px;
  }
  .auth-tab {
    flex: 1; padding: 9px; border: none;
    background: transparent; color: var(--ink3);
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 0.85rem; font-weight: 500; cursor: pointer;
    border-radius: 7px; letter-spacing: -0.01em;
    transition: background var(--dur), color var(--dur), box-shadow 0.15s;
  }
  .auth-tab.active {
    background: var(--panel-bg); color: var(--ink);
    box-shadow: var(--shadow2);
  }

  /* Heading */
  .auth-heading {
    font-size: 1.9rem; font-weight: 800; letter-spacing: -0.04em;
    line-height: 1.05; margin-bottom: 6px;
  }
  .auth-heading em { font-style: italic; font-weight: 300; color: var(--ink3); }
  .auth-subheading {
    font-size: 0.84rem; color: var(--ink3); margin-bottom: 28px; line-height: 1.5;
  }

  /* Social buttons */
  .auth-socials { display: flex; gap: 10px; margin-bottom: 20px; }
  .auth-social-btn {
    flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px;
    padding: 10px 14px; border-radius: 9px;
    background: var(--bg2); border: 1px solid var(--border2); color: var(--ink2);
    font-family: 'Bricolage Grotesque', sans-serif; font-size: 0.82rem; font-weight: 500;
    cursor: pointer; letter-spacing: -0.01em;
    transition: background 0.15s, border-color 0.15s, color 0.15s;
  }
  .auth-social-btn:hover { background: var(--bg3); color: var(--ink); border-color: var(--border2); }
  .auth-social-btn svg { width: 16px; height: 16px; flex-shrink: 0; }

  /* Divider */
  .auth-divider {
    display: flex; align-items: center; gap: 12px; margin-bottom: 20px;
  }
  .auth-divider-line { flex: 1; height: 1px; background: var(--border); }
  .auth-divider-text { font-size: 0.72rem; color: var(--ink3); font-family: 'Geist Mono', monospace; white-space: nowrap; }

  /* Fields */
  .auth-field { margin-bottom: 14px; }
  .auth-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .auth-label {
    display: block; font-size: 0.74rem; font-weight: 500; letter-spacing: 0.02em;
    color: var(--ink3); text-transform: uppercase; margin-bottom: 6px;
    font-family: 'Geist Mono', monospace;
  }
  .auth-input-wrap { position: relative; }
  .auth-input {
    width: 100%; padding: 11px 14px; border-radius: 9px;
    background: var(--input-bg); border: 1px solid var(--border2);
    color: var(--ink); font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 0.9rem; outline: none;
    transition: border-color 0.15s, box-shadow 0.15s, background var(--dur);
    letter-spacing: -0.01em;
  }
  .auth-input::placeholder { color: var(--ink3); }
  .auth-input:focus {
    border-color: var(--green);
    box-shadow: 0 0 0 3px var(--green-bg);
  }
  .auth-input.has-icon { padding-right: 42px; }
  .auth-input-icon {
    position: absolute; right: 13px; top: 50%; transform: translateY(-50%);
    color: var(--ink3); cursor: pointer; font-size: 0.9rem;
    transition: color 0.15s;
    display: flex; align-items: center;
  }
  .auth-input-icon:hover { color: var(--ink); }
  .auth-input-icon svg { width: 16px; height: 16px; }

  /* Strength bar */
  .strength-wrap { margin-top: 6px; display: flex; gap: 4px; }
  .strength-seg {
    flex: 1; height: 3px; border-radius: 2px;
    background: var(--border2); transition: background 0.3s;
  }
  .strength-seg.filled-0 { background: #e05454; }
  .strength-seg.filled-1 { background: #e08a30; }
  .strength-seg.filled-2 { background: #d4bc20; }
  .strength-seg.filled-3 { background: var(--green-mid); }
  .strength-hint { font-family: 'Geist Mono', monospace; font-size: 0.65rem; color: var(--ink3); margin-top: 4px; }

  /* Checkbox */
  .auth-check-row {
    display: flex; align-items: flex-start; gap: 10px; margin-bottom: 20px;
  }
  .auth-checkbox {
    width: 17px; height: 17px; border-radius: 5px; flex-shrink: 0; cursor: pointer;
    border: 1.5px solid var(--border2); background: var(--input-bg);
    appearance: none; margin-top: 1px; position: relative;
    transition: background 0.15s, border-color 0.15s;
  }
  .auth-checkbox:checked { background: var(--green); border-color: var(--green); }
  .auth-checkbox:checked::after {
    content: ''; position: absolute; top: 2px; left: 5px;
    width: 4px; height: 7px; border: 2px solid white;
    border-left: none; border-top: none; transform: rotate(45deg);
  }
  .auth-check-label { font-size: 0.82rem; color: var(--ink3); line-height: 1.45; }
  .auth-check-label a { color: var(--green); text-decoration: none; }
  .auth-check-label a:hover { text-decoration: underline; }

  /* Forgot password */
  .auth-row-between { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  .auth-forgot { font-size: 0.78rem; color: var(--green); text-decoration: none; font-weight: 500; transition: opacity 0.15s; }
  .auth-forgot:hover { opacity: 0.7; }

  /* Submit */
  .auth-submit {
    width: 100%; padding: 13px; border: none; border-radius: 10px;
    background: var(--ink); color: var(--bg);
    font-family: 'Bricolage Grotesque', sans-serif; font-size: 0.92rem; font-weight: 700;
    letter-spacing: -0.02em; cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    transition: opacity 0.15s, transform 0.15s;
    margin-bottom: 20px; position: relative; overflow: hidden;
  }
  .auth-submit:hover { opacity: 0.84; transform: translateY(-1px); }
  .auth-submit:active { transform: translateY(0); }
  .auth-submit.loading { opacity: 0.6; pointer-events: none; }

  /* Spinner */
  .auth-spinner {
    width: 16px; height: 16px; border: 2px solid transparent;
    border-top-color: currentColor; border-radius: 50%;
    animation: spin 0.7s linear infinite; flex-shrink: 0;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* Switch link */
  .auth-switch { text-align: center; font-size: 0.82rem; color: var(--ink3); }
  .auth-switch button {
    background: none; border: none; color: var(--green); font-weight: 600;
    font-family: 'Bricolage Grotesque', sans-serif; font-size: 0.82rem;
    cursor: pointer; padding: 0; letter-spacing: -0.01em; transition: opacity 0.15s;
  }
  .auth-switch button:hover { opacity: 0.7; }

  /* Success state */
  .auth-success {
    text-align: center; padding: 24px 0;
    animation: fadeUp 0.4s ease both;
  }
  .auth-success-icon {
    width: 56px; height: 56px; border-radius: 50%;
    background: var(--green-bg); color: var(--green);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.6rem; margin: 0 auto 16px;
    border: 1px solid rgba(90,185,84,0.25);
  }
  .auth-success-title { font-size: 1.3rem; font-weight: 700; letter-spacing: -0.03em; margin-bottom: 6px; }
  .auth-success-sub { font-size: 0.84rem; color: var(--ink3); line-height: 1.5; }

  /* Error alert */
  .auth-error {
    background: rgba(220,60,60,0.08); border: 1px solid rgba(220,60,60,0.2);
    border-radius: 8px; padding: 10px 14px; margin-bottom: 16px;
    font-size: 0.8rem; color: #d43c3c; display: flex; align-items: center; gap: 8px;
    animation: shake 0.3s ease;
  }
  @keyframes shake {
    0%,100%{transform:translateX(0)} 25%{transform:translateX(-5px)} 75%{transform:translateX(5px)}
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .auth-form-animate { animation: fadeUp 0.35s ease both; }

  @media (max-width: 760px) {
    .auth-layout { grid-template-columns: 1fr; }
    .auth-art { display: none; }
    .auth-form-panel { padding: 60px 24px 40px; }
  }
`;

// ── Password strength ──────────────────────────────────────────────────────
function getStrength(pw:any) {
  if (!pw) return { score: 0, label: "" };
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  return { score: s, label: labels[s] };
}

// ── Left art panel ─────────────────────────────────────────────────────────
function ArtPanel() {
  return (
    <div className="auth-art">
      <div className="art-logo">
        <div className="art-logo-mark">
          <svg viewBox="0 0 16 16" fill="none">
            <path d="M2 2L14 2L14 10L8 14L2 10Z" stroke="white" strokeWidth="1.3" fill="none" strokeLinejoin="round"/>
            <circle cx="5.5" cy="7" r="1.2" fill="white" opacity="0.75"/>
            <circle cx="10.5" cy="7" r="1.2" fill="white" opacity="0.75"/>
          </svg>
        </div>
        SketchSync
      </div>

      <div className="art-canvas">
        <div className="art-card">
          <div className="art-card-bar">
            <div className="art-dots">
              <span style={{background:"#ff5f57"}}/>
              <span style={{background:"#febc2e"}}/>
              <span style={{background:"#28c840"}}/>
            </div>
          </div>
          <div className="art-card-body">
            <svg viewBox="0 0 380 240" fill="none">
              <rect x="40" y="30" width="130" height="90" rx="8"
                stroke="currentColor" strokeOpacity="0.15" strokeWidth="1.2"
                style={{color:"inherit"}}/>
              <rect x="40" y="30" width="130" height="90" rx="8"
                stroke="#3a8833" strokeOpacity="0.5" strokeWidth="1.4" fill="rgba(58,136,51,0.04)"/>
              <rect x="210" y="24" width="130" height="70" rx="8"
                stroke="currentColor" strokeOpacity="0.15" strokeWidth="1.2"/>
              <circle cx="114" cy="180" r="36"
                stroke="currentColor" strokeOpacity="0.15" strokeWidth="1.2"/>
              <line x1="174" y1="74" x2="210" y2="58" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1"/>
              <polygon points="210,58 200,53 201,63" fill="currentColor" opacity="0.2"/>
              <path d="M220 156 Q240 138 260 156 Q280 174 300 156 Q320 138 340 156"
                stroke="currentColor" strokeOpacity="0.15" strokeWidth="1.4" strokeLinecap="round"/>
              <rect x="188" y="168" width="76" height="56" rx="4"
                fill="#fffbe8" stroke="#d4c96a" strokeWidth="0.8" opacity="0.9"/>
              <text x="196" y="186" fontFamily="Geist Mono,monospace" fontSize="8" fill="#7a6a20" opacity="0.8">revise</text>
              <text x="196" y="198" fontFamily="Geist Mono,monospace" fontSize="8" fill="#7a6a20" opacity="0.8">spacing</text>
              <text x="56" y="80" fontFamily="Geist Mono,monospace" fontSize="9" fill="#3a8833" opacity="0.6">Header</text>
            </svg>
            {/* cursors */}
            <div className="art-cursor art-c1">
              <div className="art-cursor-dot" style={{background:"#3a8833"}}/>
              <div className="art-cursor-label" style={{background:"#3a8833"}}>Jamie</div>
            </div>
            <div className="art-cursor art-c2">
              <div className="art-cursor-dot" style={{background:"#3a5abf"}}/>
              <div className="art-cursor-label" style={{background:"#3a5abf"}}>Mia</div>
            </div>
          </div>
        </div>
      </div>

      <div className="art-quote">
        <div className="art-quote-text">
          "SketchSync changed how our team <strong>thinks together</strong> — real-time, no friction."
        </div>
        <div className="art-quote-meta">
          <div className="art-quote-av">SC</div>
          <div>
            <div className="art-quote-name">Sarah Chen</div>
            <div className="art-quote-role">Design Lead, Vercel</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Icons ──────────────────────────────────────────────────────────────────
const EyeIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z"/>
    <circle cx="8" cy="8" r="2"/>
  </svg>
);
const EyeOffIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M2 2l12 12M6.5 6.6A2 2 0 0010.4 9.5M4.2 4.3C2.5 5.4 1 8 1 8s2.5 5 7 5c1.4 0 2.6-.4 3.7-1M6 3.1C6.6 3 7.3 3 8 3c4.5 0 7 5 7 5s-.7 1.4-1.9 2.7"/>
  </svg>
);
const GoogleIcon = () => (
  <svg viewBox="0 0 18 18" fill="none">
    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
    <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
  </svg>
);
const GithubIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
  </svg>
);
const ArrowIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
    <path d="M2 7h10M8 3l4 4-4 4"/>
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
    <path d="M4 10l5 5 7-8"/>
  </svg>
);
const SunIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" width="18" height="18">
    <circle cx="10" cy="10" r="4"/>
    <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.9 4.9l1.4 1.4M13.7 13.7l1.4 1.4M4.9 15.1l1.4-1.4M13.7 6.3l1.4-1.4"/>
  </svg>
);
const MoonIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" width="16" height="16">
    <path d="M17.5 12A7.5 7.5 0 018 2.5a7.5 7.5 0 100 15 7.5 7.5 0 009.5-5.5z"/>
  </svg>
);

// ── Main component ─────────────────────────────────────────────────────────
export default function AuthPage() {
  const [mode, setMode]       = useState("signin"); // "signin" | "signup"
  const [theme, setTheme]     = useState("dark");
  const [showPw, setShowPw]   = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError]     = useState("");
  const [fields, setFields]   = useState({
    firstName: "", lastName: "", email: "", password: "", confirm: "", agree: false,
  });

  const strength = getStrength(fields.password);

  const set = (k:any) => (e:any) =>
    setFields((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const switchMode = (m:any) => {
    setMode(m); setError(""); setSuccess(false);
    setFields({ firstName:"", lastName:"", email:"", password:"", confirm:"", agree:false });
  };

  const handleSubmit = () => {
    setError("");
    if (!fields.email.includes("@")) return setError("Please enter a valid email address.");
    if (fields.password.length < 6) return setError("Password must be at least 6 characters.");
    if (mode === "signup") {
      if (fields.password !== fields.confirm) return setError("Passwords don't match.");
      if (!fields.agree) return setError("Please accept the Terms of Service.");
    }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); }, 1800);
  };

  useEffect(() => {
    const handler = (e:any) => { if (e.key === "Enter") handleSubmit(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  return (
    <div className={`auth-root ${theme}`}>
      <style>{css}</style>
      <div className="auth-layout">
        <ArtPanel />

        <div className="auth-form-panel">
          {/* theme toggle */}
          <button className="theme-toggle" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} title="Toggle theme">
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <div className="auth-form-inner">
            {/* tabs */}
            <div className="auth-tabs">
              <button className={`auth-tab${mode==="signin"?" active":""}`} onClick={() => switchMode("signin")}>Sign In</button>
              <button className={`auth-tab${mode==="signup"?" active":""}`} onClick={() => switchMode("signup")}>Create Account</button>
            </div>

            {success ? (
              <div className="auth-success">
                <div className="auth-success-icon"><CheckIcon /></div>
                <div className="auth-success-title">
                  {mode === "signin" ? "Welcome back!" : "Account created!"}
                </div>
                <div className="auth-success-sub" style={{marginTop:8}}>
                  {mode === "signin"
                    ? "Redirecting you to your canvas…"
                    : "Check your email to confirm your account."}
                </div>
              </div>
            ) : (
              <div key={mode} className="auth-form-animate">
                {/* heading */}
                <div className="auth-heading">
                  {mode === "signin" ? <><em>Welcome</em> back</> : <>Start <em>drawing</em> together</>}
                </div>
                <div className="auth-subheading">
                  {mode === "signin"
                    ? "Sign in to access your rooms and canvases."
                    : "Join thousands of teams collaborating in real time."}
                </div>

                {/* error */}
                {error && <div className="auth-error">⚠ {error}</div>}

                {/* social */}
                <div className="auth-socials">
                  <button className="auth-social-btn"><GoogleIcon /> Google</button>
                  <button className="auth-social-btn"><GithubIcon /> GitHub</button>
                </div>

                <div className="auth-divider">
                  <div className="auth-divider-line"/>
                  <div className="auth-divider-text">or continue with email</div>
                  <div className="auth-divider-line"/>
                </div>

                {/* name row — signup only */}
                {mode === "signup" && (
                  <div className="auth-field auth-field-row">
                    <div>
                      <label className="auth-label">First Name</label>
                      <input className="auth-input" type="text" placeholder="Alex" value={fields.firstName} onChange={set("firstName")}/>
                    </div>
                    <div>
                      <label className="auth-label">Last Name</label>
                      <input className="auth-input" type="text" placeholder="Chen" value={fields.lastName} onChange={set("lastName")}/>
                    </div>
                  </div>
                )}

                {/* email */}
                <div className="auth-field">
                  <label className="auth-label">Email</label>
                  <input className="auth-input" type="email" placeholder="you@company.com" value={fields.email} onChange={set("email")}/>
                </div>

                {/* password */}
                <div className="auth-field">
                  {mode === "signin" ? (
                    <div className="auth-row-between">
                      <label className="auth-label" style={{marginBottom:0}}>Password</label>
                      <a href="#" className="auth-forgot">Forgot password?</a>
                    </div>
                  ) : (
                    <label className="auth-label">Password</label>
                  )}
                  <div className="auth-input-wrap">
                    <input
                      className="auth-input has-icon"
                      type={showPw ? "text" : "password"}
                      placeholder={mode==="signup" ? "Min 8 characters" : "Enter your password"}
                      value={fields.password} onChange={set("password")}
                    />
                    <button className="auth-input-icon" onClick={() => setShowPw(s=>!s)}>
                      {showPw ? <EyeOffIcon/> : <EyeIcon/>}
                    </button>
                  </div>
                  {mode === "signup" && fields.password && (
                    <>
                      <div className="strength-wrap">
                        {[0,1,2,3].map(i => (
                          <div key={i} className={`strength-seg${i < strength.score ? ` filled-${strength.score-1}` : ""}`}/>
                        ))}
                      </div>
                      <div className="strength-hint">{strength.label}</div>
                    </>
                  )}
                </div>

                {/* confirm password — signup only */}
                {mode === "signup" && (
                  <div className="auth-field">
                    <label className="auth-label">Confirm Password</label>
                    <div className="auth-input-wrap">
                      <input
                        className="auth-input has-icon"
                        type={showPw2 ? "text" : "password"}
                        placeholder="Repeat password"
                        value={fields.confirm} onChange={set("confirm")}
                        style={fields.confirm && fields.confirm !== fields.password
                          ? {borderColor:"#d43c3c", boxShadow:"0 0 0 3px rgba(212,60,60,0.1)"}
                          : fields.confirm && fields.confirm === fields.password
                          ? {borderColor:"var(--green)", boxShadow:"0 0 0 3px var(--green-bg)"}
                          : {}}
                      />
                      <button className="auth-input-icon" onClick={() => setShowPw2(s=>!s)}>
                        {showPw2 ? <EyeOffIcon/> : <EyeIcon/>}
                      </button>
                    </div>
                  </div>
                )}

                {/* checkbox — signup only */}
                {mode === "signup" && (
                  <div className="auth-check-row">
                    <input className="auth-checkbox" type="checkbox" id="agree" checked={fields.agree} onChange={set("agree")}/>
                    <label className="auth-check-label" htmlFor="agree">
                      I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                    </label>
                  </div>
                )}

                {/* submit */}
                <button className={`auth-submit${loading?" loading":""}`} onClick={handleSubmit}>
                  {loading
                    ? <><div className="auth-spinner"/> {mode==="signin" ? "Signing in…" : "Creating account…"}</>
                    : <>{mode==="signin" ? "Sign In" : "Create Account"} <ArrowIcon/></>
                  }
                </button>

                {/* switch */}
                <div className="auth-switch">
                  {mode === "signin"
                    ? <>Don't have an account? <button onClick={() => switchMode("signup")}>Sign up free</button></>
                    : <>Already have an account? <button onClick={() => switchMode("signin")}>Sign in</button></>
                  }
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}