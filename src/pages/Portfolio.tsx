import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Home, User, Code2, FolderOpen, Clock, Trophy, Mail,
  Github, Linkedin, Instagram, ExternalLink, FileText,
} from "lucide-react";

// ── Constants ─────────────────────────────────────────────────────────────────

const SECTIONS = [
  { id: "hero",         icon: Home,       label: "~/home" },
  { id: "about",        icon: User,       label: "~/about" },
  { id: "skills",       icon: Code2,      label: "~/skills" },
  { id: "projects",     icon: FolderOpen, label: "~/projects" },
  { id: "history",      icon: Clock,      label: "~/history" },
  { id: "achievements", icon: Trophy,     label: "~/achievements" },
  { id: "contact",      icon: Mail,       label: "~/contact" },
];

// ── Animation variants ─────────────────────────────────────────────────────────

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.07 } },
};

const tagVariant = {
  hidden:  { opacity: 0, scale: 0.8, y: 8 },
  visible: { opacity: 1, scale: 1,   y: 0, transition: { duration: 0.3, ease: "backOut" } },
};

const slideLeft = {
  hidden:  { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const slideRight = {
  hidden:  { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// ── Boot screen ────────────────────────────────────────────────────────────────

const BOOT_LINES = [
  { text: "[  0.001] Initializing Mubeen OS v1.0.0...",     color: "#3fb950" },
  { text: "[  0.241] Loading kernel modules............. OK", color: "#3fb950" },
  { text: "[  0.483] Mounting portfolio filesystem......... OK", color: "#3fb950" },
  { text: "[  0.712] Configuring network interfaces........ OK", color: "#3fb950" },
  { text: "[  0.934] Starting portfolio.service............ OK", color: "#38bdf8" },
  { text: "[  1.187] All services started. Welcome.", color: "#e3b341" },
];

function BootScreen({ onDone }: { onDone: () => void }) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    let i = 0;
    const step = () => {
      setVisibleLines(prev => [...prev, i]);
      setProgress(Math.round(((i + 1) / BOOT_LINES.length) * 100));
      i++;
      if (i < BOOT_LINES.length) {
        setTimeout(step, 180 + Math.random() * 120);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => onDoneRef.current(), 650);
        }, 380);
      }
    };
    const t = setTimeout(step, 120);
    return () => clearTimeout(t);
  }, []);

  const bar = "█".repeat(Math.floor(progress / 5)) + "░".repeat(20 - Math.floor(progress / 5));

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="boot"
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.5, ease: "easeIn" }}
          style={{
            position: "fixed", inset: 0, zIndex: 99999,
            background: "#0d1117",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "24px",
          }}
        >
          <div style={{ width: "100%", maxWidth: 540 }}>
            {/* Terminal chrome */}
            <div style={{
              border: "1px solid #30363d", borderRadius: 10, overflow: "hidden",
              boxShadow: "0 0 60px rgba(56,189,248,0.12)",
            }}>
              {/* Title bar */}
              <div style={{
                background: "#161b22", padding: "8px 14px",
                borderBottom: "1px solid #30363d",
                display: "flex", alignItems: "center", gap: 8,
              }}>
                <div style={{ display: "flex", gap: 6 }}>
                  {["#ff5f56","#ffbd2e","#27c93f"].map(c => (
                    <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                  ))}
                </div>
                <span style={{ color: "#8b949e", fontSize: 11, marginLeft: 6 }}>
                  mubeen@arch — ~/boot
                </span>
              </div>
              {/* Body */}
              <div style={{
                background: "#0d1117", padding: "20px 20px 24px",
                minHeight: 200, fontFamily: "JetBrains Mono, monospace",
              }}>
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ marginBottom: 16, color: "#38bdf8", fontSize: 13 }}
                >
                  <span style={{ color: "#3fb950" }}>mubeen</span>
                  <span style={{ color: "#8b949e" }}>@</span>
                  <span style={{ color: "#38bdf8" }}>arch</span>
                  <span style={{ color: "#e6edf3" }}> ~$ </span>
                  <span style={{ color: "#e6edf3" }}>systemctl start portfolio</span>
                  <span className="cursor-blink" style={{ color: "#38bdf8" }}>█</span>
                </motion.div>

                {/* Boot lines */}
                <div style={{ fontSize: 12, lineHeight: 1.9 }}>
                  {BOOT_LINES.map((line, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -8 }}
                      animate={visibleLines.includes(idx) ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.2 }}
                      style={{ color: line.color, whiteSpace: "pre" }}
                    >
                      {line.text}
                    </motion.div>
                  ))}
                </div>

                {/* Progress bar */}
                {progress > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ marginTop: 16 }}
                  >
                    <div style={{ color: "#8b949e", fontSize: 11, marginBottom: 4 }}>
                      Loading... {progress}%
                    </div>
                    <div style={{ color: "#38bdf8", fontSize: 12, letterSpacing: -0.5 }}>
                      [{bar}]
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Scroll-reveal wrapper ──────────────────────────────────────────────────────

function Reveal({ children, delay = 0, variants = fadeUp }: {
  children: React.ReactNode;
  delay?: number;
  variants?: typeof fadeUp;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      style={{ transitionDelay: `${delay}s` } as any}
    >
      {children}
    </motion.div>
  );
}

// ── Tmux bar ───────────────────────────────────────────────────────────────────

function TmuxBar() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  const fullDate = `${time.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })} ${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;
  const timeOnly = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;
  return (
    <div id="tmux-bar">
      <span style={{ color: "#3fb950", fontSize: 11 }}>1&nbsp;&nbsp;~/portfolio</span>
      <span style={{ color: "#e6edf3", fontSize: 11 }} className="tmux-date-full">{fullDate}</span>
      <span style={{ color: "#e6edf3", fontSize: 11 }} className="tmux-date-short">{timeOnly}</span>
      <span style={{ color: "#8b949e", fontSize: 11 }} className="tmux-mem-full">CPU: 09%&nbsp;&nbsp;MEM: 2.1G</span>
      <span style={{ color: "#8b949e", fontSize: 11 }} className="tmux-mem-short">CPU: 09%</span>
    </div>
  );
}

// ── Left sidebar ───────────────────────────────────────────────────────────────

function LeftSidebar({ active }: { active: string }) {
  return (
    <div id="left-sidebar">
      {SECTIONS.map(({ id, icon: Icon, label }, i) => (
        <motion.a
          key={id}
          href={`#${id}`}
          className={`sidebar-icon${active === id ? " active" : ""}`}
          title={label}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 + i * 0.07, duration: 0.35 }}
          whileHover={{ scale: 1.2 }}
        >
          <Icon size={18} />
        </motion.a>
      ))}
    </div>
  );
}

// ── Mobile navbar ──────────────────────────────────────────────────────────────

function MobileNavbar({ active }: { active: string }) {
  return (
    <div id="mobile-navbar">
      <div className="mobile-nav-icons">
        {SECTIONS.map(({ id, icon: Icon, label }) => (
          <a key={id} href={`#${id}`} className={`mobile-nav-item${active === id ? " active" : ""}`}>
            <Icon size={16} />
            <span className="nav-label">{label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

// ── Terminal window ────────────────────────────────────────────────────────────

type TerminalState = "normal" | "collapsed" | "minimized" | "expanded";

function TerminalWindow({ id, title, summary, children }: {
  id: string;
  title: React.ReactNode;
  summary: string;
  children: React.ReactNode;
}) {
  const [state, setState] = useState<TerminalState>("normal");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const cls =
    state === "collapsed" ? "terminal-window terminal-collapsed"
    : state === "minimized" ? "terminal-window terminal-minimized"
    : state === "expanded"  ? "terminal-window terminal-expanded"
    : "terminal-window";

  return (
    <motion.section
      id={id}
      ref={ref}
      className={cls}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={state === "expanded" ? { overflowY: "auto" } : {}}
    >
      <div
        className="terminal-title-bar"
        onClick={() => { if (state === "collapsed") setState("normal"); }}
      >
        <div className="traffic-lights">
          <div className="traffic-light tl-red"    onClick={(e) => { e.stopPropagation(); setState(s => s === "collapsed" ? "normal" : "collapsed"); }} />
          <div className="traffic-light tl-yellow" onClick={(e) => { e.stopPropagation(); setState(s => s === "minimized" ? "normal" : "minimized"); }} />
          <div className="traffic-light tl-green"  onClick={(e) => { e.stopPropagation(); setState(s => s === "expanded"  ? "normal" : "expanded");  }} />
        </div>
        <span style={{ fontSize: 13, color: "#e6edf3" }}>{title}</span>
        <span style={{ width: 54 }} />
      </div>
      <AnimatePresence>
        {state !== "collapsed" && (
          <motion.div
            className="terminal-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <div className="terminal-summary">{summary}</div>
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

// ── Typewriter hook ────────────────────────────────────────────────────────────

function useTypewriter(lines: string[], started: boolean) {
  const [displayed, setDisplayed] = useState<string[]>(lines.map(() => ""));
  useEffect(() => {
    if (!started) return;
    let lineIdx = 0;
    let charIdx = 0;
    const full = lines;
    const interval = setInterval(() => {
      if (lineIdx >= full.length) { clearInterval(interval); return; }
      const currentLine = full[lineIdx];
      if (!currentLine) { clearInterval(interval); return; }
      const captured = lineIdx;
      const capturedChar = charIdx;
      setDisplayed(prev => {
        const next = [...prev];
        next[captured] = currentLine.slice(0, capturedChar + 1);
        return next;
      });
      charIdx++;
      if (charIdx >= currentLine.length) { lineIdx++; charIdx = 0; }
    }, 28);
    return () => clearInterval(interval);
  }, [started]);
  return displayed;
}

// ── Floating particles ─────────────────────────────────────────────────────────

function HeroParticles() {
  const particles = [
    { x: "15%", y: "20%", size: 3, delay: 0,   dur: 4.5, color: "#38bdf8" },
    { x: "80%", y: "15%", size: 2, delay: 1.2, dur: 5,   color: "#3fb950" },
    { x: "70%", y: "70%", size: 4, delay: 0.6, dur: 3.8, color: "#38bdf8" },
    { x: "20%", y: "75%", size: 2, delay: 2,   dur: 5.5, color: "#bc8cff" },
    { x: "50%", y: "35%", size: 3, delay: 0.3, dur: 4.2, color: "#e3b341" },
    { x: "88%", y: "50%", size: 2, delay: 1.8, dur: 4,   color: "#3fb950" },
    { x: "35%", y: "60%", size: 2, delay: 1,   dur: 6,   color: "#38bdf8" },
    { x: "60%", y: "85%", size: 3, delay: 2.5, dur: 4.7, color: "#ff7b72" },
  ];

  return (
    <>
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="hero-particle"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{
            y: [0, -16, 0],
            opacity: [0.5, 1, 0.5],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}

// ── Hero section ───────────────────────────────────────────────────────────────

function HeroSection() {
  const [started, setStarted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setStarted(true), 400); return () => clearTimeout(t); }, []);

  const lines = [
    `def Tech_And_Digital_Professional(self):`,
    `    return "Detail-oriented. Adaptable. Reliable."`,
  ];
  const displayed = useTypewriter(lines, started);
  const done = displayed[1].length === lines[1].length;

  const renderLine1 = (text: string) => {
    const parts = [
      { t: "def ", c: "#ff7b72" },
      { t: "Tech_And_Digital_Professional", c: "#e3b341" },
      { t: "(", c: "#e6edf3" },
      { t: "self", c: "#38bdf8" },
      { t: "):", c: "#e6edf3" },
    ];
    let remaining = text;
    const out: React.ReactNode[] = [];
    let i = 0;
    for (const part of parts) {
      if (!remaining.length) break;
      const len = Math.min(part.t.length, remaining.length);
      out.push(<span key={i++} style={{ color: part.c }}>{remaining.slice(0, len)}</span>);
      remaining = remaining.slice(len);
    }
    return out;
  };

  const renderLine2 = (text: string) => {
    const prefix = `    return `;
    if (text.length <= prefix.length) {
      return <><span style={{ color: "#ff7b72" }}>{text.slice(0, 10)}</span><span style={{ color: "#e6edf3" }}>{text.slice(10)}</span></>;
    }
    return (
      <>
        <span style={{ color: "#e6edf3" }}>{"    "}</span>
        <span style={{ color: "#ff7b72" }}>{"return"}</span>
        <span style={{ color: "#e6edf3" }}>{" "}</span>
        <span style={{ color: "#3fb950" }}>{text.slice(prefix.length)}</span>
      </>
    );
  };

  return (
    <motion.section
      id="hero"
      style={{ marginBottom: 24 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: 12, overflow: "hidden" }}>

        {/* Banner */}
        <div className="hero-banner" style={{
          height: 200,
          background: "linear-gradient(135deg, #1a2a35 0%, #0d1f2d 100%)",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            opacity: 0.1,
          }} />
          <HeroParticles />
          {/* Arch Linux triangle */}
          <motion.svg
            viewBox="0 0 100 100"
            style={{ width: 80, height: 80, position: "relative", zIndex: 1 }}
            fill="#0d2030"
            animate={{ rotate: [0, 2, -2, 0], scale: [1, 1.03, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M50 5 L95 90 L5 90 Z" />
          </motion.svg>
          {/* Subtle cyan glow */}
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse at 50% 100%, rgba(56,189,248,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
        </div>

        {/* Avatar row */}
        <div style={{ padding: "0 20px" }}>
          <div className="hero-avatar-row" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: -40, paddingBottom: 12 }}>
            <motion.div
              style={{ position: "relative", display: "inline-block" }}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 260, damping: 20 }}
            >
              <div style={{
                width: 80, height: 80, borderRadius: "50%",
                border: "3px solid #0d1117",
                background: "linear-gradient(135deg, #38bdf8, #3fb950)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 26, fontWeight: 700, color: "#0d1117",
              }}>MC</div>
              <div className="pulse-dot" style={{
                position: "absolute", bottom: 4, right: 4,
                width: 12, height: 12, borderRadius: "50%",
                background: "#3fb950", border: "2px solid #161b22",
              }} />
            </motion.div>

            <motion.div
              style={{ display: "flex", gap: 12, alignItems: "center", paddingBottom: 8 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              {[
                { Icon: Github, href: "https://github.com/mubeen-cell" },
                { Icon: Linkedin, href: "https://www.linkedin.com/in/mubeen-charoliya-6923a1361" },
                { Icon: Instagram, href: "#" },
                { Icon: Mail, href: "mailto:mubeen2@gmail.com" },
              ].map(({ Icon, href }, i) => (
                <motion.a
                  key={i} href={href} target="_blank" rel="noreferrer"
                  className="social-icon"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <span style={{ background: "#21262d", color: "#38bdf8", fontSize: 11, borderRadius: 20, padding: "2px 8px" }}>v1.0.0</span>
            <span style={{ color: "#8b949e", fontSize: 12 }}>updated recently</span>
          </div>

          {/* Name */}
          <h1
            className="hero-name shimmer-name"
            style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.1, marginBottom: 16, color: "#e6edf3" }}
          >
            Mubeen Charoliya
          </h1>

          {/* Code block */}
          <div className="hero-code-block" style={{ background: "#0d1117", borderRadius: 8, padding: "12px 16px", marginBottom: 16, fontSize: 13, lineHeight: 1.8, border: "1px solid #1e2830", overflowX: "auto" }}>
            <div style={{ whiteSpace: "pre-wrap" }}>{renderLine1(displayed[0])}</div>
            <div style={{ whiteSpace: "pre-wrap" }}>
              {renderLine2(displayed[1])}
              {!done && <span style={{ color: "#38bdf8" }} className="cursor-blink">|</span>}
              {done && <span className="cursor-blink" style={{ color: "#e6edf3" }}>|</span>}
            </div>
          </div>

          {/* Status */}
          <div style={{ display: "flex", gap: 20, marginBottom: 20, flexWrap: "wrap" }}>
            <span style={{ color: "#8b949e", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
              <motion.span style={{ color: "#58a6ff", fontSize: 10, display: "inline-block" }}
                animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 2, repeat: Infinity }}>●</motion.span>
              Available for work
            </span>
            <span style={{ color: "#8b949e", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: "#8b949e", fontSize: 10 }}>●</span>
              Mira Road (E), Mumbai
            </span>
          </div>

          {/* Buttons */}
          <motion.div
            className="hero-buttons"
            style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }}
          >
            <motion.a
              href="#contact"
              style={{ background: "#1f6feb", color: "white", fontSize: 13, borderRadius: 6, padding: "10px 20px", textDecoration: "none", display: "inline-block", border: "1px solid #388bfd" }}
              whileHover={{ background: "#388bfd", scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              ✉ ./contact_me.sh
            </motion.a>
            <motion.a
              href="/resume.pdf"
              download
              type="application/pdf"
              style={{ background: "transparent", color: "#e6edf3", fontSize: 13, borderRadius: 6, padding: "10px 20px", textDecoration: "none", display: "inline-block", border: "1px solid #30363d" }}
              whileHover={{ background: "#21262d", scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              📄 cat resume.pdf
            </motion.a>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

// ── About section ──────────────────────────────────────────────────────────────

function Cmd({ user, rest, cmd }: { user: string; rest: string; cmd: string }) {
  return (
    <div style={{ marginBottom: 4, fontSize: 13 }}>
      <span style={{ color: "#38bdf8" }}>{user}</span>
      <span style={{ color: "#e6edf3" }}>{rest} {cmd}</span>
    </div>
  );
}

function AboutSection() {
  const hl = (text: string) => <strong style={{ color: "#ffffff", fontWeight: 700 }}>{text}</strong>;

  return (
    <TerminalWindow
      id="about"
      title={<><span style={{ color: "#38bdf8" }}>user@arch</span><span style={{ color: "#e6edf3" }}> : ~/about</span></>}
      summary="About Mubeen — IT professional, BSc CS student"
    >
      <div style={{ marginBottom: 16 }}>
        <Reveal delay={0.05}>
          <Cmd user="mubeen@mac" rest=" ~$" cmd="cat about.txt" />
          <p style={{ color: "#e6edf3", fontSize: 13, lineHeight: 1.7, marginBottom: 16, paddingLeft: 8 }}>
            {hl("Detail-oriented and adaptable")} professional with experience across web development fundamentals, digital tools, and remote technical support.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Cmd user="mubeen@mac" rest=" ~$" cmd="echo $FOCUS" />
          <p style={{ color: "#e6edf3", fontSize: 13, lineHeight: 1.7, marginBottom: 16, paddingLeft: 8 }}>
            Understanding requirements, structuring information, and delivering {hl("clear, user-focused solutions")}. A balanced mix of technical awareness, communication skills, and reliability.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <Cmd user="mubeen@mac" rest=" ~$" cmd="echo $STATUS" />
          <p style={{ color: "#e6edf3", fontSize: 13, lineHeight: 1.7, paddingLeft: 8 }}>
            Currently in first year of {hl("BSc Computer Science")} at Thakur Specialized Degree College, Mumbai — while simultaneously working as an IT Support Specialist for {hl("CubeZix Technologies, Dubai")}.
          </p>
        </Reveal>
      </div>

      <div style={{ height: 1, background: "#30363d", margin: "16px 0" }} />

      <Reveal delay={0.2}>
        <Cmd user="mubeen@mac" rest=" ~$" cmd="whoami --verbose" />
        <motion.div style={{ paddingLeft: 8, marginTop: 8 }} variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {[
            { key: "Location", val: "Kashimira, Mira Road (E), Mumbai 📍" },
            { key: "Degree",   val: "BSc Computer Science" },
            { key: "College",  val: "Thakur Specialized Degree College" },
            { key: "Email",    val: "mubeen2@gmail.com", link: "mailto:mubeen2@gmail.com" },
            { key: "Phone",    val: "+91 9372192456" },
            { key: "GitHub",   val: "mubeen-cell", link: "https://github.com/mubeen-cell" },
            { key: "Status",   val: "Open to opportunities", dot: true },
          ].map(({ key, val, link, dot }) => (
            <motion.div
              key={key}
              className="whoami-row"
              variants={tagVariant}
              style={{ display: "flex", gap: 16, marginBottom: 8, alignItems: "baseline", flexWrap: "wrap" }}
            >
              <span className="whoami-key" style={{ color: "#38bdf8", fontSize: 13, minWidth: 150, flexShrink: 0 }}>{key}</span>
              <span style={{ color: "#e6edf3", fontSize: 13 }}>
                {dot && <span style={{ color: "#3fb950", marginRight: 4 }}>●</span>}
                {link
                  ? <a href={link} target="_blank" rel="noreferrer" style={{ color: "#38bdf8", textDecoration: "none" }}
                      onMouseEnter={e => (e.currentTarget.style.textDecoration = "underline")}
                      onMouseLeave={e => (e.currentTarget.style.textDecoration = "none")}
                    >{val}</a>
                  : val}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </Reveal>
    </TerminalWindow>
  );
}

// ── Skills section ─────────────────────────────────────────────────────────────

function SkillsSection() {
  const cats = [
    { title: "TECHNICAL SKILLS", color: "#e3b341", tags: ["Windows Administration", "Remote Support", "Web Development", "HTML & CSS", "Data Analytics"] },
    { title: "SOFT SKILLS",      color: "#ff7b72", tags: ["Problem Solving", "Analytical Thinking", "Crisis Management", "Creative Thinking", "Adaptability to Change"] },
    { title: "WEB & DATA",       color: "#3fb950", tags: ["HTML", "CSS", "Web Dev", "Data Analytics", "Deloitte Forage Simulation"] },
    { title: "LANGUAGES",        color: "#bc8cff", tags: ["English (Fluent)", "Hindi", "Gujarati"] },
  ];

  return (
    <TerminalWindow
      id="skills"
      title={<><span style={{ color: "#38bdf8" }}>user@arch</span><span style={{ color: "#e6edf3" }}> : ~/skills</span></>}
      summary="Technical, soft, web, language skills"
    >
      <div style={{ marginBottom: 16, fontSize: 13 }}>
        <span style={{ color: "#38bdf8" }}>~</span>
        <span style={{ color: "#8b949e" }}> NEOFETCH --SKILLS</span>
      </div>

      <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {cats.map(({ title, color, tags }, ci) => (
          <Reveal key={title} delay={ci * 0.07}>
            <motion.div
              style={{ background: "#0d1117", border: "1px solid #30363d", borderRadius: 8, padding: 16, height: "100%" }}
              whileHover={{ borderColor: color, boxShadow: `0 0 16px ${color}18`, y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <div style={{ color, fontSize: 12, fontWeight: 700, marginBottom: 12, letterSpacing: "0.05em" }}>{title}</div>
              <motion.div
                style={{ display: "flex", flexWrap: "wrap", gap: 6 }}
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {tags.map(t => (
                  <motion.span key={t} className="skill-tag" variants={tagVariant}>{t}</motion.span>
                ))}
              </motion.div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </TerminalWindow>
  );
}

// ── Projects section ───────────────────────────────────────────────────────────

function ProjectsSection() {
  const projects = [
    {
      title: "AI Tools Mega Hub",
      path: "~/projects/ai-tools-hub",
      description: "A comprehensive hub aggregating the best premium AI tools in one place — helping users discover and access cutting-edge AI resources across every category.",
      url: "https://free-ai-tools-megahub.netlify.app",
      tags: ["HTML", "CSS", "AI Curation", "Tools"],
      accent: "#38bdf8",
    },
    {
      title: "TSPDC Digital Library",
      path: "~/projects/tspdc-library",
      description: "Online library for Thakur Specialized Degree College — notes, question papers, and study materials all in one accessible platform for students.",
      url: "https://tspdc-library.netlify.app",
      tags: ["Web Dev", "Education", "HTML/CSS", "Students"],
      accent: "#3fb950",
    },
    {
      title: "UpScale Media",
      path: "~/projects/upscale-media",
      description: "Full digital marketing agency website for India — covering SEO, Google Ads, and lead generation with a professional, client-focused business presence.",
      url: "https://upscale-media.netlify.app",
      tags: ["Web Dev", "Marketing", "SEO", "Business"],
      accent: "#bc8cff",
    },
  ];

  return (
    <TerminalWindow
      id="projects"
      title={<><span style={{ color: "#38bdf8" }}>user@arch</span><span style={{ color: "#e6edf3" }}> : ~/projects</span></>}
      summary="3 projects — AI Tools Hub, TSPDC Library, UpScale Media"
    >
      <div className="terminal-scroll projects-scroll" style={{ maxHeight: 600, overflowY: "auto", paddingRight: 4 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <motion.div
                className="project-card"
                style={{ background: "#0d1117", border: "1px solid #30363d", borderRadius: 8, overflow: "hidden" }}
                whileHover={{ borderColor: p.accent, boxShadow: `0 0 24px ${p.accent}18`, y: -3 }}
                transition={{ duration: 0.2 }}
              >
                {/* Mini title bar */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 12px", borderBottom: "1px solid #30363d", background: "#0a0e14" }}>
                  <span style={{ fontSize: 12 }}>
                    <span style={{ color: "#38bdf8" }}>user@arch</span>
                    <span style={{ color: "#e6edf3" }}> : {p.path}</span>
                  </span>
                  <div style={{ display: "flex", gap: 5 }}>
                    {["#ff5f56","#ffbd2e","#27c93f"].map(c => (
                      <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                    ))}
                  </div>
                </div>

                {/* Placeholder banner */}
                <div style={{
                  height: 120,
                  background: `linear-gradient(135deg, #0d1117 0%, ${p.accent}12 100%)`,
                  borderBottom: "1px solid #30363d",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  position: "relative", overflow: "hidden",
                }}>
                  <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "18px 18px", opacity: 0.04 }} />
                  <motion.span
                    style={{ color: p.accent, fontSize: 15, fontWeight: 600, position: "relative", zIndex: 1 }}
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >{p.title}</motion.span>
                </div>

                {/* Content */}
                <div style={{ padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 600, color: "#e6edf3" }}>{p.title}</span>
                    <motion.a href={p.url} target="_blank" rel="noreferrer" style={{ color: "#8b949e" }}
                      whileHover={{ color: "#38bdf8", scale: 1.2 }}>
                      <ExternalLink size={16} />
                    </motion.a>
                  </div>
                  <p style={{ color: "#8b949e", fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>{p.description}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {p.tags.map(t => <span key={t} className="skill-tag">{t}</span>)}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </TerminalWindow>
  );
}

// ── History section ────────────────────────────────────────────────────────────

function TimelineEntry({ badge, badgeBg, badgeColor, title, institution, description, delay = 0 }: {
  badge: string; badgeBg: string; badgeColor: string;
  title: string; institution: string; description: string; delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      style={{ display: "flex", gap: 12, marginBottom: 20 }}
      initial={{ opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.45, ease: "easeOut" }}
    >
      <div style={{ flexShrink: 0 }}>
        <motion.div
          style={{ width: 8, height: 8, borderRadius: "50%", background: badgeColor, marginTop: 6 }}
          animate={{ boxShadow: [`0 0 0px ${badgeColor}`, `0 0 8px ${badgeColor}`, `0 0 0px ${badgeColor}`] }}
          transition={{ duration: 2.5, repeat: Infinity, delay }}
        />
      </div>
      <div>
        <span style={{ display: "inline-block", background: badgeBg, color: badgeColor, fontSize: 11, borderRadius: 4, padding: "2px 8px", marginBottom: 6 }}>{badge}</span>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#e6edf3", marginBottom: 4 }}>{title}</div>
        <div style={{ fontSize: 12, color: "#8b949e", marginBottom: 4 }}>@{institution}</div>
        <div style={{ fontSize: 13, color: "#8b949e", lineHeight: 1.6 }}>{description}</div>
      </div>
    </motion.div>
  );
}

function HistorySection() {
  return (
    <TerminalWindow
      id="history"
      title={<><span style={{ color: "#38bdf8" }}>user@arch</span><span style={{ color: "#e6edf3" }}> : ~/history</span></>}
      summary="Education & work history"
    >
      <div className="history-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          <div style={{ color: "#8b949e", fontSize: 12, marginBottom: 16 }}>~ HISTORY | GREP "EDUCATION"</div>
          <div style={{ borderLeft: "1px solid #30363d", paddingLeft: 12 }}>
            <TimelineEntry badge="2025 - Present" badgeBg="#1e1b2e" badgeColor="#a78bfa" title="BSc Computer Science" institution="Thakur Specialized Degree College" description="Currently pursuing first year." delay={0.1} />
            <TimelineEntry badge="2025 - Completed" badgeBg="#1a1f2e" badgeColor="#38bdf8" title="HSC (Science)" institution="Royal College of Arts, Science & Commerce" description="Completed Higher Secondary Certificate in Science stream." delay={0.2} />
            <TimelineEntry badge="2023 - Completed" badgeBg="#1a1f2e" badgeColor="#38bdf8" title="SSC" institution="St. Jerome Convent High School" description="Completed Secondary School Certificate." delay={0.3} />
          </div>
        </div>
        <div>
          <div style={{ color: "#8b949e", fontSize: 12, marginBottom: 16 }}>~ HISTORY | GREP "WORK"</div>
          <div style={{ borderLeft: "1px solid #30363d", paddingLeft: 12 }}>
            <TimelineEntry badge="March 2025 - Present" badgeBg="#0d2020" badgeColor="#3fb950" title="IT Support Specialist" institution="CubeZix Technologies, Dubai (Remote)" description="Provided remote technical support, resolved system and connectivity issues, created documentation, and collaborated with internal teams to escalate technical concerns." delay={0.1} />
          </div>
        </div>
      </div>
    </TerminalWindow>
  );
}

// ── Achievements section ───────────────────────────────────────────────────────

function AchievementsSection() {
  return (
    <TerminalWindow
      id="achievements"
      title={<><span style={{ color: "#38bdf8" }}>user@arch</span><span style={{ color: "#e6edf3" }}> : ~/achievements</span></>}
      summary="Certifications and achievements"
    >
      <div className="achievements-row" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Reveal>
          <motion.div
            style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: 8, padding: 16, display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 260 }}
            whileHover={{ borderColor: "#f0a500", boxShadow: "0 0 20px rgba(240,165,0,0.12)", y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
              <FileText size={20} style={{ color: "#f0a500", flexShrink: 0 }} />
            </motion.div>
            <div style={{ flex: 1 }}>
              <div style={{ color: "#e6edf3", fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Deloitte Australia – Data Analytics Job Simulation</div>
              <div style={{ color: "#8b949e", fontSize: 12 }}>Forage Platform</div>
            </div>
            <span style={{ background: "#21262d", color: "#8b949e", fontSize: 11, borderRadius: 20, padding: "2px 8px", flexShrink: 0 }}>2024</span>
          </motion.div>
        </Reveal>
      </div>
    </TerminalWindow>
  );
}

// ── Contact section ────────────────────────────────────────────────────────────

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  const inputStyle: React.CSSProperties = {
    background: "#0d1117",
    border: "1px solid #30363d",
    color: "#e6edf3",
    fontFamily: "'JetBrains Mono', monospace",
    padding: "8px 12px",
    borderRadius: 4,
    width: "100%",
    fontSize: 13,
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <TerminalWindow
      id="contact"
      title={<><span style={{ color: "#38bdf8" }}>user@arch</span><span style={{ color: "#e6edf3" }}> : ~/contact</span></>}
      summary="Contact form and info"
    >
      <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>

        {/* Left */}
        <Reveal variants={slideLeft}>
          <div style={{ marginBottom: 16, fontSize: 13 }}>
            <span style={{ color: "#38bdf8" }}>~</span>
            <span style={{ color: "#8b949e" }}> ./CONTACT.SH</span>
          </div>
          <p style={{ color: "#e6edf3", fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
            I'm currently available for freelance work and open source collaborations. Execute the form to initialize a communication channel.
          </p>
          {[
            { cmd: "echo $EMAIL",    val: "mubeen2@gmail.com" },
            { cmd: "echo $PHONE",    val: "+91 9372192456" },
            { cmd: "echo $LOCATION", val: "Kashimira, Mira Road (E), Mumbai" },
          ].map(({ cmd, val }) => (
            <motion.div key={cmd} style={{ marginBottom: 12 }} whileHover={{ x: 4 }} transition={{ duration: 0.15 }}>
              <div style={{ fontSize: 13 }}>
                <span style={{ color: "#38bdf8" }}>user@arch</span>
                <span style={{ color: "#e6edf3" }}>:~$ {cmd}</span>
              </div>
              <div style={{ color: "#3fb950", fontSize: 13, paddingLeft: 8 }}>{val}</div>
            </motion.div>
          ))}

          <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
            {[
              { Icon: Github,    href: "https://github.com/mubeen-cell" },
              { Icon: Linkedin,  href: "https://www.linkedin.com/in/mubeen-charoliya-6923a1361" },
              { Icon: Instagram, href: "#" },
              { Icon: Mail,      href: "mailto:mubeen2@gmail.com" },
            ].map(({ Icon, href }, i) => (
              <motion.a key={i} href={href} target="_blank" rel="noreferrer"
                style={{ background: "#21262d", border: "1px solid #30363d", borderRadius: 8, padding: 10, color: "#8b949e", display: "inline-flex", textDecoration: "none" }}
                whileHover={{ color: "#e6edf3", borderColor: "#38bdf8", y: -2, boxShadow: "0 4px 16px rgba(56,189,248,0.12)" }}
                whileTap={{ scale: 0.92 }}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </Reveal>

        {/* Right */}
        <Reveal variants={slideRight}>
          <form onSubmit={handleSubmit}>
            {[
              { label: 'READ -P "NAME: " NAME',   key: "name",    type: "text" },
              { label: 'READ -P "EMAIL: " EMAIL',  key: "email",   type: "email" },
            ].map(({ label, key, type }) => (
              <div key={key} style={{ marginBottom: 12 }}>
                <label style={{ display: "block", color: "#8b949e", fontSize: 11, marginBottom: 6 }}>{label}</label>
                <input
                  type={type}
                  value={(form as any)[key]}
                  onChange={e => setForm({ ...form, [key]: e.target.value })}
                  placeholder="_ "
                  style={inputStyle}
                  onFocus={e => (e.currentTarget.style.borderColor = "#38bdf8")}
                  onBlur={e => (e.currentTarget.style.borderColor = "#30363d")}
                  required
                />
              </div>
            ))}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", color: "#8b949e", fontSize: 11, marginBottom: 6 }}>{'CAT > MESSAGE.TXT'}</label>
              <textarea
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="_ "
                style={{ ...inputStyle, height: 100, resize: "vertical" }}
                onFocus={e => (e.currentTarget.style.borderColor = "#38bdf8")}
                onBlur={e => (e.currentTarget.style.borderColor = "#30363d")}
                required
              />
            </div>
            <motion.button
              type="submit"
              style={{ width: "100%", background: "#161b22", border: "1px solid #38bdf8", color: "#38bdf8", fontFamily: "'JetBrains Mono', monospace", fontSize: 13, borderRadius: 6, padding: 12, cursor: "pointer" }}
              whileHover={{ background: "#0d2030", boxShadow: "0 0 16px rgba(56,189,248,0.2)" }}
              whileTap={{ scale: 0.97 }}
            >
              {submitted ? "✓ Message sent!" : ">_ ./send_message.sh"}
            </motion.button>
          </form>
        </Reveal>
      </div>
    </TerminalWindow>
  );
}

// ── Root ───────────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");
  const [booting, setBooting] = useState(true);

  const handleBootDone = () => setBooting(false);

  useEffect(() => {
    if (booting) return;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.25, rootMargin: "-24px 0px -60% 0px" }
    );
    SECTIONS.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [booting]);

  return (
    <>
      {booting && <BootScreen onDone={handleBootDone} />}
      <AnimatePresence>
        {!booting && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <TmuxBar />
            <LeftSidebar active={activeSection} />
            <MobileNavbar active={activeSection} />
            <div id="main-content">
              <HeroSection />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <HistorySection />
              <AchievementsSection />
              <ContactSection />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
