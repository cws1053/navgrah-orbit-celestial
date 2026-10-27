import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

const BOOT_FLAG = "orbit-boot-seen";
const BOOT_MS = 2600;
const RETURN_MS = 300;
const EXIT_MS = 700;

const steps = [
  "Aligning cosmic frequencies...",
  "Lighting the nine orbits...",
  "Settling the mind for today...",
  "Gathering your daily guidance...",
  "Almost ready...",
];

type Graha = {
  id: string;
  name: string;
  vedic: string;
  rx: number;
  ry: number;
  speed: number;
  size: number;
  kind: "crescent" | "sphere" | "radiant" | "ringed" | "banded" | "shadow" | "comet" | "anchor";
};

const grahas: Graha[] = [
  { id: "chandra", name: "Chandra", vedic: "चन्द्र", rx: 68, ry: 62, speed: 1.4, size: 6.5, kind: "crescent" },
  { id: "budha", name: "Budha", vedic: "बुध", rx: 96, ry: 86, speed: 1.15, size: 6, kind: "sphere" },
  { id: "shukra", name: "Shukra", vedic: "शुक्र", rx: 126, ry: 112, speed: 0.95, size: 8, kind: "radiant" },
  { id: "mangala", name: "Mangala", vedic: "मङ्गल", rx: 158, ry: 140, speed: 0.78, size: 7.2, kind: "sphere" },
  { id: "brihaspati", name: "Brihaspati", vedic: "बृहस्पति", rx: 194, ry: 170, speed: 0.55, size: 11.5, kind: "banded" },
  { id: "shani", name: "Shani", vedic: "शनि", rx: 232, ry: 202, speed: 0.42, size: 10, kind: "ringed" },
  { id: "rahu", name: "Rahu", vedic: "राहु", rx: 268, ry: 232, speed: -0.32, size: 8, kind: "shadow" },
  { id: "ketu", name: "Ketu", vedic: "केतु", rx: 300, ry: 260, speed: -0.32, size: 7.5, kind: "comet" },
  { id: "prithvi", name: "Prithvi", vedic: "पृथ्वी", rx: 334, ry: 288, speed: 0.65, size: 8.5, kind: "anchor" },
];

const color = (id: string) => `var(--graha-${id})`;
const glow = (id: string) => `var(--graha-${id}-glow)`;

/**
 * Whether this device has opened the app before. The server always answers
 * "not seen" so the loading screen is in the very first HTML the browser
 * receives, then the browser's own answer takes over as soon as it loads.
 */
function useBootSeen() {
  return useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return window.localStorage.getItem(BOOT_FLAG) === "1";
      } catch {
        return true;
      }
    },
    () => false,
  );
}

function Starfield() {
  const stars = useMemo(
    () =>
      Array.from({ length: 85 }, (_, i) => ({
        id: i,
        x: (Math.sin(i * 19.3) * 0.5 + 0.5) * 800,
        y: (Math.cos(i * 37.7) * 0.5 + 0.5) * 800,
        r: i % 5 === 0 ? 2.2 : i % 2 === 0 ? 1.4 : 0.8,
        o: 0.15 + (i % 7) * 0.1,
        pulsing: i % 3 === 0,
      })),
    [],
  );
  return (
    <svg className="orbit-splash-stars" viewBox="0 0 800 800" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {stars.map((s) => (
        <circle
          key={s.id}
          cx={s.x}
          cy={s.y}
          r={s.r}
          style={{ opacity: s.o }}
          className={s.pulsing ? "orbit-splash-twinkle" : undefined}
        />
      ))}
    </svg>
  );
}

function Orrery({ time, still }: { time: number; still: boolean }) {
  return (
    <svg className="orbit-splash-orrery" viewBox="-380 -380 760 760" role="img" aria-label="The nine navagrahas orbiting a golden Sun">
      <defs>
        <radialGradient id="orbit-sun-core" cx="45%" cy="45%" r="55%">
          <stop offset="0%" style={{ stopColor: "var(--gold-highlight)" }} />
          <stop offset="38%" style={{ stopColor: "var(--primary)" }} />
          <stop offset="100%" style={{ stopColor: "var(--gold-ink)" }} />
        </radialGradient>
        <radialGradient id="orbit-sun-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" style={{ stopColor: "color-mix(in oklch, var(--gold-highlight) 45%, transparent)" }} />
          <stop offset="55%" style={{ stopColor: "color-mix(in oklch, var(--primary) 20%, transparent)" }} />
          <stop offset="100%" style={{ stopColor: "transparent" }} />
        </radialGradient>
        <radialGradient id="orbit-sphere-light" cx="30%" cy="30%" r="70%">
          <stop offset="0%" style={{ stopColor: "var(--on-navy)", stopOpacity: 0.75 }} />
          <stop offset="52%" style={{ stopColor: "var(--primary)", stopOpacity: 0.1 }} />
          <stop offset="100%" style={{ stopColor: "var(--navy-night)", stopOpacity: 0.85 }} />
        </radialGradient>
        <linearGradient id="orbit-saturn-ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "color-mix(in oklch, var(--primary) 20%, transparent)" }} />
          <stop offset="45%" style={{ stopColor: "var(--gold-highlight)" }} />
          <stop offset="72%" style={{ stopColor: "var(--gold-ink)" }} />
          <stop offset="100%" style={{ stopColor: "color-mix(in oklch, var(--primary) 25%, transparent)" }} />
        </linearGradient>
        <filter id="orbit-gold-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="orbit-deep-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="12" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {grahas.map((g, i) => (
        <g key={`orbit-${g.id}`}>
          <ellipse
            cx="0"
            cy="0"
            rx={g.rx}
            ry={g.ry}
            fill="none"
            style={{ stroke: "var(--primary)", strokeOpacity: 0.22, strokeWidth: 0.85, strokeDasharray: i % 2 === 0 ? "none" : "3 4" }}
          />
          <ellipse
            cx="0"
            cy="0"
            rx={g.rx}
            ry={g.ry}
            fill="none"
            style={{ stroke: "var(--gold-highlight)", strokeOpacity: 0.14, strokeWidth: 0.4 }}
          />
        </g>
      ))}

      <g>
        <circle
          cx="0"
          cy="0"
          r={still ? 50 : 48 + Math.sin(time * 2.5) * 5}
          fill="url(#orbit-sun-aura)"
          filter="url(#orbit-deep-glow)"
        />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = ((i * 30 + (still ? 0 : time * 8)) * Math.PI) / 180;
          const len = still ? 40 : 38 + Math.sin(time * 3 + i) * 4;
          return (
            <line
              key={`ray-${i}`}
              x1={Math.cos(a) * 22}
              y1={Math.sin(a) * 22}
              x2={Math.cos(a) * (22 + len)}
              y2={Math.sin(a) * (22 + len)}
              style={{
                stroke: "var(--gold-soft)",
                strokeWidth: 1.2,
                strokeLinecap: "round",
                strokeOpacity: still ? 0.5 : 0.45 + Math.sin(time * 2 + i) * 0.25,
              }}
            />
          );
        })}
        <circle cx="0" cy="0" r={still ? 26 : 26 + Math.sin(time * 3) * 1.5} style={{ fill: "var(--primary)", opacity: 0.3 }} filter="url(#orbit-gold-glow)" />
        <circle cx="0" cy="0" r="20" fill="url(#orbit-sun-core)" filter="url(#orbit-gold-glow)" />
        <text x="0" y="5" textAnchor="middle" className="orbit-splash-om" aria-hidden="true">
          ॐ
        </text>
      </g>

      {grahas.map((g, i) => {
        const offset = (i * (360 / grahas.length) * Math.PI) / 180;
        const theta = still ? offset : time * g.speed * 0.45 + offset;
        const px = Math.cos(theta) * g.rx;
        const py = Math.sin(theta) * g.ry;
        const back = theta - (g.speed > 0 ? 0.08 : -0.08);
        return (
          <g key={g.id}>
            {!still && (
              <circle
                cx={Math.cos(back) * g.rx}
                cy={Math.sin(back) * g.ry}
                r={g.size * 0.55}
                style={{ fill: color(g.id), opacity: 0.25 }}
                filter="url(#orbit-gold-glow)"
              />
            )}
            <circle cx={px} cy={py} r={g.size + 4} style={{ fill: glow(g.id), opacity: 0.6 }} filter="url(#orbit-gold-glow)" />
            <g transform={`translate(${px}, ${py})`}>
              {g.kind === "crescent" && (
                <>
                  <circle cx="0" cy="0" r={g.size} style={{ fill: color(g.id) }} />
                  <circle cx={g.size * 0.35} cy={-g.size * 0.25} r={g.size * 0.82} style={{ fill: "var(--navy-lit)" }} />
                  <circle cx="0" cy="0" r={g.size} fill="url(#orbit-sphere-light)" opacity="0.4" />
                </>
              )}
              {g.kind === "ringed" && (
                <>
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={g.size * 1.9}
                    ry={g.size * 0.65}
                    fill="none"
                    stroke="url(#orbit-saturn-ring)"
                    strokeWidth="2.8"
                    transform="rotate(-26)"
                    strokeDasharray="0 20 80 0"
                  />
                  <circle cx="0" cy="0" r={g.size} style={{ fill: color(g.id) }} />
                  <circle cx="0" cy="0" r={g.size} fill="url(#orbit-sphere-light)" />
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={g.size * 1.9}
                    ry={g.size * 0.65}
                    fill="none"
                    stroke="url(#orbit-saturn-ring)"
                    strokeWidth="2.8"
                    transform="rotate(-26)"
                    strokeDasharray="50 100"
                  />
                </>
              )}
              {g.kind === "shadow" && (
                <>
                  <circle cx="0" cy="0" r={g.size} style={{ fill: "var(--graha-rahu-core)", stroke: "var(--primary)", strokeWidth: 1.2 }} />
                  <circle
                    cx="0"
                    cy="0"
                    r={g.size + 2}
                    fill="none"
                    style={{ stroke: "color-mix(in oklch, var(--primary) 45%, transparent)", strokeWidth: 0.8, strokeDasharray: "2 3" }}
                  />
                  <circle cx="-1.5" cy="-1.5" r={g.size * 0.7} style={{ fill: "var(--navy-lit)" }} />
                </>
              )}
              {g.kind === "comet" && (
                <>
                  <ellipse
                    cx={-g.size * 0.6}
                    cy={-g.size * 0.6}
                    rx={g.size * 1.2}
                    ry={g.size * 0.4}
                    transform="rotate(45)"
                    style={{ fill: "color-mix(in oklch, var(--graha-ketu) 45%, transparent)" }}
                  />
                  <circle cx="0" cy="0" r={g.size} style={{ fill: color(g.id) }} />
                  <circle cx="0" cy="0" r={g.size} fill="url(#orbit-sphere-light)" />
                </>
              )}
              {g.kind === "banded" && (
                <>
                  <circle cx="0" cy="0" r={g.size} style={{ fill: color(g.id) }} />
                  <path d={`M ${-g.size * 0.85} -2 Q 0 0 ${g.size * 0.85} -2`} style={{ stroke: "var(--gold-ink)", strokeWidth: 1.6, opacity: 0.6 }} fill="none" />
                  <path d={`M ${-g.size * 0.9} 2.5 Q 0 4.5 ${g.size * 0.9} 2.5`} style={{ stroke: "var(--gold-ink)", strokeWidth: 1.4, opacity: 0.65 }} fill="none" />
                  <circle cx="0" cy="0" r={g.size} fill="url(#orbit-sphere-light)" />
                </>
              )}
              {(g.kind === "sphere" || g.kind === "radiant" || g.kind === "anchor") && (
                <>
                  <circle cx="0" cy="0" r={g.size} style={{ fill: color(g.id) }} />
                  <circle cx="0" cy="0" r={g.size} fill="url(#orbit-sphere-light)" />
                </>
              )}
            </g>
            <text x={px} y={py + g.size + 12} textAnchor="middle" className="orbit-splash-label" aria-hidden="true">
              {g.vedic}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** The animated Navgrah Orbit loading screen: nine grahas circling a golden Surya. */
export function OrbitSplash({ loop = false, ms = BOOT_MS }: { loop?: boolean; ms?: number }) {
  const [time, setTime] = useState(0);
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(6);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setProgress(100);
      return;
    }
    let raf = 0;
    let last = performance.now();
    let drawn = 0;
    const tick = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      if (now - drawn > 33) {
        drawn = now;
        setTime((t) => t + delta);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const started = performance.now();
    const id = window.setInterval(() => {
      setProgress((p) =>
        loop ? (p >= 100 ? 14 : p + 3.4) : Math.min(100, ((performance.now() - started) / ms) * 100),
      );
    }, 110);
    const words = window.setInterval(() => setStep((s) => (s + 1) % steps.length), 900);
    return () => {
      window.clearInterval(id);
      window.clearInterval(words);
    };
  }, [loop, ms]);

  return (
    <div className="orbit-splash" role="status" aria-live="polite" aria-busy="true">
      <div className="orbit-splash-aura" aria-hidden="true" />
      <svg className="orbit-splash-yantra" viewBox="0 0 500 500" aria-hidden="true">
        <circle cx="250" cy="250" r="140" fill="none" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="250" cy="250" r="220" fill="none" strokeWidth="0.8" />
        <polygon points="250,110 371,320 129,320" fill="none" strokeWidth="0.7" />
        <polygon points="250,390 129,180 371,180" fill="none" strokeWidth="0.7" />
      </svg>
      <Starfield />

      <div className="orbit-splash-pill">नवग्रह · NINE ORBITS</div>

      <div className="orbit-splash-stage">
        <Orrery time={time} still={still} />
      </div>

      <div className="orbit-splash-foot">
        <h1 className="orbit-splash-title">Navgrah Orbit</h1>
        <p className="orbit-splash-tagline">Navigate Your Life With power of the Planets.....</p>
        <div className="orbit-splash-bar" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
          <i />
        </div>
        <p className="orbit-splash-step">{steps[step]}</p>
        <div className="orbit-splash-dots" aria-hidden="true">
          {[0, 1, 2].map((d) => (
            <span key={d} className={step % 3 === d ? "orbit-splash-dot-on" : undefined} />
          ))}
        </div>
        <p className="orbit-splash-note">ॐ सूर्याय नमः · Cosmic Order Harmonized</p>
      </div>
    </div>
  );
}

/**
 * Keeps the loading screen over the app while it starts up: the full cinematic
 * beat the first time a device opens it, a brief one on every later load, and
 * again whenever the router is busy loading a page.
 */
export function OrbitGate({ children }: { children: ReactNode }) {
  const seen = useBootSeen();
  const loading = useRouterState({ select: (s) => s.isLoading });
  const [exiting, setExiting] = useState(false);
  const [bootDone, setBootDone] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const hold = seen ? RETURN_MS : BOOT_MS;

  useEffect(() => {
    const a = window.setTimeout(() => setExiting(true), hold);
    const b = window.setTimeout(() => {
      setBootDone(true);
      if (!seen) {
        try {
          window.localStorage.setItem(BOOT_FLAG, "1");
        } catch {
          /* storage unavailable — the splash simply shows again next time */
        }
      }
    }, hold + EXIT_MS);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [seen, hold]);

  useEffect(() => {
    if (!loading) {
      setTransitioning(false);
      return;
    }
    const id = window.setTimeout(() => setTransitioning(true), 200);
    return () => window.clearTimeout(id);
  }, [loading]);

  const showBoot = !bootDone;

  return (
    <>
      {children}
      {showBoot && (
        <div className="orbit-splash-wrap" data-state={exiting ? "exit" : "show"}>
          <OrbitSplash ms={hold} />
        </div>
      )}
      {transitioning && !showBoot && (
        <div className="orbit-splash-wrap orbit-splash-overlay">
          <OrbitSplash loop />
        </div>
      )}
    </>
  );
}
