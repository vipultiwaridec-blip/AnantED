import React, { useState, useEffect, useRef } from "react";

/* ============================ BRAND TOKENS ============================ */
const C = {
  navy: "#0B2149",
  navyDeep: "#061530",
  navyMid: "#153A73",
  gold: "#E9A31B",
  goldSoft: "#F5C55B",
  cream: "#FBF8F1",
  ink: "#0A1628",
  mist: "#EEF2F9",
  green: "#1E9E6A",
  amber: "#D98A0B",
  red: "#D2483F",
};

/* ============================ SEED DATA ============================ */
const SEED_STUDENTS = [
  { id: "s1", name: "Ravi Sharma", parent: "Suresh Sharma", marks: 42, thinking: "High", comm: "Low", persona: "Hidden Gem", status: "R", att: 91, weak: ["Light Reaction"], mastered: [] },
  { id: "s2", name: "Priya Verma", parent: "Anita Verma", marks: 88, thinking: "High", comm: "Low", persona: "Silent Topper", status: "G", att: 96, weak: [], mastered: ["Photosynthesis"] },
  { id: "s3", name: "Aman Gupta", parent: "Rakesh Gupta", marks: 91, thinking: "Low", comm: "Mid", persona: "Ratta Master", status: "Y", att: 88, weak: ["Application Qs"], mastered: [] },
  { id: "s4", name: "Sneha Yadav", parent: "Mohan Yadav", marks: 64, thinking: "Mid", comm: "High", persona: "Steady Middle", status: "Y", att: 93, weak: ["Dark Reaction"], mastered: [] },
  { id: "s5", name: "Kunal Mishra", parent: "Dinesh Mishra", marks: 35, thinking: "Low", comm: "Low", persona: "Needs Support", status: "R", att: 71, weak: ["Chlorophyll", "Light Reaction"], mastered: [] },
  { id: "s6", name: "Isha Singh", parent: "Vikram Singh", marks: 79, thinking: "High", comm: "High", persona: "All-Rounder", status: "G", att: 98, weak: [], mastered: ["Photosynthesis"] },
  { id: "s7", name: "Rohit Tiwari", parent: "Ashok Tiwari", marks: 55, thinking: "Mid", comm: "Low", persona: "Quiet Analyst", status: "Y", att: 84, weak: ["Dark Reaction"], mastered: [] },
  { id: "s8", name: "Neha Dubey", parent: "Rajesh Dubey", marks: 47, thinking: "Mid", comm: "Mid", persona: "Slow Starter", status: "R", att: 79, weak: ["Light Reaction"], mastered: [] },
  { id: "s9", name: "Arjun Pandey", parent: "Sanjay Pandey", marks: 84, thinking: "Mid", comm: "High", persona: "Consistent Performer", status: "G", att: 94, weak: [], mastered: ["Photosynthesis"] },
  { id: "s10", name: "Pooja Rathore", parent: "Naresh Rathore", marks: 61, thinking: "Low", comm: "Mid", persona: "Effort Gap", status: "Y", att: 86, weak: ["Chlorophyll"], mastered: [] },
  { id: "s11", name: "Vikas Saini", parent: "Om Prakash Saini", marks: 38, thinking: "High", comm: "Mid", persona: "Hidden Gem", status: "R", att: 82, weak: ["Light Reaction"], mastered: [] },
  { id: "s12", name: "Anjali Kashyap", parent: "Girish Kashyap", marks: 72, thinking: "High", comm: "Mid", persona: "Quiet Analyst", status: "G", att: 95, weak: [], mastered: [] },
];

const FALLBACK_QUIZ = {
  topic: "Photosynthesis",
  questions: [
    { q: "Photosynthesis mainly takes place in which part of the plant cell?", options: ["Mitochondria", "Chloroplast", "Nucleus", "Ribosome"], correctIdx: 1, explanation: "Chloroplasts contain chlorophyll, which absorbs sunlight. This is why photosynthesis takes place there.", concept: "Chlorophyll" },
    { q: "Which gas is absorbed by plants during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], correctIdx: 2, explanation: "Plants absorb CO2 and release oxygen. This is the reverse of respiration.", concept: "Gas Exchange" },
    { q: "The light reaction of photosynthesis occurs in the:", options: ["Stroma", "Thylakoid membrane", "Cell wall", "Vacuole"], correctIdx: 1, explanation: "The light reaction occurs on the thylakoid membrane, while the dark reaction occurs in the stroma. These are two different locations, and this is the most common point of confusion.", concept: "Light Reaction" },
    { q: "What is the end product of the Calvin cycle?", options: ["Glucose", "ATP only", "Oxygen", "Chlorophyll"], correctIdx: 0, explanation: "The Calvin cycle (dark reaction) fixes CO2 to produce glucose. ATP is only an energy carrier, not the end product.", concept: "Dark Reaction" },
    { q: "Which pigment is primarily responsible for capturing light energy?", options: ["Carotene", "Chlorophyll", "Xanthophyll", "Anthocyanin"], correctIdx: 1, explanation: "Chlorophyll-a is the primary pigment. The others are accessory pigments that transfer light energy.", concept: "Chlorophyll" },
  ],
};

const FALLBACK_DOUBT =
  "Here is a simple way to remember it. The light reaction takes place on the thylakoid membrane and uses sunlight to produce ATP and NADPH. The dark reaction, or Calvin cycle, takes place in the stroma and uses that ATP to convert CO2 into glucose. Memory trick: Light happens on the membrane, Dark happens in the fluid stroma. The dark reaction does not need sunlight directly, but it does need the energy produced by the light reaction.";

const FALLBACK_PARENT = {
  summary: "Class participation was good this week. Core concepts are clear in the quiz, but one topic needs additional practice.",
  strengths: "Strong reasoning; actively asks questions",
  focus: "Difference between the light reaction and the dark reaction",
  tip: "Encourage 15 minutes of diagram-based revision daily. Visual memory helps clarify this topic quickly.",
};

const PERSONA_STRATEGY = {
  "Hidden Gem": "Low marks but sharp reasoning; likely disengaged. Provide challenging problems and close mentorship.",
  "Silent Topper": "Strong understanding but rarely speaks. Have them explain concepts to the class to build confidence.",
  "Ratta Master": "Scores through memorisation. Assign application-based and 'why' questions.",
  "Steady Middle": "Consistent performer. Gamified practice and weekly tracking will move them to the next level.",
  "Needs Support": "Needs support across all three axes. Schedule one-on-one sessions and involve the parent.",
  "All-Rounder": "The anchor of the class. Assign peer-teaching and group leadership roles.",
  "Quiet Analyst": "A deep thinker who stays quiet. Written assignments and small-group discussions work best.",
  "Slow Starter": "Low confidence. Start with small wins, then gradually increase difficulty.",
  "Consistent Performer": "Reliable performer. Stretch them with creative, open-ended problems.",
  "Effort Gap": "Acceptable marks but weak reasoning. Concept-first re-teaching is required.",
};

const THINKING_TEST = [
  { q: "When you face a new problem, what do you do first?", options: ["Start solving immediately", "Understand it fully first", "Ask someone for help", "Look for a similar example"] },
  { q: "If you get a maths problem wrong, what do you do?", options: ["Check the answer key", "Solve it again from scratch", "Find exactly where I went wrong", "Move on to the next one"] },
  { q: "What is your usual role in a group project?", options: ["Generating ideas", "Planning the work", "Executing the tasks", "Presenting the result"] },
  { q: "How do you learn a new topic best?", options: ["Watching a video", "Reading on my own", "Listening to an explanation", "Practice questions"] },
  { q: "When you have a doubt in class, what do you do?", options: ["Ask immediately", "Ask later, after class", "Ask a friend", "Look it up myself"] },
  { q: "Which of these do you enjoy the most?", options: ["Solving puzzles", "Reading stories", "Building things", "Talking with people"] },
  { q: "How do you prepare before an exam?", options: ["Planned revision", "Last-minute studying", "Making my own notes", "Group study"] },
  { q: "If something does not make sense, what do you do?", options: ["Re-read it repeatedly", "Find a different source", "Learn it through an example", "Skip ahead for now"] },
];

/* ============================ AI SERVICE ============================ */
async function callClaude(prompt, expectJSON = true) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: ctrl.signal,
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    clearTimeout(t);
    const data = await res.json();
    let text = (data.content || []).map((b) => (b.type === "text" ? b.text : "")).join("").trim();
    if (!text) throw new Error("empty");
    if (!expectJSON) return { ok: true, data: text };
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const s = text.indexOf("{");
    const e = text.lastIndexOf("}");
    if (s === -1 || e === -1) throw new Error("no json");
    return { ok: true, data: JSON.parse(text.slice(s, e + 1)) };
  } catch (err) {
    clearTimeout(t);
    return { ok: false, data: null };
  }
}

/* ============================ SHARED UI ============================ */
const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap');
    .veda * { box-sizing: border-box; }
    .veda { font-family: 'Inter', system-ui, sans-serif; }
    .display { font-family: 'Fraunces', Georgia, serif; }
    @keyframes floaty { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(30px,-40px) scale(1.08); } }
    @keyframes floaty2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-40px,30px) scale(1.12); } }
    @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
    @keyframes fadeUp { from { opacity:0; transform: translateY(18px);} to { opacity:1; transform:none; } }
    @keyframes popIn { from { opacity:0; transform: scale(.94);} to { opacity:1; transform:scale(1);} }
    @keyframes slideIn { from { opacity:0; transform: translateX(-14px);} to { opacity:1; transform:none; } }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes pulseRing { 0% { box-shadow:0 0 0 0 rgba(233,163,27,.5);} 70% { box-shadow:0 0 0 16px rgba(233,163,27,0);} 100% { box-shadow:0 0 0 0 rgba(233,163,27,0);} }
    @keyframes growBar { from { width: 0%; } }
    .orb { position:absolute; border-radius:9999px; filter: blur(60px); opacity:.55; }
    .fadeUp { animation: fadeUp .55s cubic-bezier(.2,.8,.2,1) both; }
    .popIn { animation: popIn .4s cubic-bezier(.2,.8,.2,1) both; }
    .slideIn { animation: slideIn .4s ease both; }
    .bar-anim { animation: growBar .9s cubic-bezier(.2,.8,.2,1); }
    .lift { transition: transform .25s cubic-bezier(.2,.8,.2,1), box-shadow .25s ease; }
    .lift:hover { transform: translateY(-4px); box-shadow: 0 18px 40px -18px rgba(11,33,73,.45); }
    .press { transition: transform .12s ease; }
    .press:active { transform: scale(.97); }
    .veda button { cursor: pointer; font-family: inherit; }
    .veda input { font-family: inherit; }
    .shine { background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.45) 50%, rgba(255,255,255,0) 100%); background-size: 200% 100%; animation: shimmer 1.6s infinite; }
    .veda ::-webkit-scrollbar { width: 8px; height: 8px; }
    .veda ::-webkit-scrollbar-thumb { background: #c9d4e6; border-radius: 8px; }
    @media (prefers-reduced-motion: reduce) { .veda *, .veda *::before { animation: none !important; transition: none !important; } }
  `}</style>
);

function Logo({ size = 40, light = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
      <circle cx="32" cy="7" r="4.5" fill={C.gold} />
      <path d="M12 13 L32 56 L52 13" stroke={light ? "#fff" : C.navy} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M32 30 V46" stroke={C.gold} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M32 34 L25 27 M32 34 L39 27" stroke={C.gold} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="24" cy="26" r="2.4" fill={C.gold} />
      <circle cx="40" cy="26" r="2.4" fill={C.gold} />
      <path d="M8 44 Q32 56 56 44 Q32 62 8 44Z" fill={light ? "rgba(255,255,255,.9)" : C.navy} opacity=".9" />
    </svg>
  );
}

function AnimatedBG({ dark = false }) {
  return (
    <div style={{ position: "fixed", inset: 0, overflow: "hidden", zIndex: 0, background: dark ? `linear-gradient(140deg, ${C.navyDeep} 0%, ${C.navy} 45%, #12305e 100%)` : `linear-gradient(150deg, ${C.cream} 0%, #F2F6FC 50%, #E9F0FA 100%)` }}>
      <div className="orb" style={{ width: 520, height: 520, top: "-12%", left: "-8%", background: dark ? C.navyMid : "#C9DBF5", animation: "floaty 16s ease-in-out infinite" }} />
      <div className="orb" style={{ width: 420, height: 420, bottom: "-14%", right: "-6%", background: C.gold, opacity: dark ? 0.28 : 0.22, animation: "floaty2 20s ease-in-out infinite" }} />
      <div className="orb" style={{ width: 340, height: 340, top: "40%", right: "22%", background: dark ? "#1d4a8f" : "#DCE9FA", animation: "floaty 24s ease-in-out infinite" }} />
    </div>
  );
}

function Card({ children, style, className = "" }) {
  return (
    <div className={className} style={{ background: "rgba(255,255,255,.92)", border: "1px solid rgba(11,33,73,.08)", borderRadius: 18, boxShadow: "0 10px 30px -20px rgba(11,33,73,.4)", ...style }}>
      {children}
    </div>
  );
}

function Btn({ children, onClick, variant = "primary", style, disabled, small }) {
  const base = { border: "none", borderRadius: 12, fontWeight: 600, padding: small ? "9px 16px" : "13px 22px", fontSize: small ? 13 : 15, opacity: disabled ? 0.55 : 1, pointerEvents: disabled ? "none" : "auto" };
  const v = {
    primary: { background: `linear-gradient(135deg, ${C.navy}, ${C.navyMid})`, color: "#fff" },
    gold: { background: `linear-gradient(135deg, ${C.gold}, ${C.goldSoft})`, color: C.navyDeep },
    ghost: { background: "transparent", color: C.navy, border: `1.5px solid rgba(11,33,73,.22)` },
    soft: { background: C.mist, color: C.navy },
  }[variant];
  return (
    <button className="press lift" onClick={onClick} disabled={disabled} style={{ ...base, ...v, ...style }}>{children}</button>
  );
}

function Chip({ children, tone = "navy" }) {
  const map = { navy: [C.navy, "rgba(11,33,73,.09)"], gold: [C.amber, "rgba(233,163,27,.16)"], green: [C.green, "rgba(30,158,106,.14)"], red: [C.red, "rgba(210,72,63,.13)"] };
  const [fg, bg] = map[tone];
  return <span style={{ background: bg, color: fg, padding: "4px 10px", borderRadius: 999, fontSize: 11.5, fontWeight: 700, letterSpacing: .2, whiteSpace: "nowrap" }}>{children}</span>;
}

function Spinner({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, color: C.navy, fontSize: 14, fontWeight: 500 }}>
      <div style={{ width: 18, height: 18, border: `2.5px solid rgba(11,33,73,.2)`, borderTopColor: C.gold, borderRadius: 999, animation: "spin .8s linear infinite" }} />
      {label}
    </div>
  );
}

function Bar({ pct, color, height = 9 }) {
  return (
    <div style={{ background: "rgba(11,33,73,.09)", borderRadius: 999, height, overflow: "hidden" }}>
      <div className="bar-anim" style={{ width: `${Math.max(2, pct)}%`, height: "100%", borderRadius: 999, background: color }} />
    </div>
  );
}

function Ring({ pct, size = 128 }) {
  const r = size / 2 - 10;
  const circ = 2 * Math.PI * r;
  const [v, setV] = useState(0);
  useEffect(() => { const t = setTimeout(() => setV(pct), 60); return () => clearTimeout(t); }, [pct]);
  const color = pct >= 70 ? C.green : pct >= 45 ? C.gold : C.red;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(11,33,73,.1)" strokeWidth="10" fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth="10" fill="none" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={circ - (circ * v) / 100} style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div className="display" style={{ fontSize: 30, fontWeight: 700, color: C.navy, lineHeight: 1 }}>{Math.round(pct)}%</div>
          <div style={{ fontSize: 10.5, color: "#6B7B95", fontWeight: 600, marginTop: 3 }}>UNDERSTOOD</div>
        </div>
      </div>
    </div>
  );
}

const statusTone = (s) => (s === "G" ? "green" : s === "Y" ? "gold" : "red");
const statusLabel = (s) => (s === "G" ? "Topper" : s === "Y" ? "Average" : "Below Avg");

/* ============================ LOGIN ============================ */
function Login({ onLogin, offline }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = (e0, p0) => {
    const em = (e0 ?? email).trim().toLowerCase();
    const pass = p0 ?? pw;
    if (!em || !pass) { setErr("Enter both your email and password."); return; }
    setBusy(true); setErr("");
    setTimeout(() => {
      if (em === "teacher@vedai.in" && pass === "teach123") onLogin({ role: "teacher", name: "Dr. Meera Joshi", email: em });
      else if (em === "ravi@vedai.in" && pass === "stud123") onLogin({ role: "student", name: "Ravi Sharma", id: "s1", email: em });
      else { setErr("Incorrect credentials. Use a demo account below."); setBusy(false); }
    }, 550);
  };

  const inputStyle = { width: "100%", padding: "13px 15px", borderRadius: 12, border: "1px solid rgba(255,255,255,.22)", background: "rgba(255,255,255,.08)", color: "#fff", fontSize: 14.5, outline: "none" };

  return (
    <div className="veda" style={{ minHeight: "100vh", position: "relative", color: "#fff" }}>
      <Styles />
      <AnimatedBG dark />
      <div style={{ position: "relative", zIndex: 1, minHeight: "100vh", display: "grid", gridTemplateColumns: "1.15fr .85fr", gap: 0 }}>
        {/* HERO */}
        <div style={{ padding: "clamp(28px,5vw,64px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div className="fadeUp" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 40 }}>
            <Logo size={46} light />
            <div>
              <div className="display" style={{ fontSize: 26, fontWeight: 700, letterSpacing: -.5 }}>
                Ved<span style={{ color: C.gold }}>AI</span>
              </div>
              <div style={{ fontSize: 10.5, letterSpacing: 2, color: "rgba(255,255,255,.55)", fontWeight: 600 }}>SMART CLASSROOM</div>
            </div>
          </div>

          <div className="fadeUp" style={{ animationDelay: ".08s" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(233,163,27,.14)", border: "1px solid rgba(233,163,27,.35)", color: C.goldSoft, padding: "7px 14px", borderRadius: 999, fontSize: 12, fontWeight: 600, marginBottom: 22 }}>
              <span style={{ width: 7, height: 7, borderRadius: 999, background: C.gold, display: "inline-block", animation: "pulseRing 2s infinite" }} />
              BOB HACKS'26 · Problem Statement 3
            </div>
            <h1 className="display" style={{ fontSize: "clamp(38px,5vw,62px)", lineHeight: 1.05, margin: 0, fontWeight: 700, letterSpacing: -1.5 }}>
              Feedback during the<br /><span style={{ color: C.gold }}>lecture</span>, not after<br />the exam.
            </h1>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: "rgba(255,255,255,.72)", maxWidth: 520, marginTop: 22 }}>
              Transforming classrooms into timeless wisdom. A single quiz session captures attendance, engagement, weak topics and at-risk students, automatically.
            </p>
          </div>

          <div className="fadeUp" style={{ animationDelay: ".16s", display: "flex", gap: 14, marginTop: 40, flexWrap: "wrap" }}>
            {[["90 sec", "Feedback loop"], ["9", "Student personas"], ["3-Axis", "Profiling"], ["0", "Extra teacher effort"]].map(([n, l]) => (
              <div key={l} style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 14, padding: "14px 18px", minWidth: 128 }}>
                <div className="display" style={{ fontSize: 24, fontWeight: 700, color: C.gold }}>{n}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,.6)", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* LOGIN PANEL */}
        <div style={{ background: "rgba(6,21,48,.55)", backdropFilter: "blur(20px)", borderLeft: "1px solid rgba(255,255,255,.1)", padding: "clamp(28px,4vw,48px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div className="fadeUp" style={{ animationDelay: ".1s", maxWidth: 380, width: "100%", margin: "0 auto" }}>
            <h2 className="display" style={{ fontSize: 30, margin: 0, fontWeight: 600 }}>Sign in</h2>
            <p style={{ color: "rgba(255,255,255,.55)", fontSize: 14, marginTop: 8, marginBottom: 28 }}>Teachers and students have separate portals.</p>

            <label style={{ fontSize: 12.5, fontWeight: 600, color: "rgba(255,255,255,.7)" }}>Email</label>
            <input style={{ ...inputStyle, marginTop: 6, marginBottom: 16 }} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@vedai.in" />

            <label style={{ fontSize: 12.5, fontWeight: 600, color: "rgba(255,255,255,.7)" }}>Password</label>
            <input type="password" style={{ ...inputStyle, marginTop: 6 }} value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} placeholder="••••••••" />

            {err && <div className="popIn" style={{ marginTop: 14, background: "rgba(210,72,63,.16)", border: "1px solid rgba(210,72,63,.4)", color: "#FFB4AE", padding: "10px 13px", borderRadius: 10, fontSize: 13 }}>{err}</div>}

            <Btn variant="gold" onClick={() => submit()} disabled={busy} style={{ width: "100%", marginTop: 22 }}>
              {busy ? "Signing in…" : "Sign in"}
            </Btn>

            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "26px 0 18px", color: "rgba(255,255,255,.35)", fontSize: 11.5, fontWeight: 600 }}>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,.15)" }} />DEMO ACCOUNTS<div style={{ flex: 1, height: 1, background: "rgba(255,255,255,.15)" }} />
            </div>

            <div style={{ display: "grid", gap: 10 }}>
              <button className="press lift" onClick={() => submit("teacher@vedai.in", "teach123")} style={{ textAlign: "left", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)", borderRadius: 12, padding: "13px 15px", color: "#fff" }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>👩‍🏫 Teacher — Dr. Meera Joshi</div>
                <div style={{ fontSize: 11.5, color: "rgba(255,255,255,.5)", marginTop: 3 }}>teacher@vedai.in · teach123</div>
              </button>
              <button className="press lift" onClick={() => submit("ravi@vedai.in", "stud123")} style={{ textAlign: "left", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)", borderRadius: 12, padding: "13px 15px", color: "#fff" }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>🎓 Student — Ravi Sharma</div>
                <div style={{ fontSize: 11.5, color: "rgba(255,255,255,.5)", marginTop: 3 }}>ravi@vedai.in · stud123</div>
              </button>
            </div>
            {offline && <div style={{ marginTop: 18, fontSize: 11.5, color: C.goldSoft }}>Offline mode ready. The demo runs without an internet connection.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================ SHELL ============================ */
function Shell({ user, onLogout, tabs, tab, setTab, offline, children }) {
  return (
    <div className="veda" style={{ minHeight: "100vh", position: "relative", color: C.ink }}>
      <Styles />
      <AnimatedBG />
      <div style={{ position: "relative", zIndex: 1 }}>
        <header style={{ position: "sticky", top: 0, zIndex: 20, background: "rgba(255,255,255,.82)", backdropFilter: "blur(18px)", borderBottom: "1px solid rgba(11,33,73,.09)" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto", padding: "12px 22px", display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Logo size={34} />
              <div>
                <div className="display" style={{ fontSize: 19, fontWeight: 700, color: C.navy, lineHeight: 1 }}>Ved<span style={{ color: C.gold }}>AI</span></div>
                <div style={{ fontSize: 9, letterSpacing: 1.6, color: "#8494AC", fontWeight: 700 }}>{user.role === "teacher" ? "TEACHER PORTAL" : "STUDENT PORTAL"}</div>
              </div>
            </div>

            <nav style={{ display: "flex", gap: 4, marginLeft: 12, flexWrap: "wrap" }}>
              {tabs.map((t) => (
                <button key={t.id} className="press" onClick={() => setTab(t.id)}
                  style={{ border: "none", background: tab === t.id ? C.navy : "transparent", color: tab === t.id ? "#fff" : "#5C6E8A", padding: "9px 15px", borderRadius: 10, fontSize: 13.5, fontWeight: 600, transition: "all .2s" }}>
                  {t.label}
                </button>
              ))}
            </nav>

            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
              {offline && <Chip tone="gold">⚡ Offline mode</Chip>}
              <div style={{ textAlign: "right", lineHeight: 1.25 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>{user.name}</div>
                <div style={{ fontSize: 11, color: "#8494AC" }}>{user.email}</div>
              </div>
              <Btn variant="ghost" small onClick={onLogout}>Logout</Btn>
            </div>
          </div>
        </header>
        <main style={{ maxWidth: 1240, margin: "0 auto", padding: "26px 22px 60px" }}>{children}</main>
      </div>
    </div>
  );
}

function PageHead({ title, sub, right }) {
  return (
    <div className="fadeUp" style={{ display: "flex", alignItems: "flex-end", gap: 16, marginBottom: 22, flexWrap: "wrap" }}>
      <div>
        <h1 className="display" style={{ fontSize: 32, margin: 0, fontWeight: 700, color: C.navy, letterSpacing: -.6 }}>{title}</h1>
        <p style={{ margin: "6px 0 0", color: "#66788F", fontSize: 14.5 }}>{sub}</p>
      </div>
      <div style={{ marginLeft: "auto" }}>{right}</div>
    </div>
  );
}

/* ============================ TEACHER: QUIZ STUDIO ============================ */
function QuizStudio({ store, setStore, setOffline, goDash }) {
  const [topic, setTopic] = useState("Photosynthesis");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const generate = async () => {
    if (!topic.trim()) { setNote("Enter a topic first."); return; }
    setBusy(true); setNote("");
    const prompt = `You are an expert Indian school teacher. Create exactly 5 multiple-choice questions on the topic: "${topic}".
Respond ONLY with valid JSON, no markdown, no preamble, in this exact shape:
{"questions":[{"q":"question text","options":["a","b","c","d"],"correctIdx":0,"explanation":"1-2 line explanation in clear, simple English","concept":"short sub-concept name"}]}
Rules: exactly 5 questions, exactly 4 options each, correctIdx is 0-3, explanations must be in clear, professional English and student-friendly.`;
    const r = await callClaude(prompt);
    let quiz;
    if (r.ok && r.data && Array.isArray(r.data.questions) && r.data.questions.length) {
      quiz = { topic: topic.trim(), questions: r.data.questions.slice(0, 5).map((q) => ({ ...q, options: (q.options || []).slice(0, 4), concept: q.concept || topic })) };
      setOffline(false);
    } else {
      quiz = { ...FALLBACK_QUIZ, topic: topic.trim() };
      setOffline(true);
      setNote("AI is currently unreachable, so an offline quiz has been loaded. You can continue the demo.");
    }
    const code = "VED" + Math.floor(100 + Math.random() * 900);
    setStore((s) => ({ ...s, quiz, session: { code, active: true, responses: {}, doubts: [] } }));
    setBusy(false);
  };

  const q = store.quiz;
  return (
    <>
      <PageHead title="Quiz Studio" sub="Paste a lecture topic and AI generates a smart quiz in seconds." />
      <div style={{ display: "grid", gridTemplateColumns: "minmax(300px,.9fr) 1.4fr", gap: 20, alignItems: "start" }}>
        <Card className="fadeUp" style={{ padding: 22 }}>
          <label style={{ fontSize: 12.5, fontWeight: 700, color: C.navy }}>LECTURE TOPIC / NOTES</label>
          <textarea value={topic} onChange={(e) => setTopic(e.target.value)} rows={5}
            style={{ width: "100%", marginTop: 8, padding: 14, borderRadius: 12, border: "1px solid rgba(11,33,73,.15)", fontSize: 14.5, resize: "vertical", outline: "none", fontFamily: "inherit", background: "#fff" }}
            placeholder="e.g. Photosynthesis — light reaction, Calvin cycle…" />
          <Btn variant="gold" onClick={generate} disabled={busy} style={{ width: "100%", marginTop: 14 }}>
            {busy ? "Generating…" : "✨ Generate Quiz with AI"}
          </Btn>
          {busy && <div style={{ marginTop: 14 }}><Spinner label="Building questions…" /></div>}
          {note && <div className="popIn" style={{ marginTop: 14, background: "rgba(233,163,27,.12)", border: "1px solid rgba(233,163,27,.35)", padding: "10px 12px", borderRadius: 10, fontSize: 12.5, color: C.amber, fontWeight: 500 }}>{note}</div>}

          {store.session?.code && (
            <div className="popIn" style={{ marginTop: 20, padding: 18, borderRadius: 14, background: `linear-gradient(135deg, ${C.navy}, ${C.navyMid})`, color: "#fff", textAlign: "center" }}>
              <div style={{ fontSize: 11.5, letterSpacing: 1.5, opacity: .7, fontWeight: 700 }}>LIVE SESSION CODE</div>
              <div className="display" style={{ fontSize: 40, fontWeight: 700, color: C.gold, letterSpacing: 3, margin: "6px 0" }}>{store.session.code}</div>
              <div style={{ fontSize: 12, opacity: .75 }}>Students join with this code; attendance is marked automatically</div>
              <Btn variant="gold" small onClick={goDash} style={{ marginTop: 14 }}>Open Live Dashboard</Btn>
            </div>
          )}
        </Card>

        <Card className="fadeUp" style={{ padding: 22, animationDelay: ".08s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <h3 className="display" style={{ margin: 0, fontSize: 20, color: C.navy }}>Generated Quiz</h3>
            {q && <Chip tone="gold">{q.topic}</Chip>}
            {q && <Chip tone="navy">{q.questions.length} questions</Chip>}
          </div>
          {!q && <div style={{ padding: "40px 0", textAlign: "center", color: "#8494AC", fontSize: 14 }}>No quiz yet. Enter a topic on the left and generate one.</div>}
          <div style={{ display: "grid", gap: 12 }}>
            {q?.questions.map((it, i) => (
              <div key={i} className="fadeUp" style={{ animationDelay: `${i * 0.06}s`, border: "1px solid rgba(11,33,73,.1)", borderRadius: 14, padding: 16, background: "#fff" }}>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 8, background: C.navy, color: "#fff", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14.5, lineHeight: 1.45 }}>{it.q}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginTop: 10 }}>
                      {it.options.map((o, j) => (
                        <div key={j} style={{ fontSize: 13, padding: "7px 11px", borderRadius: 9, background: j === it.correctIdx ? "rgba(30,158,106,.12)" : C.mist, color: j === it.correctIdx ? C.green : "#4A5B75", fontWeight: j === it.correctIdx ? 700 : 500 }}>
                          {String.fromCharCode(65 + j)}. {o} {j === it.correctIdx && "✓"}
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: 9, fontSize: 12.5, color: "#66788F", fontStyle: "italic" }}>💡 {it.explanation}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

/* ============================ TEACHER: LIVE DASHBOARD ============================ */
function LiveDashboard({ store }) {
  const { quiz, session, students } = store;
  const responses = Object.values(session?.responses || {});
  const joined = responses.length;

  if (!quiz || !session?.code) {
    return (<><PageHead title="Live Dashboard" sub="Real-time class data appears here once a session begins." />
      <Card style={{ padding: 60, textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 10 }}>📡</div>
        <div style={{ fontWeight: 700, color: C.navy, fontSize: 17 }}>No live session</div>
        <div style={{ color: "#8494AC", marginTop: 6, fontSize: 14 }}>Go to Quiz Studio, generate a quiz and start a session.</div>
      </Card></>);
  }

  const totalQ = quiz.questions.length;
  const perQ = quiz.questions.map((_, qi) => {
    const attempts = responses.filter((r) => r.answers[qi] !== undefined && r.answers[qi] !== null);
    const correct = attempts.filter((r) => r.answers[qi] === quiz.questions[qi].correctIdx).length;
    return { attempts: attempts.length, correct, pct: attempts.length ? Math.round((correct / attempts.length) * 100) : 0 };
  });
  const overall = responses.length ? Math.round((responses.reduce((a, r) => a + r.score, 0) / (responses.length * totalQ)) * 100) : 0;
  const weakest = perQ.reduce((acc, cur, i) => (cur.attempts && cur.pct < acc.pct ? { pct: cur.pct, i } : acc), { pct: 101, i: -1 });
  const atRisk = students.filter((s) => s.status === "R");

  return (
    <>
      <PageHead title="Live Dashboard" sub={`Session ${session.code} — real-time class understanding`}
        right={<div style={{ display: "flex", gap: 8 }}><Chip tone="green">● LIVE</Chip><Chip tone="navy">{quiz.topic}</Chip></div>} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 16, marginBottom: 18 }}>
        <Card className="fadeUp lift" style={{ padding: 20, display: "flex", alignItems: "center", gap: 16 }}>
          <Ring pct={overall} size={110} />
          <div>
            <div style={{ fontSize: 12.5, color: "#66788F", fontWeight: 600 }}>Class Understanding</div>
            <div style={{ fontSize: 12.5, color: overall >= 70 ? C.green : overall >= 45 ? C.amber : C.red, fontWeight: 700, marginTop: 4 }}>
              {overall >= 70 ? "The class is comfortable" : overall >= 45 ? "Some revision is needed" : "Re-teaching is required"}
            </div>
          </div>
        </Card>
        {[
          ["Attendance", `${joined}/${students.length}`, "Marked automatically on session join", C.navy],
          ["Responses", `${joined}`, "Quiz submissions received", C.navy],
          ["At-Risk Students", `${atRisk.length}`, "Flagged based on performance trends", C.red],
        ].map(([l, v, s, col], i) => (
          <Card key={l} className="fadeUp lift" style={{ padding: 20, animationDelay: `${0.06 * (i + 1)}s` }}>
            <div style={{ fontSize: 12.5, color: "#66788F", fontWeight: 600 }}>{l}</div>
            <div className="display" style={{ fontSize: 38, fontWeight: 700, color: col, lineHeight: 1.15 }}>{v}</div>
            <div style={{ fontSize: 12, color: "#8494AC" }}>{s}</div>
          </Card>
        ))}
      </div>

      {weakest.i >= 0 && perQ[weakest.i].pct < 70 && (
        <Card className="popIn" style={{ padding: 20, marginBottom: 18, background: `linear-gradient(120deg, rgba(210,72,63,.1), rgba(233,163,27,.09))`, border: "1px solid rgba(210,72,63,.28)" }}>
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <div style={{ fontSize: 26 }}>🚨</div>
            <div>
              <div style={{ fontWeight: 800, color: C.red, fontSize: 15 }}>AI Alert — immediate action recommended</div>
              <div style={{ marginTop: 5, fontSize: 14.5, color: C.ink, lineHeight: 1.55 }}>
                <b>{100 - perQ[weakest.i].pct}% students</b> Q{weakest.i + 1} answered incorrectly. Concept: <b>{quiz.questions[weakest.i].concept}</b>. Re-explain this concept now rather than waiting until the exam.
              </div>
            </div>
          </div>
        </Card>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1.35fr .95fr", gap: 18 }}>
        <Card className="fadeUp" style={{ padding: 22 }}>
          <h3 className="display" style={{ margin: "0 0 16px", fontSize: 19, color: C.navy }}>Per-Question Breakdown</h3>
          {perQ.map((p, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                <span style={{ fontWeight: 600 }}>Q{i + 1} · {quiz.questions[i].concept}</span>
                <span style={{ fontWeight: 700, color: p.pct >= 70 ? C.green : p.pct >= 45 ? C.amber : C.red }}>
                  {p.attempts ? `${p.pct}% correct` : "no responses"}
                </span>
              </div>
              <Bar pct={p.pct} color={p.pct >= 70 ? C.green : p.pct >= 45 ? C.gold : C.red} />
            </div>
          ))}
          {!joined && <div style={{ color: "#8494AC", fontSize: 13.5, marginTop: 8 }}>No responses yet. Submit a quiz from the student portal to see live data.</div>}
        </Card>

        <Card className="fadeUp" style={{ padding: 22, animationDelay: ".08s" }}>
          <h3 className="display" style={{ margin: "0 0 14px", fontSize: 19, color: C.navy }}>At-Risk Students</h3>
          {atRisk.map((s) => (
            <div key={s.id} className="lift" style={{ display: "flex", gap: 12, alignItems: "center", padding: 12, borderRadius: 12, background: "rgba(210,72,63,.07)", marginBottom: 9 }}>
              <div style={{ width: 36, height: 36, borderRadius: 999, background: C.red, color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 14 }}>{s.name[0]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>{s.name}</div>
                <div style={{ fontSize: 11.5, color: "#8494AC" }}>{s.persona} · attendance {s.att}%</div>
              </div>
              <Chip tone="red">{s.marks}%</Chip>
            </div>
          ))}
          <div style={{ marginTop: 14, padding: 13, borderRadius: 12, background: C.mist, fontSize: 12.5, color: "#4A5B75", lineHeight: 1.55 }}>
            <b>Why flagged?</b> Based on trends across all three axes — marks, thinking and communication — well before results are declared.
          </div>
        </Card>
      </div>

      {(store.session.doubts || []).length > 0 && (
        <Card className="fadeUp" style={{ padding: 22, marginTop: 18 }}>
          <h3 className="display" style={{ margin: "0 0 6px", fontSize: 19, color: C.navy }}>Anonymous Doubts (live)</h3>
          <p style={{ margin: "0 0 14px", fontSize: 13, color: "#8494AC" }}>Names are hidden, so hesitant students ask freely.</p>
          {store.session.doubts.map((d, i) => (
            <div key={i} className="slideIn" style={{ padding: 13, borderRadius: 12, background: C.mist, marginBottom: 9, fontSize: 13.5 }}>
              <b style={{ color: C.navy }}>Anonymous:</b> {d.text}
            </div>
          ))}
        </Card>
      )}
    </>
  );
}

/* ============================ TEACHER: CLASS SHEET ============================ */
function ClassSheet({ store, setStore, setOffline }) {
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState(null);
  const [card, setCard] = useState(null);
  const [busy, setBusy] = useState(false);

  const list = store.students.filter((s) => filter === "all" || s.status === filter);

  const makeCard = async (s) => {
    setBusy(true); setCard(null);
    const prompt = `You are an Indian school teacher writing a short weekly report for a parent. Student: ${s.name}, marks ${s.marks}%, thinking level ${s.thinking}, communication level ${s.comm}, persona "${s.persona}", attendance ${s.att}%, weak topics: ${s.weak.join(", ") || "none"}.
Respond ONLY with valid JSON, no markdown: {"summary":"2 lines in clear, professional English","strengths":"short phrase","focus":"short phrase","tip":"1 practical line of advice for the parent, in clear English"}`;
    const r = await callClaude(prompt);
    if (r.ok && r.data && r.data.summary) { setCard(r.data); setOffline(false); }
    else { setCard(FALLBACK_PARENT); setOffline(true); }
    setBusy(false);
  };

  const cellHead = { textAlign: "left", padding: "11px 12px", fontSize: 11.5, letterSpacing: .6, color: "#66788F", fontWeight: 700, borderBottom: "1px solid rgba(11,33,73,.1)", whiteSpace: "nowrap" };
  const cell = { padding: "12px", fontSize: 13.5, borderBottom: "1px solid rgba(11,33,73,.06)" };
  const lvl = (v) => <Chip tone={v === "High" ? "green" : v === "Mid" ? "gold" : "red"}>{v}</Chip>;

  return (
    <>
      <PageHead title="Class Sheet" sub="A three-axis profile of every student: marks, thinking and communication."
        right={<div style={{ display: "flex", gap: 6 }}>
          {[["all", "All"], ["G", "🟢 Topper"], ["Y", "🟡 Average"], ["R", "🔴 Below Avg"]].map(([k, l]) => (
            <Btn key={k} small variant={filter === k ? "primary" : "ghost"} onClick={() => setFilter(k)}>{l}</Btn>
          ))}
        </div>} />

      <div style={{ display: "grid", gridTemplateColumns: sel ? "1.6fr .9fr" : "1fr", gap: 18, alignItems: "start" }}>
        <Card className="fadeUp" style={{ padding: 8, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 760 }}>
            <thead><tr>
              {["STUDENT", "PARENT", "MARKS", "THINKING", "COMM", "PERSONA", "STATUS"].map((h) => <th key={h} style={cellHead}>{h}</th>)}
            </tr></thead>
            <tbody>
              {list.map((s, i) => (
                <tr key={s.id} onClick={() => { setSel(s); setCard(null); }} className="lift"
                  style={{ cursor: "pointer", background: sel?.id === s.id ? "rgba(233,163,27,.09)" : "transparent", animation: `fadeUp .4s ${i * 0.03}s both` }}>
                  <td style={{ ...cell, fontWeight: 700, color: C.navy }}>{s.name}</td>
                  <td style={{ ...cell, color: "#66788F" }}>{s.parent}</td>
                  <td style={cell}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 46 }}><Bar pct={s.marks} color={s.marks >= 75 ? C.green : s.marks >= 50 ? C.gold : C.red} height={6} /></div>
                      <b>{s.marks}%</b>
                    </div>
                  </td>
                  <td style={cell}>{lvl(s.thinking)}</td>
                  <td style={cell}>{lvl(s.comm)}</td>
                  <td style={{ ...cell, fontWeight: 600, color: C.navyMid }}>{s.persona}</td>
                  <td style={cell}><Chip tone={statusTone(s.status)}>{statusLabel(s.status)}</Chip></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {sel && (
          <Card className="popIn" style={{ padding: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 46, height: 46, borderRadius: 999, background: `linear-gradient(135deg,${C.navy},${C.navyMid})`, color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 18 }}>{sel.name[0]}</div>
              <div>
                <div className="display" style={{ fontSize: 19, fontWeight: 700, color: C.navy }}>{sel.name}</div>
                <div style={{ fontSize: 12.5, color: "#8494AC" }}>Parent: {sel.parent} · Attendance {sel.att}%</div>
              </div>
            </div>

            <div style={{ marginTop: 16, padding: 14, borderRadius: 12, background: `linear-gradient(120deg, rgba(11,33,73,.05), rgba(233,163,27,.08))` }}>
              <Chip tone="gold">{sel.persona}</Chip>
              <div style={{ marginTop: 9, fontSize: 13.5, lineHeight: 1.55, color: C.ink }}>
                <b>Teaching strategy:</b> {PERSONA_STRATEGY[sel.persona] || "Generate a personalised plan."}
              </div>
            </div>

            <div style={{ marginTop: 14, fontSize: 13 }}>
              <b style={{ color: C.navy }}>Weak topics:</b> {sel.weak.length ? sel.weak.join(", ") : "none"}<br />
              <b style={{ color: C.navy }}>Mastered:</b> {sel.mastered.length ? sel.mastered.join(", ") : "—"}
            </div>

            <Btn variant="gold" onClick={() => makeCard(sel)} disabled={busy} style={{ width: "100%", marginTop: 16 }}>
              {busy ? "Generating…" : "📩 Generate Parent Card"}
            </Btn>
            {busy && <div style={{ marginTop: 12 }}><Spinner label="Preparing the parent summary…" /></div>}

            {card && (
              <div className="popIn" style={{ marginTop: 14, padding: 16, borderRadius: 14, border: `1px solid rgba(233,163,27,.4)`, background: "rgba(233,163,27,.07)" }}>
                <div style={{ fontSize: 11, letterSpacing: 1.2, fontWeight: 700, color: C.amber }}>WEEKLY PARENT SUMMARY</div>
                <div style={{ marginTop: 8, fontSize: 13.5, lineHeight: 1.6 }}>{card.summary}</div>
                <div style={{ marginTop: 10, fontSize: 13 }}><b>Strengths:</b> {card.strengths}</div>
                <div style={{ fontSize: 13 }}><b>Focus area:</b> {card.focus}</div>
                <div style={{ marginTop: 8, fontSize: 13, fontStyle: "italic", color: "#4A5B75" }}>💡 {card.tip}</div>
              </div>
            )}
          </Card>
        )}
      </div>
    </>
  );
}

/* ============================ STUDENT: QUIZ PLAYER ============================ */
function StudentQuiz({ store, setStore, user }) {
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const s = store.session;
  const mine = s?.responses?.[user.id];
  const joined = store.joined;
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]);

  const join = () => {
    if (!s?.code) { setErr("There is no live session right now. Ask your teacher to start one."); return; }
    if (code.trim().toUpperCase() !== s.code) { setErr("That code is incorrect. Check your teacher's screen and try again."); return; }
    setErr(""); setStore((p) => ({ ...p, joined: true }));
  };

  const submitAnswer = () => {
    if (picked === null) return;
    const next = [...answers]; next[idx] = picked; setAnswers(next);
  };

  const nextQ = () => {
    if (idx < store.quiz.questions.length - 1) { setIdx(idx + 1); setPicked(null); }
    else {
      const score = answers.reduce((a, v, i) => a + (v === store.quiz.questions[i].correctIdx ? 1 : 0), 0);
      const weak = store.quiz.questions.filter((q, i) => answers[i] !== q.correctIdx).map((q) => q.concept);
      setStore((p) => ({
        ...p,
        session: { ...p.session, responses: { ...p.session.responses, [user.id]: { answers, score } } },
        students: p.students.map((st) => (st.id === user.id ? { ...st, weak: Array.from(new Set([...st.weak, ...weak])) } : st)),
      }));
    }
  };

  if (!s?.code || !store.quiz) {
    return (<><PageHead title="Live Class" sub="Enter the session code to join." />
      <Card style={{ padding: 60, textAlign: "center" }}>
        <div style={{ fontSize: 40 }}>⏳</div>
        <div style={{ fontWeight: 700, color: C.navy, marginTop: 8, fontSize: 17 }}>No live session yet</div>
        <div style={{ color: "#8494AC", marginTop: 6, fontSize: 14 }}>The session will appear here as soon as the teacher generates a quiz.</div>
      </Card></>);
  }

  if (!joined) {
    return (<><PageHead title="Join Live Class" sub="Enter the code displayed on your teacher's screen." />
      <Card className="popIn" style={{ padding: 34, maxWidth: 440, margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: 38 }}>🔐</div>
        <div className="display" style={{ fontSize: 22, fontWeight: 700, color: C.navy, marginTop: 8 }}>Session Code</div>
        <input value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => e.key === "Enter" && join()} placeholder="VED123"
          style={{ width: "100%", marginTop: 16, padding: "15px", borderRadius: 12, border: "1px solid rgba(11,33,73,.18)", fontSize: 22, textAlign: "center", letterSpacing: 5, fontWeight: 700, color: C.navy, outline: "none", textTransform: "uppercase" }} />
        {err && <div className="popIn" style={{ marginTop: 12, color: C.red, fontSize: 13 }}>{err}</div>}
        <Btn variant="gold" onClick={join} style={{ width: "100%", marginTop: 16 }}>Join session</Btn>
        <div style={{ marginTop: 12, fontSize: 12, color: "#8494AC" }}>Your attendance is marked automatically when you join.</div>
      </Card></>);
  }

  if (mine) {
    const total = store.quiz.questions.length;
    const pct = Math.round((mine.score / total) * 100);
    return (<><PageHead title="Quiz complete" sub="Instant feedback. Your teacher receives this data live." />
      <Card className="popIn" style={{ padding: 30, maxWidth: 720, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
          <Ring pct={pct} size={140} />
          <div style={{ flex: 1, minWidth: 220 }}>
            <div className="display" style={{ fontSize: 26, fontWeight: 700, color: C.navy }}>{mine.score} / {total} correct</div>
            <div style={{ color: "#66788F", marginTop: 6, fontSize: 14.5, lineHeight: 1.6 }}>
              {pct >= 80 ? "Excellent work. Topic mastered." : pct >= 50 ? "Good effort. One concept still needs work." : "No problem. Use the Doubt Bot to clear this topic."}
            </div>
            <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {store.quiz.questions.map((q, i) => (
                <Chip key={i} tone={mine.answers[i] === q.correctIdx ? "green" : "red"}>Q{i + 1} {mine.answers[i] === q.correctIdx ? "✓" : "✗"}</Chip>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 22 }}>
          {store.quiz.questions.map((q, i) => (
            <div key={i} style={{ padding: 14, borderRadius: 12, background: C.mist, marginBottom: 9 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>Q{i + 1}. {q.q}</div>
              <div style={{ fontSize: 13, marginTop: 6, color: mine.answers[i] === q.correctIdx ? C.green : C.red, fontWeight: 600 }}>
                Your answer: {q.options[mine.answers[i]] ?? "—"} {mine.answers[i] === q.correctIdx ? "✓" : `✗ · Correct: ${q.options[q.correctIdx]}`}
              </div>
              <div style={{ fontSize: 12.5, color: "#66788F", marginTop: 5, fontStyle: "italic" }}>💡 {q.explanation}</div>
            </div>
          ))}
        </div>
      </Card></>);
  }

  const q = store.quiz.questions[idx];
  const answered = answers[idx] !== undefined;
  const correct = answered && answers[idx] === q.correctIdx;

  return (
    <>
      <PageHead title={store.quiz.topic} sub={`Question ${idx + 1} of ${store.quiz.questions.length} · instant feedback on every answer`} />
      <Card className="fadeUp" style={{ padding: 28, maxWidth: 760, margin: "0 auto" }}>
        <Bar pct={((idx + (answered ? 1 : 0)) / store.quiz.questions.length) * 100} color={C.gold} height={6} />
        <div className="display" style={{ fontSize: 22, fontWeight: 600, color: C.navy, marginTop: 20, lineHeight: 1.4 }}>{q.q}</div>
        <div style={{ display: "grid", gap: 10, marginTop: 20 }}>
          {q.options.map((o, j) => {
            const isPicked = (answered ? answers[idx] : picked) === j;
            const showRight = answered && j === q.correctIdx;
            const showWrong = answered && isPicked && j !== q.correctIdx;
            return (
              <button key={j} className="press" onClick={() => !answered && setPicked(j)}
                style={{
                  textAlign: "left", padding: "15px 17px", borderRadius: 13, fontSize: 15, fontWeight: 500,
                  border: `1.5px solid ${showRight ? C.green : showWrong ? C.red : isPicked ? C.navy : "rgba(11,33,73,.14)"}`,
                  background: showRight ? "rgba(30,158,106,.1)" : showWrong ? "rgba(210,72,63,.09)" : isPicked ? "rgba(11,33,73,.06)" : "#fff",
                  color: C.ink, transition: "all .2s",
                }}>
                <b style={{ color: C.navyMid, marginRight: 8 }}>{String.fromCharCode(65 + j)}</b>{o}
                {showRight && <span style={{ float: "right", color: C.green, fontWeight: 700 }}>Correct</span>}
                {showWrong && <span style={{ float: "right", color: C.red, fontWeight: 700 }}>✗</span>}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="popIn" style={{ marginTop: 18, padding: 16, borderRadius: 13, background: correct ? "rgba(30,158,106,.09)" : "rgba(233,163,27,.1)", border: `1px solid ${correct ? "rgba(30,158,106,.3)" : "rgba(233,163,27,.35)"}` }}>
            <div style={{ fontWeight: 700, color: correct ? C.green : C.amber, fontSize: 14 }}>{correct ? "Correct." : "Let's understand this."}</div>
            <div style={{ marginTop: 6, fontSize: 14, lineHeight: 1.6 }}>{q.explanation}</div>
          </div>
        )}

        <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end", gap: 10 }}>
          {!answered ? <Btn variant="primary" onClick={submitAnswer} disabled={picked === null}>Submit answer</Btn>
            : <Btn variant="gold" onClick={nextQ}>{idx < store.quiz.questions.length - 1 ? "Next question" : "Finish quiz"}</Btn>}
        </div>
      </Card>
    </>
  );
}

/* ============================ STUDENT: DOUBT BOT ============================ */
function DoubtBot({ store, setStore, setOffline }) {
  const [msgs, setMsgs] = useState([{ role: "ai", text: "Hello, I am the VedAI Doubt Bot. Ask any question anonymously — your name is never shared with the class. What would you like explained?" }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy]);

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    setMsgs((m) => [...m, { role: "me", text }]); setInput(""); setBusy(true);
    setStore((p) => ({ ...p, session: p.session ? { ...p.session, doubts: [...(p.session.doubts || []), { text }] } : p.session }));

    const prompt = `You are a friendly Indian school teacher's AI assistant helping a student who is hesitant to ask in class. Topic context: "${store.quiz?.topic || "school syllabus"}". Student's doubt: "${text}".
Answer in clear, simple, professional English, maximum 80 words, warm and encouraging, with one concrete example or memory trick. Plain text only, no markdown.`;
    const r = await callClaude(prompt, false);
    if (r.ok) { setMsgs((m) => [...m, { role: "ai", text: r.data }]); setOffline(false); }
    else { setMsgs((m) => [...m, { role: "ai", text: FALLBACK_DOUBT }]); setOffline(true); }
    setBusy(false);
  };

  return (
    <>
      <PageHead title="Doubt Bot" sub="Anonymous by design. Your teacher sees the question, never your name." />
      <Card className="fadeUp" style={{ padding: 0, maxWidth: 760, margin: "0 auto", overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", background: `linear-gradient(135deg,${C.navy},${C.navyMid})`, color: "#fff", display: "flex", alignItems: "center", gap: 10 }}>
          <Logo size={26} light />
          <div><div style={{ fontWeight: 700, fontSize: 14.5 }}>VedAI Doubt Bot</div><div style={{ fontSize: 11, opacity: .65 }}>🔒 Anonymous mode on</div></div>
        </div>
        <div style={{ padding: 20, height: 400, overflowY: "auto", background: "#FCFDFF" }}>
          {msgs.map((m, i) => (
            <div key={i} className="popIn" style={{ display: "flex", justifyContent: m.role === "me" ? "flex-end" : "flex-start", marginBottom: 12 }}>
              <div style={{ maxWidth: "78%", padding: "12px 15px", borderRadius: 15, fontSize: 14, lineHeight: 1.6,
                background: m.role === "me" ? `linear-gradient(135deg,${C.navy},${C.navyMid})` : C.mist,
                color: m.role === "me" ? "#fff" : C.ink,
                borderBottomRightRadius: m.role === "me" ? 4 : 15, borderBottomLeftRadius: m.role === "me" ? 15 : 4 }}>
                {m.text}
              </div>
            </div>
          ))}
          {busy && <div style={{ padding: "10px 4px" }}><Spinner label="Thinking…" /></div>}
          <div ref={endRef} />
        </div>
        <div style={{ padding: 16, borderTop: "1px solid rgba(11,33,73,.08)", display: "flex", gap: 10, background: "#fff" }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Type your question…" style={{ flex: 1, padding: "13px 15px", borderRadius: 12, border: "1px solid rgba(11,33,73,.15)", fontSize: 14.5, outline: "none" }} />
          <Btn variant="gold" onClick={send} disabled={busy}>Send</Btn>
        </div>
      </Card>
    </>
  );
}

/* ============================ STUDENT: REMEDIAL LOOP ============================ */
function Remedial({ store, setStore, user, setOffline }) {
  const me = store.students.find((s) => s.id === user.id);
  const [topic, setTopic] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [busy, setBusy] = useState(false);
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState([]);
  const [done, setDone] = useState(false);

  const start = async (t) => {
    setTopic(t); setBusy(true); setQuiz(null); setIdx(0); setAns([]); setDone(false);
    const prompt = `Create exactly 5 short revision MCQs for an Indian school student who is weak ONLY in this specific sub-concept: "${t}" (subject context: ${store.quiz?.topic || "science"}).
Respond ONLY with valid JSON, no markdown: {"questions":[{"q":"...","options":["a","b","c","d"],"correctIdx":0,"explanation":"one line of clear English"}]}`;
    const r = await callClaude(prompt);
    if (r.ok && r.data?.questions?.length) { setQuiz(r.data.questions.slice(0, 5)); setOffline(false); }
    else { setQuiz(FALLBACK_QUIZ.questions); setOffline(true); }
    setBusy(false);
  };

  const pick = (j) => {
    if (ans[idx] !== undefined) return;
    const n = [...ans]; n[idx] = j; setAns(n);
  };
  const next = () => {
    if (idx < quiz.length - 1) setIdx(idx + 1);
    else {
      const score = ans.reduce((a, v, i) => a + (v === quiz[i].correctIdx ? 1 : 0), 0);
      setDone(true);
      if (score >= 4) {
        setStore((p) => ({ ...p, students: p.students.map((s) => s.id === user.id ? { ...s, weak: s.weak.filter((w) => w !== topic), mastered: Array.from(new Set([...s.mastered, topic])) } : s) }));
      } else {
        setStore((p) => ({ ...p, flags: [...(p.flags || []), { student: me.name, topic, score }] }));
      }
    }
  };

  const score = done ? ans.reduce((a, v, i) => a + (v === quiz[i].correctIdx ? 1 : 0), 0) : 0;

  return (
    <>
      <PageHead title="Remedial Loop" sub="Weak topic to AI mini-quiz to mastery. The loop repeats until the concept is clear." />
      {!topic && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
          {me.weak.length === 0 && <Card style={{ padding: 40, textAlign: "center" }}><div style={{ fontSize: 34 }}>🎉</div><div style={{ fontWeight: 700, color: C.green, marginTop: 8 }}>No weak topics</div><div style={{ color: "#8494AC", fontSize: 13.5, marginTop: 4 }}>New topics will appear here after you attempt a quiz.</div></Card>}
          {me.weak.map((w, i) => (
            <Card key={w} className="fadeUp lift" style={{ padding: 22, animationDelay: `${i * .06}s` }}>
              <Chip tone="red">Weak topic</Chip>
              <div className="display" style={{ fontSize: 20, fontWeight: 700, color: C.navy, marginTop: 10 }}>{w}</div>
              <div style={{ fontSize: 13, color: "#66788F", marginTop: 6, lineHeight: 1.55 }}>This concept was answered incorrectly in the class quiz. A five-question mini-quiz will help clear it.</div>
              <Btn variant="gold" small onClick={() => start(w)} style={{ marginTop: 14 }}>Start mini-quiz</Btn>
            </Card>
          ))}
          {me.mastered.length > 0 && (
            <Card className="fadeUp" style={{ padding: 22 }}>
              <Chip tone="green">Mastered</Chip>
              <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
                {me.mastered.map((m) => <div key={m} style={{ fontSize: 14, fontWeight: 600, color: C.green }}>🟢 {m}</div>)}
              </div>
            </Card>
          )}
        </div>
      )}

      {topic && (
        <Card className="popIn" style={{ padding: 26, maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <Chip tone="gold">{topic}</Chip>
            <Btn variant="ghost" small onClick={() => setTopic(null)} style={{ marginLeft: "auto" }}>← Back</Btn>
          </div>
          {busy && <div style={{ padding: 30, textAlign: "center" }}><Spinner label="Building your mini-quiz…" /></div>}

          {quiz && !done && (
            <>
              <Bar pct={((idx + (ans[idx] !== undefined ? 1 : 0)) / quiz.length) * 100} color={C.gold} height={6} />
              <div className="display" style={{ fontSize: 20, fontWeight: 600, color: C.navy, marginTop: 18, lineHeight: 1.4 }}>{quiz[idx].q}</div>
              <div style={{ display: "grid", gap: 9, marginTop: 16 }}>
                {quiz[idx].options.map((o, j) => {
                  const a = ans[idx];
                  const right = a !== undefined && j === quiz[idx].correctIdx;
                  const wrong = a === j && j !== quiz[idx].correctIdx;
                  return (
                    <button key={j} className="press" onClick={() => pick(j)}
                      style={{ textAlign: "left", padding: "13px 16px", borderRadius: 12, fontSize: 14.5,
                        border: `1.5px solid ${right ? C.green : wrong ? C.red : "rgba(11,33,73,.14)"}`,
                        background: right ? "rgba(30,158,106,.1)" : wrong ? "rgba(210,72,63,.08)" : "#fff", transition: "all .2s" }}>
                      <b style={{ color: C.navyMid, marginRight: 8 }}>{String.fromCharCode(65 + j)}</b>{o}
                    </button>
                  );
                })}
              </div>
              {ans[idx] !== undefined && (
                <div className="popIn" style={{ marginTop: 14, padding: 13, borderRadius: 12, background: C.mist, fontSize: 13.5 }}>💡 {quiz[idx].explanation}</div>
              )}
              <div style={{ marginTop: 18, textAlign: "right" }}>
                <Btn variant="gold" onClick={next} disabled={ans[idx] === undefined}>{idx < quiz.length - 1 ? "Next →" : "Finish"}</Btn>
              </div>
            </>
          )}

          {done && (
            <div className="popIn" style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: 46 }}>{score >= 4 ? "🟢" : "🟡"}</div>
              <div className="display" style={{ fontSize: 26, fontWeight: 700, color: score >= 4 ? C.green : C.amber, marginTop: 8 }}>{score} / {quiz.length}</div>
              <div style={{ fontSize: 15, color: "#4A5B75", marginTop: 10, maxWidth: 440, margin: "10px auto 0", lineHeight: 1.6 }}>
                {score >= 4
                  ? `"${topic}" is now marked as mastered. Your progress tracker has been updated.`
                  : `There is still a gap. Your teacher has been alerted for targeted re-teaching on "${topic}".`}
              </div>
              <Btn variant="primary" onClick={() => setTopic(null)} style={{ marginTop: 18 }}>Back to topics</Btn>
            </div>
          )}
        </Card>
      )}
    </>
  );
}

/* ============================ STUDENT: PROFILE + THINKING TEST ============================ */
function MyProfile({ store, setStore, user, setOffline }) {
  const me = store.students.find((s) => s.id === user.id);
  const [testOn, setTestOn] = useState(false);
  const [i, setI] = useState(0);
  const [ans, setAns] = useState([]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  const choose = async (j) => {
    const n = [...ans]; n[i] = j; setAns(n);
    if (i < THINKING_TEST.length - 1) { setTimeout(() => setI(i + 1), 180); return; }
    setBusy(true);
    const payload = THINKING_TEST.map((q, k) => `${q.q} -> ${q.options[n[k]]}`).join(" | ");
    const prompt = `You are an educational psychologist analysing a school student's thinking style and communication tendency from a short questionnaire. Answers: ${payload}
Classify and respond ONLY with valid JSON, no markdown: {"thinking":"High|Mid|Low","comm":"High|Mid|Low","persona":"one of: Hidden Gem, Silent Topper, Ratta Master, Steady Middle, Needs Support, All-Rounder, Quiet Analyst, Slow Starter, Consistent Performer, Effort Gap","strategy":"2 short lines of teaching strategy in clear, professional English"}`;
    const r = await callClaude(prompt);
    const res = (r.ok && r.data?.persona) ? r.data : { thinking: me.thinking, comm: me.comm, persona: me.persona, strategy: PERSONA_STRATEGY[me.persona] };
    setOffline(!r.ok);
    setResult(res);
    setStore((p) => ({ ...p, students: p.students.map((s) => s.id === user.id ? { ...s, thinking: res.thinking, comm: res.comm, persona: res.persona } : s) }));
    setBusy(false);
  };

  const reset = () => { setTestOn(false); setI(0); setAns([]); setResult(null); };

  return (
    <>
      <PageHead title="My Profile" sub="Your growth across all three axes: marks, thinking and communication." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
        <Card className="fadeUp" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 54, height: 54, borderRadius: 999, background: `linear-gradient(135deg,${C.navy},${C.navyMid})`, color: "#fff", display: "grid", placeItems: "center", fontSize: 22, fontWeight: 700 }}>{me.name[0]}</div>
            <div>
              <div className="display" style={{ fontSize: 21, fontWeight: 700, color: C.navy }}>{me.name}</div>
              <div style={{ fontSize: 12.5, color: "#8494AC" }}>Attendance {me.att}% · Parent: {me.parent}</div>
            </div>
          </div>
          <div style={{ marginTop: 20, display: "grid", gap: 14 }}>
            {[["Marks", me.marks + "%", me.marks], ["Thinking", me.thinking, me.thinking === "High" ? 88 : me.thinking === "Mid" ? 58 : 30], ["Communication", me.comm, me.comm === "High" ? 88 : me.comm === "Mid" ? 58 : 30]].map(([l, v, p]) => (
              <div key={l}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}><b>{l}</b><span style={{ color: "#66788F", fontWeight: 600 }}>{v}</span></div>
                <Bar pct={p} color={p >= 75 ? C.green : p >= 45 ? C.gold : C.red} />
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, padding: 15, borderRadius: 13, background: `linear-gradient(120deg, rgba(11,33,73,.05), rgba(233,163,27,.09))` }}>
            <Chip tone="gold">{me.persona}</Chip>
            <div style={{ marginTop: 9, fontSize: 13.5, lineHeight: 1.55 }}>{PERSONA_STRATEGY[me.persona]}</div>
          </div>
        </Card>

        <Card className="fadeUp" style={{ padding: 24, animationDelay: ".07s" }}>
          <h3 className="display" style={{ margin: 0, fontSize: 19, color: C.navy }}>Progress Tracker</h3>
          <div style={{ marginTop: 14, display: "grid", gap: 9 }}>
            {me.mastered.map((m) => <div key={m} style={{ display: "flex", alignItems: "center", gap: 9, padding: 11, borderRadius: 11, background: "rgba(30,158,106,.09)", fontSize: 13.5, fontWeight: 600, color: C.green }}>🟢 {m} · mastered</div>)}
            {me.weak.map((w) => <div key={w} style={{ display: "flex", alignItems: "center", gap: 9, padding: 11, borderRadius: 11, background: "rgba(210,72,63,.08)", fontSize: 13.5, fontWeight: 600, color: C.red }}>🔴 {w} · needs work</div>)}
            {!me.mastered.length && !me.weak.length && <div style={{ color: "#8494AC", fontSize: 13.5 }}>Topics will be tracked here after you attempt a quiz.</div>}
          </div>
        </Card>

        <Card className="fadeUp" style={{ padding: 24, animationDelay: ".14s" }}>
          <h3 className="display" style={{ margin: 0, fontSize: 19, color: C.navy }}>Thinking & Communication Test</h3>
          <p style={{ fontSize: 13.5, color: "#66788F", marginTop: 8, lineHeight: 1.55 }}>{THINKING_TEST.length} questions. AI analyses your answer patterns to determine your thinking style and communication level.</p>

          {!testOn && !result && <Btn variant="gold" onClick={() => setTestOn(true)} style={{ width: "100%", marginTop: 8 }}>Take the assessment</Btn>}

          {testOn && !result && !busy && (
            <div className="popIn" style={{ marginTop: 14 }}>
              <Bar pct={(i / THINKING_TEST.length) * 100} color={C.gold} height={5} />
              <div style={{ fontSize: 11.5, color: "#8494AC", marginTop: 8, fontWeight: 600 }}>Q{i + 1} / {THINKING_TEST.length}</div>
              <div style={{ fontSize: 15.5, fontWeight: 600, color: C.navy, marginTop: 6, lineHeight: 1.45 }}>{THINKING_TEST[i].q}</div>
              <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
                {THINKING_TEST[i].options.map((o, j) => (
                  <button key={j} className="press lift" onClick={() => choose(j)}
                    style={{ textAlign: "left", padding: "11px 14px", borderRadius: 11, border: "1.5px solid rgba(11,33,73,.14)", background: "#fff", fontSize: 13.5 }}>{o}</button>
                ))}
              </div>
            </div>
          )}

          {busy && <div style={{ marginTop: 20 }}><Spinner label="Analysing your response pattern…" /></div>}

          {result && (
            <div className="popIn" style={{ marginTop: 16, padding: 16, borderRadius: 13, border: `1px solid rgba(233,163,27,.4)`, background: "rgba(233,163,27,.08)" }}>
              <div style={{ fontSize: 11, letterSpacing: 1.2, fontWeight: 700, color: C.amber }}>AI PROFILE RESULT</div>
              <div className="display" style={{ fontSize: 22, fontWeight: 700, color: C.navy, marginTop: 6 }}>{result.persona}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <Chip tone={result.thinking === "High" ? "green" : result.thinking === "Mid" ? "gold" : "red"}>Thinking: {result.thinking}</Chip>
                <Chip tone={result.comm === "High" ? "green" : result.comm === "Mid" ? "gold" : "red"}>Comm: {result.comm}</Chip>
              </div>
              <div style={{ marginTop: 12, fontSize: 13.5, lineHeight: 1.6 }}>{result.strategy}</div>
              <div style={{ marginTop: 10, fontSize: 12, color: "#8494AC" }}>This profile has been updated in your teacher's Class Sheet.</div>
              <Btn variant="ghost" small onClick={reset} style={{ marginTop: 12 }}>Retake assessment</Btn>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}

/* ============================ ROOT ============================ */
export default function App() {
  const [user, setUser] = useState(null);
  const [offline, setOffline] = useState(false);
  const [tab, setTab] = useState("studio");
  const [store, setStore] = useState({ students: SEED_STUDENTS, quiz: null, session: null, joined: false, flags: [] });

  if (!user) return <Login onLogin={(u) => { setUser(u); setTab(u.role === "teacher" ? "studio" : "class"); }} offline={offline} />;

  const teacherTabs = [
    { id: "studio", label: "Quiz Studio" },
    { id: "dash", label: "Live Dashboard" },
    { id: "sheet", label: "Class Sheet" },
  ];
  const studentTabs = [
    { id: "class", label: "Live Class" },
    { id: "doubt", label: "Doubt Bot" },
    { id: "remedial", label: "Remedial Loop" },
    { id: "profile", label: "My Profile" },
  ];

  return (
    <Shell user={user} onLogout={() => setUser(null)} tabs={user.role === "teacher" ? teacherTabs : studentTabs} tab={tab} setTab={setTab} offline={offline}>
      {user.role === "teacher" ? (
        <>
          {tab === "studio" && <QuizStudio store={store} setStore={setStore} setOffline={setOffline} goDash={() => setTab("dash")} />}
          {tab === "dash" && <LiveDashboard store={store} />}
          {tab === "sheet" && <ClassSheet store={store} setStore={setStore} setOffline={setOffline} />}
        </>
      ) : (
        <>
          {tab === "class" && <StudentQuiz store={store} setStore={setStore} user={user} />}
          {tab === "doubt" && <DoubtBot store={store} setStore={setStore} setOffline={setOffline} />}
          {tab === "remedial" && <Remedial store={store} setStore={setStore} user={user} setOffline={setOffline} />}
          {tab === "profile" && <MyProfile store={store} setStore={setStore} user={user} setOffline={setOffline} />}
        </>
      )}
    </Shell>
  );
}
