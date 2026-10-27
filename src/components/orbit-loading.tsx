import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

const BOOT_FLAG = "orbit-boot-seen";
const BOOT_MS = 2600;
const RETURN_MS = 300;
const EXIT_MS = 700;

const steps = [
  "Aligning cosmic frequencies…",
  "Lighting the nine orbits…",
  "Settling the mind for today…",
  "Gathering your daily guidance…",
  "Almost ready…",
];

type Graha = {
  id: string;
  name: string;
  vedic: string;
  ring: 0 | 1 | 2;
  speed: number;
};

const grahas: Graha[] = [
  { id: "chandra", name: "Chandra", vedic: "चन्द्र", ring: 0, speed: 1.4 },
  { id: "budha", name: "Budha", vedic: "बुध", ring: 1, speed: 1.15 },
  { id: "shukra", name: "Shukra", vedic: "शुक्र", ring: 2, speed: 0.95 },
  { id: "mangala", name: "Mangala", vedic: "मङ्गल", ring: 0, speed: 0.78 },
  { id: "brihaspati", name: "Brihaspati", vedic: "बृहस्पति", ring: 1, speed: 0.55 },
  { id: "shani", name: "Shani", vedic: "शनि", ring: 2, speed: 0.42 },
  { id: "rahu", name: "Rahu", vedic: "राहु", ring: 0, speed: -0.32 },
  { id: "ketu", name: "Ketu", vedic: "केतु", ring: 1, speed: -0.32 },
  { id: "prithvi", name: "Prithvi", vedic: "पृथ्वी", ring: 2, speed: 0.65 },
];

const RINGS: [number, number, number] = [104, 168, 232];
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

/** A quiet, minimal orrery: three hairline rings and nine graha lights around Surya. */
function Orrery({ time, still }: { time: number; still: boolean }) {
  return (
    <svg
      className="orbit-splash-orrery"
      viewBox="-300 -300 600 600"
      role="img"
      aria-label="The nine navagrahas orbiting a golden Sun"
    >
      <defs>
        <radialGradient id="orbit-sun-core" cx="45%" cy="45%" r="55%">
          <stop offset="0%" style={{ stopColor: "var(--gold-highlight)" }} />
          <stop offset="42%" style={{ stopColor: "var(--primary)" }} />
          <stop offset="100%" style={{ stopColor: "var(--gold-ink)" }} />
        </radialGradient>
        <radialGradient id="orbit-sun-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" style={{ stopColor: "color-mix(in oklch, var(--gold-highlight) 38%, transparent)" }} />
          <stop offset="55%" style={{ stopColor: "color-mix(in oklch, var(--primary) 16%, transparent)" }} />
          <stop offset="100%" style={{ stopColor: "transparent" }} />
        </radialGradient>
        <filter id="orbit-gold-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {RINGS.map((r, i) => (
        <circle
          key={r}
          cx="0"
          cy="0"
          r={r}
          fill="none"
          style={{
            stroke: "var(--primary)",
            strokeOpacity: 0.13 + i * 0.04,
            strokeWidth: 0.9,
          }}
        />
      ))}

      <circle
        cx="0"
        cy="0"
        r={still ? 46 : 42 + Math.sin(time * 2.2) * 4}
        fill="url(#orbit-sun-aura)"
        filter="url(#orbit-gold-glow)"
      />
      <circle cx="0" cy="0" r="17" fill="url(#orbit-sun-core)" filter="url(#orbit-gold-glow)" />
      <text x="0" y="4.6" textAnchor="middle" className="orbit-splash-om" aria-hidden="true">
        ॐ
      </text>

      {grahas.map((g, i) => {
        const r = RINGS[g.ring];
        const offset = ((i * (360 / grahas.length) + g.ring * 24) * Math.PI) / 180;
        const theta = still ? offset : time * g.speed * 0.4 + offset;
        const px = Math.cos(theta) * r;
        const py = Math.sin(theta) * r * 0.96;
        return (
          <g key={g.id}>
            <circle cx={px} cy={py} r="7.5" style={{ fill: glow(g.id), opacity: 0.55 }} filter="url(#orbit-gold-glow)" />
            <circle cx={px} cy={py} r="3.4" style={{ fill: color(g.id) }} />
            <text x={px} y={py + 14} textAnchor="middle" className="orbit-splash-label" aria-hidden="true">
              {g.vedic}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** The calm, Apple-style loading screen: nine graha lights circling a golden Surya. */
export function OrbitSplash({ loop = false, ms = BOOT_MS }: { loop?: boolean; ms?: number }) {
  const [time, setTime] = useState(0);
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(4);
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
        loop ? (p >= 100 ? 12 : p + 3) : Math.min(100, ((performance.now() - started) / ms) * 100),
      );
    }, 110);
    const words = window.setInterval(() => setStep((s) => (s + 1) % steps.length), 1400);
    return () => {
      window.clearInterval(id);
      window.clearInterval(words);
    };
  }, [loop, ms]);

  return (
    <div className="orbit-splash" role="status" aria-live="polite" aria-busy="true">
      <div className="orbit-splash-aura" aria-hidden="true" />

      <div className="orbit-splash-stage">
        <Orrery time={time} still={still} />
      </div>

      <div className="orbit-splash-foot">
        <h1 className="orbit-splash-title">Navgrah Orbit</h1>
        <p className="orbit-splash-tagline">Navigate Your Life With the Power of the Planets</p>
        <div className="orbit-splash-bar" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <p className="orbit-splash-step" key={step}>
          {steps[step]}
        </p>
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
