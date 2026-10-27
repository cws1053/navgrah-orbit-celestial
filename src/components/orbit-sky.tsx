import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import * as SunCalcNs from "suncalc";
const SunCalc = ((SunCalcNs as unknown as { default?: typeof SunCalcNs }).default ?? SunCalcNs) as typeof SunCalcNs;
import { ArrowRight, Clock3, MapPin, Moon, Sunrise, Sunset, Sparkles, LocateFixed } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Coords = { lat: number; lng: number; label: string };
const fallback: Coords = { lat: 28.6139, lng: 77.209, label: "New Delhi (default)" };

const rashis = ["Mesha (Aries)", "Vrishabha (Taurus)", "Mithuna (Gemini)", "Karka (Cancer)", "Simha (Leo)", "Kanya (Virgo)", "Tula (Libra)", "Vrishchika (Scorpio)", "Dhanu (Sagittarius)", "Makara (Capricorn)", "Kumbha (Aquarius)", "Meena (Pisces)"];
const nakshatras = ["Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"];
const tithis = ["Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami", "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi"];
const rahuSeg = [7, 1, 6, 4, 5, 3, 2];
const yamaSeg = [4, 3, 2, 1, 0, 6, 5];
const gulikaSeg = [6, 5, 4, 3, 2, 1, 0];

const rad = Math.PI / 180;
const norm = (x: number) => ((x % 360) + 360) % 360;

/** Low-precision sidereal Moon/Sun positions (Lahiri). Approximate to about a degree. */
export function moonInfo(date: Date) {
  const d = date.getTime() / 86400000 + 2440587.5 - 2451545;
  const L = 218.316 + 13.176396 * d, M = 134.963 + 13.064993 * d, F = 93.272 + 13.22935 * d, D = 297.85 + 12.190749 * d;
  const moon = norm(L + 6.289 * Math.sin(M * rad) + 1.274 * Math.sin((2 * D - M) * rad) + 0.658 * Math.sin(2 * D * rad) - 0.114 * Math.sin(2 * F * rad));
  const g = 357.528 + 0.9856003 * d;
  const sun = norm(280.46 + 0.9856474 * d + 1.915 * Math.sin(g * rad) + 0.02 * Math.sin(2 * g * rad));
  const ayanamsha = 23.853 + 0.013968 * (d / 365.25);
  const sid = norm(moon - ayanamsha);
  const t = Math.floor(norm(moon - sun) / 12);
  const paksha = t < 15 ? "Shukla" : "Krishna";
  const tithi = t === 14 ? "Purnima" : t === 29 ? "Amavasya" : `${paksha} ${tithis[t % 15]}`;
  return { rashi: rashis[Math.floor(sid / 30)] ?? "", nakshatra: nakshatras[Math.floor(sid / (360 / 27))] ?? "", tithi, paksha };
}

const mins = (d: Date | null | undefined) => (d && !isNaN(d.getTime()) ? d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60 : null);
export const fmtMin = (m: number | null) => {
  if (m === null) return "—";
  const v = ((m % 1440) + 1440) % 1440, h = Math.floor(v / 60), mm = Math.floor(v % 60);
  return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
const fmtTime = (d: Date | null | undefined) => fmtMin(mins(d));

export function skyFor(date: Date, c: Coords) {
  const s = SunCalc.getTimes(date, c.lat, c.lng);
  const m = SunCalc.getMoonTimes(date, c.lat, c.lng);
  const rise = mins(s.sunrise) ?? 390, set = mins(s.sunset) ?? 1070;
  const seg = (set - rise) / 8, wd = date.getDay();
  const range = (i: number) => `${fmtMin(rise + i * seg)} – ${fmtMin(rise + (i + 1) * seg)}`;
  const noon = (rise + set) / 2, muhurta = (set - rise) / 15;
  const illum = SunCalc.getMoonIllumination(date);
  return {
    sunrise: fmtTime(s.sunrise), sunset: fmtTime(s.sunset),
    moonrise: fmtTime(m.rise ?? undefined), moonset: fmtTime(m.set ?? undefined),
    sunriseMin: rise, sunsetMin: set,
    rahu: range(rahuSeg[wd] ?? 0), yamaganda: range(yamaSeg[wd] ?? 0), gulika: range(gulikaSeg[wd] ?? 0),
    abhijit: `${fmtMin(noon - muhurta / 2)} – ${fmtMin(noon + muhurta / 2)}`,
    brahma: `${fmtMin(rise - 96)} – ${fmtMin(rise - 48)}`,
    windows: [
      { name: "Brahma Muhurat", good: true, from: rise - 96, to: rise - 48 },
      { name: "Abhijit Muhurat", good: true, from: noon - muhurta / 2, to: noon + muhurta / 2 },
      { name: "Rahu Kaal", good: false, from: rise + seg * (rahuSeg[wd] ?? 0), to: rise + seg * ((rahuSeg[wd] ?? 0) + 1) },
      { name: "Yamaganda", good: false, from: rise + seg * (yamaSeg[wd] ?? 0), to: rise + seg * ((yamaSeg[wd] ?? 0) + 1) },
    ],
    illumination: Math.round(illum.fraction * 100),
    ...moonInfo(date),
  };
}

export function moonriseOn(date: Date, c: Coords) {
  return SunCalc.getMoonTimes(date, c.lat, c.lng).rise ?? undefined;
}

/** Device location after hydration (asks permission once), with a Delhi fallback. */
export function useLocalSky() {
  const [coords, setCoords] = useState<Coords>(fallback);
  const [now, setNow] = useState<Date | null>(null);
  const [status, setStatus] = useState<"default" | "asking" | "local" | "denied">("default");
  const locate = () => {
    if (!("geolocation" in navigator)) return setStatus("denied");
    setStatus("asking");
    navigator.geolocation.getCurrentPosition(
      (p) => { const c = { lat: p.coords.latitude, lng: p.coords.longitude, label: "Your location" }; setCoords(c); setStatus("local"); try { sessionStorage.setItem("orbit-coords", JSON.stringify(c)); } catch { /* ignore */ } },
      () => setStatus("denied"),
      { timeout: 10000, maximumAge: 3600000 },
    );
  };
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 60000);
    try { const saved = sessionStorage.getItem("orbit-coords"); if (saved) { setCoords(JSON.parse(saved)); setStatus("local"); } else locate(); } catch { locate(); }
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { coords, now, status, locate, sky: now ? skyFor(now, coords) : null };
}

/**
 * Small header button: shows sunrise or sunset while it is within an hour,
 * otherwise the visitor's own clock. Opens the daily desk for the full detail.
 */
export function HeaderSky() {
  const { sky, now, coords, status } = useLocalSky();
  const nowMin = mins(now);
  const near = (t: number) => nowMin !== null && Math.abs(nowMin - t) <= 60;
  const close = sky && near(sky.sunriseMin) ? "rise" : sky && near(sky.sunsetMin) ? "set" : "clock";
  const Icon = close === "rise" ? Sunrise : close === "set" ? Sunset : Clock3;
  const text =
    close === "rise"
      ? `Sunrise ${sky?.sunrise}`
      : close === "set"
        ? `Sunset ${sky?.sunset}`
        : fmtMin(nowMin);
  const where = status === "local" ? "Your location" : coords.label;
  return (
    <Button variant="celestial" size="sm" className="header-sky" asChild>
      <Link to="/muhurat" title={`${text} · ${where} · today's muhurat`}>
        <Icon aria-hidden="true" />
        <span>{text}</span>
      </Link>
    </Button>
  );
}

export function TodaySkyStrip() {
  const { sky, coords, status, locate } = useLocalSky();
  return <section className="sky-strip" aria-labelledby="sky-strip-title">
    <div className="sky-strip-head"><div><span className="eyebrow">TODAY'S MUHURAT</span><h2 id="sky-strip-title">{sky ? sky.tithi : "Today's Panchang"}</h2></div>
      <Button variant="celestial" size="sm" onClick={locate}>{status === "local" ? <MapPin /> : <LocateFixed />}{status === "asking" ? "Locating…" : coords.label}</Button></div>
    <div className="sky-strip-row">
      <span><Sunrise /><small>Sunrise</small><strong>{sky?.sunrise ?? "—"}</strong></span>
      <span><Sunset /><small>Sunset</small><strong>{sky?.sunset ?? "—"}</strong></span>
      <span><Moon /><small>Moonrise</small><strong>{sky?.moonrise ?? "—"}</strong></span>
      <span><Moon /><small>Moonset</small><strong>{sky?.moonset ?? "—"}</strong></span>
      <span><Sparkles /><small>Moon in</small><strong>{sky?.rashi.split(" ")[0] ?? "—"}</strong></span>
      <span><Sparkles /><small>Nakshatra</small><strong>{sky?.nakshatra ?? "—"}</strong></span>
      <span className="sky-good"><small>Abhijit</small><strong>{sky?.abhijit ?? "—"}</strong></span>
      <span className="sky-avoid"><small>Rahu Kaal</small><strong>{sky?.rahu ?? "—"}</strong></span>
    </div>
    <Button variant="gold" size="sm" asChild><Link to="/muhurat">Full muhurat details <ArrowRight /></Link></Button>
  </section>;
}

export function PanditGlimpse() {
  const { sky } = useLocalSky();
  return <section className="orbit-section sky-glimpse" aria-labelledby="glimpse-title">
    <div className="orbit-section-title"><div><span className="eyebrow">PANDIT'S DAILY DESK</span><h2 id="glimpse-title">Muhurat, Choghadiya & Hora</h2></div></div>
    <div className="free-kaal">{[{ l: "Brahma Muhurat", v: sky?.brahma, g: true }, { l: "Abhijit Muhurat", v: sky?.abhijit, g: true }, { l: "Rahu Kaal", v: sky?.rahu }, { l: "Yamaganda", v: sky?.yamaganda }].map(k => <article key={k.l} className={k.g ? "free-good" : ""}><small>{k.l}</small><strong>{k.v ?? "—"}</strong></article>)}</div>
    <Button variant="celestial" asChild><Link to="/muhurat">Open the full Pandit desk <ArrowRight /></Link></Button>
  </section>;
}

export function LocalSkyDetail() {
  const { sky, coords, status, locate } = useLocalSky();
  return <section className="orbit-section" aria-labelledby="sky-detail-title">
    <div className="orbit-section-title"><div><span className="eyebrow">AT YOUR LOCATION</span><h2 id="sky-detail-title">Sun, Moon & today's Panchang</h2></div>
      <Button variant="celestial" size="sm" onClick={locate}><LocateFixed />{status === "asking" ? "Locating…" : status === "local" ? "Refresh location" : "Use my location"}</Button></div>
    <p className="orbit-caption"><MapPin aria-hidden="true" />{coords.label} · {coords.lat.toFixed(2)}, {coords.lng.toFixed(2)}{status === "denied" && " · Location not shared, showing New Delhi"}</p>
    <div className="free-kaal">{sky && [
      ["Sunrise", sky.sunrise], ["Sunset", sky.sunset], ["Moonrise", sky.moonrise], ["Moonset", sky.moonset],
      ["Tithi", sky.tithi], ["Moon sign", sky.rashi], ["Nakshatra", sky.nakshatra], ["Moon lit", `${sky.illumination}%`],
      ["Brahma Muhurat", sky.brahma], ["Abhijit Muhurat", sky.abhijit], ["Rahu Kaal", sky.rahu], ["Yamaganda", sky.yamaganda], ["Gulika Kaal", sky.gulika],
    ].map(([l, v]) => <article key={l} className={String(l).includes("Muhurat") ? "free-good" : ""}><small>{l}</small><strong>{v}</strong></article>)}</div>
    <p className="orbit-caption">Sun and Moon times are calculated for your location. Moon sign, Nakshatra and Tithi are close approximations — confirm exact muhurat with Bhaishree.</p>
  </section>;
}

const pad2 = (n: number) => String(Math.max(0, Math.floor(n))).padStart(2, "0");

/** "1h 12m 05s" — the countdown wording used by the home strip. */
export function countdownText(secs: number) {
  const s = Math.max(0, Math.round(secs));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  if (h > 0) return `${h}h ${pad2(m)}m ${pad2(sec)}s`;
  if (m > 0) return `${m}m ${pad2(sec)}s`;
  return `${sec}s`;
}

export type SkyWindow = { name: string; good: boolean; from: number; to: number };

/**
 * Which auspicious window the strip should announce right now: the one that is
 * live, the next one due today, or tomorrow's Brahma Muhurat once both have passed.
 */
export function muhuratState(windows: SkyWindow[], nowMin: number, sunriseMin: number) {
  const good = windows.filter((w) => w.good);
  const live = good.find((w) => nowMin >= w.from && nowMin < w.to);
  if (live) {
    return { label: "Happening now", name: live.name, secs: (live.to - nowMin) * 60, note: `until ${fmtMin(live.to)}`, progress: (nowMin - live.from) / (live.to - live.from), live: true };
  }
  const next = good.find((w) => nowMin < w.from);
  if (next) {
    return { label: "Next auspicious window", name: next.name, secs: (next.from - nowMin) * 60, note: `${fmtMin(next.from)} – ${fmtMin(next.to)}`, progress: 0, live: false };
  }
  return { label: "Next auspicious window", name: "Brahma Muhurat", secs: (1440 - nowMin + sunriseMin - 96) * 60, note: `tomorrow, ${fmtMin(sunriseMin - 96)} – ${fmtMin(sunriseMin - 48)}`, progress: 0, live: false };
}

/**
 * Live countdown to the next auspicious window for the visitor's own location.
 * Ticks every second; Brahma and Abhijit Muhurat are the auspicious windows used.
 */
export function MuhuratCountdown() {
  const { sky, coords, status, locate } = useLocalSky();
  const [tick, setTick] = useState(() => Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setTick(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  if (!sky) return null;
  const d = new Date(tick);
  const nowMin = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
  const state = muhuratState(sky.windows, nowMin, sky.sunriseMin);
  const where = status === "local" ? "Your location" : coords.label;
  return (
    <section className="muhurat-count" aria-label="Countdown to the next auspicious window">
      <div className="muhurat-count-main">
        <span className="eyebrow">{state.label}</span>
        <h2>{state.name}</h2>
        <div className={state.live ? "muhurat-timer muhurat-live" : "muhurat-timer"}>
          <Clock3 aria-hidden="true" />
          <span>{state.live ? "ends in" : "starts in"}</span>
          <strong>{countdownText(state.secs)}</strong>
        </div>
        <p className="muhurat-note">{state.note} · {where}</p>
        {state.live && (
          <div className="muhurat-progress" aria-hidden="true">
            <span style={{ width: `${Math.min(100, Math.max(0, state.progress * 100))}%` }} />
          </div>
        )}
        <div className="muhurat-count-actions">
          <Button variant="gold" size="sm" onClick={locate}>
            <LocateFixed aria-hidden="true" />
            {status === "asking" ? "Locating…" : status === "local" ? "Refresh location" : "Use my location"}
          </Button>
          <Button variant="celestial" size="sm" asChild>
            <Link to="/muhurat">Full muhurat detail <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
      <div className="muhurat-count-side">
        <span><Sunrise aria-hidden="true" /><small>Sunrise</small><strong>{sky.sunrise}</strong></span>
        <span><Sunset aria-hidden="true" /><small>Sunset</small><strong>{sky.sunset}</strong></span>
        <span><Moon aria-hidden="true" /><small>Moonrise</small><strong>{sky.moonrise}</strong></span>
        <span><Sparkles aria-hidden="true" /><small>Moon in</small><strong>{sky.rashi.split(" ")[0]}</strong></span>
        <span><Sparkles aria-hidden="true" /><small>Nakshatra</small><strong>{sky.nakshatra}</strong></span>
        <span className="sky-avoid"><Clock3 aria-hidden="true" /><small>Rahu Kaal</small><strong>{sky.rahu}</strong></span>
      </div>
    </section>
  );
}
