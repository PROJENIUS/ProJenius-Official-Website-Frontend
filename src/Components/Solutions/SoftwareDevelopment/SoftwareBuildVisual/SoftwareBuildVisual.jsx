import { useEffect, useRef, useState } from "react";
import { BrainCircuit, CheckCircle2, LayoutDashboard, Rocket, Smartphone } from "lucide-react";

import "./SoftwareBuildVisual.css";

/* =============================================================================
   SOFTWARE BUILD VISUAL — "from code to a live product", on a loop
   -----------------------------------------------------------------------------
   An editor types a short piece of code, a build line runs, then a live
   preview appears (numbers count up, bars grow, a chart line draws) and a
   "Deployed" note shows. Then the next example: web dashboard → mobile app →
   AI model. The preview uses sample data and says so.
   Pauses when off screen or the tab is hidden; with reduced motion the first
   example is shown finished, without animation.
   ============================================================================= */

const SCENES = [
  {
    file: "dashboard.jsx",
    chip: "Web applications",
    icon: LayoutDashboard,
    title: "Sales Dashboard",
    kpis: [{ label: "Revenue", prefix: "₹", value: 48, suffix: "L" }, { label: "Orders", value: 1284 }, { label: "Growth", prefix: "+", value: 18, suffix: "%" }],
    bars: [42, 58, 50, 72, 66, 88, 80],
    line: "M0 46 L20 40 L40 42 L60 30 L80 32 L100 18 L120 12",
    code: [
      [["k", "import"], ["t", " { Chart } "], ["k", "from"], ["s", " \"./ui\""]],
      [],
      [["k", "export function"], ["f", " Dashboard"], ["t", "() {"]],
      [["t", "  "], ["k", "const"], ["t", " sales = "], ["f", "useLiveData"], ["t", "("], ["s", "\"/api/sales\""], ["t", ");"]],
      [["t", "  "], ["k", "return"], ["t", " ("]],
      [["t", "    <"], ["f", "Chart"], ["a", " data"], ["t", "={sales} "], ["a", "live"], ["t", " />"]],
      [["t", "  );"]],
      [["t", "}"]],
    ],
  },
  {
    file: "BookingScreen.tsx",
    chip: "Mobile apps",
    icon: Smartphone,
    title: "Booking App",
    kpis: [{ label: "Bookings", value: 342 }, { label: "Active users", value: 2140 }, { label: "Load time", value: 1.2, suffix: "s", decimals: 1 }],
    bars: [30, 46, 62, 54, 70, 84, 92],
    line: "M0 50 L20 44 L40 36 L60 38 L80 26 L100 20 L120 8",
    code: [
      [["k", "import"], ["t", " { Screen, Slots } "], ["k", "from"], ["s", " \"./app\""]],
      [],
      [["k", "export function"], ["f", " BookingScreen"], ["t", "() {"]],
      [["t", "  "], ["k", "const"], ["t", " slots = "], ["f", "useSlots"], ["t", "({ "], ["a", "today"], ["t", ": "], ["k", "true"], ["t", " });"]],
      [["t", "  "], ["k", "return"], ["t", " <"], ["f", "Screen"], ["t", ">"]],
      [["t", "    <"], ["f", "Slots"], ["a", " items"], ["t", "={slots} "], ["a", "onBook"], ["t", "={confirm} />"]],
      [["t", "  </"], ["f", "Screen"], ["t", ">;"]],
      [["t", "}"]],
    ],
  },
  {
    file: "model.py",
    chip: "AI & automation",
    icon: BrainCircuit,
    title: "AI Insights",
    kpis: [{ label: "Accuracy", value: 96, suffix: "%" }, { label: "Predictions", value: 12400 }, { label: "Alerts", value: 3 }],
    bars: [64, 70, 76, 74, 82, 90, 94],
    line: "M0 40 L20 36 L40 30 L60 28 L80 20 L100 14 L120 10",
    code: [
      [["k", "from"], ["t", " sklearn.ensemble "], ["k", "import"], ["t", " RandomForest"]],
      [],
      [["t", "model = "], ["f", "RandomForest"], ["t", "("], ["a", "trees"], ["t", "=200)"]],
      [["t", "model."], ["f", "fit"], ["t", "(X_train, y_train)"]],
      [],
      [["t", "score = model."], ["f", "score"], ["t", "(X_test, y_test)"]],
      [["f", "print"], ["t", "("], ["s", "f\"accuracy: {score:.0%}\""], ["t", ")"]],
      [["f", "deploy"], ["t", "(model, "], ["a", "api"], ["t", "="], ["s", "\"/predict\""], ["t", ")"]],
    ],
  },
];

const CHAR_MS = 26;        // typing speed
const BUILD_MS = 900;      // "build" line before the preview appears
const PREVIEW_MS = 2400;   // preview filling in (numbers, bars, line)
const HOLD_MS = 2600;      // finished state, "Deployed" showing
const FADE_MS = 450;       // fade out before the next example

const lineLength = (line) => line.reduce((n, [, text]) => n + text.length, 0);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function formatValue(kpi, progress) {
  const raw = kpi.value * progress;
  const decimals = kpi.decimals || 0;
  const number = decimals ? raw.toFixed(decimals) : Math.round(raw).toLocaleString("en-IN");
  return `${kpi.prefix || ""}${number}${kpi.suffix || ""}`;
}

export default function SoftwareBuildVisual() {
  const rootRef = useRef(null);
  const [reduceMotion] = useState(prefersReducedMotion);
  const [sceneIndex, setSceneIndex] = useState(0);
  // phase: typing → build → preview → done → fade
  const [phase, setPhase] = useState(reduceMotion ? "done" : "typing");
  const [typed, setTyped] = useState(0);
  const [progress, setProgress] = useState(reduceMotion ? 1 : 0);
  const [running, setRunning] = useState(true);

  const scene = SCENES[sceneIndex];
  const totalChars = scene.code.reduce((n, line) => n + lineLength(line), 0);

  // Run only while the visual is on screen and the tab is visible.
  useEffect(() => {
    if (reduceMotion) return undefined;
    const root = rootRef.current;
    let onScreen = true;
    const update = () => setRunning(onScreen && document.visibilityState === "visible");
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); });
    if (root && observer) observer.observe(root);
    document.addEventListener("visibilitychange", update);
    return () => { observer?.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, [reduceMotion]);

  // The loop: one timeout per step, cleaned up on every change.
  useEffect(() => {
    if (reduceMotion || !running) return undefined;
    let timer;
    if (phase === "typing") {
      if (typed < totalChars) timer = window.setTimeout(() => setTyped((n) => Math.min(totalChars, n + 2)), CHAR_MS * 2);
      else timer = window.setTimeout(() => setPhase("build"), 250);
    } else if (phase === "build") {
      timer = window.setTimeout(() => setPhase("preview"), BUILD_MS);
    } else if (phase === "preview") {
      if (progress < 1) timer = window.setTimeout(() => setProgress((p) => Math.min(1, p + 0.05)), PREVIEW_MS / 20);
      else timer = window.setTimeout(() => setPhase("done"), 150);
    } else if (phase === "done") {
      timer = window.setTimeout(() => setPhase("fade"), HOLD_MS);
    } else if (phase === "fade") {
      timer = window.setTimeout(() => {
        setSceneIndex((i) => (i + 1) % SCENES.length);
        setTyped(0);
        setProgress(0);
        setPhase("typing");
      }, FADE_MS);
    }
    return () => window.clearTimeout(timer);
  }, [reduceMotion, running, phase, typed, totalChars, progress]);

  // Which characters of the code are visible right now.
  let remaining = reduceMotion || phase !== "typing" ? Infinity : typed;
  let cursorLine = -1;
  const lines = scene.code.map((line, lineIndex) => {
    const parts = [];
    for (const [kind, text] of line) {
      if (remaining <= 0) break;
      const shown = text.slice(0, remaining);
      remaining -= shown.length;
      parts.push(<span key={parts.length} className={`pjsb-tok pjsb-tok--${kind}`}>{shown}</span>);
    }
    if (cursorLine === -1 && remaining <= 0 && phase === "typing") cursorLine = lineIndex;
    return parts;
  });
  if (cursorLine === -1 && phase === "typing") cursorLine = scene.code.length - 1;

  const live = phase === "preview" || phase === "done" || phase === "fade";
  const ChipIcon = scene.icon;

  return (
    <figure
      ref={rootRef}
      className={`pjsb${phase === "fade" ? " is-fading" : ""}${live ? " is-live" : ""}`}
      aria-label="Illustration: code being written, built and deployed as a live app"
    >
      <div className="pjsb__window pjsb__window--editor" aria-hidden="true">
        <div className="pjsb__bar">
          <span /><span /><span />
          <i>{scene.file}</i>
        </div>
        <pre className="pjsb__code">
          {lines.map((parts, i) => (
            <span key={`${sceneIndex}-${i}`} className="pjsb__line">
              <b className="pjsb__num">{i + 1}</b>
              <code>
                {parts}
                {i === cursorLine && <span className="pjsb__cursor" />}
              </code>
            </span>
          ))}
        </pre>
        <div className={`pjsb__terminal${phase === "typing" ? "" : " is-on"}`}>
          <span className="pjsb__prompt">$</span>
          {phase === "build" ? " building…" : <> build <em>✓ compiled</em> · tests <em>✓ passed</em></>}
        </div>
      </div>

      <div className="pjsb__window pjsb__window--preview" aria-hidden="true">
        <div className="pjsb__bar">
          <span /><span /><span />
          <i>live preview · sample data</i>
        </div>
        <div className="pjsb__app">
          <p className="pjsb__app-title"><ChipIcon size={14} strokeWidth={2.4} /> {scene.title}</p>
          <div className="pjsb__kpis">
            {scene.kpis.map((kpi) => (
              <div key={kpi.label} className="pjsb__kpi">
                <strong>{formatValue(kpi, progress)}</strong>
                <small>{kpi.label}</small>
              </div>
            ))}
          </div>
          <div className="pjsb__chart">
            <div className="pjsb__bars">
              {scene.bars.map((h, i) => (
                <span key={i} style={{ height: `${h * Math.min(1, progress * 1.15)}%`, transitionDelay: `${i * 40}ms` }} />
              ))}
            </div>
            <svg className="pjsb__line-chart" viewBox="0 0 120 56" preserveAspectRatio="none">
              <path d={scene.line} pathLength="1" style={{ strokeDashoffset: 1 - progress }} />
            </svg>
          </div>
        </div>
        <p className={`pjsb__toast${phase === "done" || phase === "fade" ? " is-on" : ""}`}>
          <CheckCircle2 size={14} strokeWidth={2.6} /> Deployed to production
        </p>
      </div>

      <span className="pjsb__chip pjsb__chip--one" aria-hidden="true">
        <ChipIcon size={16} strokeWidth={2.2} /> {scene.chip}
      </span>
      <span className="pjsb__chip pjsb__chip--two" aria-hidden="true">
        <Rocket size={16} strokeWidth={2.2} /> Code → live product
      </span>

      <figcaption className="pjsb__caption">
        How we work: write clean code, test it, and ship it as a live product.
      </figcaption>
    </figure>
  );
}
