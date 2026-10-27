import { useEffect, useState, type ComponentType } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight, Orbit, Heart, HelpCircle, BriefcaseBusiness, BookOpen, CalendarRange, Baby, Globe2,
  FileText, Languages, Hash, Star, Lightbulb, Gem, Flame, Clock, Sunrise, Compass, Hand, ScanFace,
  Moon, Sparkles, Infinity as InfinityIcon, Sun, Flower2, Timer, CalendarDays, ShieldAlert, Gift,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

type Props = { onSelect: (service: string) => void };
type Tool = { name: string; icon: ComponentType<{ className?: string }>; about: string; to?: string; calc?: "numerology" | "love" | "baby" | "rahu" };

const tools: Tool[] = [
  { name: "Kundli (Birth Chart)", icon: Orbit, to: "/kundli", about: "Explore sample Vedic birth charts and divisional charts." },
  { name: "Horoscope Matching", icon: Heart, to: "/kundli", about: "Ashtakoota 36-point Gun Milan guide." },
  { name: "Ask a Question", icon: HelpCircle, about: "Write one clear question about career, family or health and Bhaishree can guide you in a consultation." },
  { name: "Career Counselling", icon: BriefcaseBusiness, about: "The 10th house, its lord and the D10 chart traditionally describe profession and growth." },
  { name: "Brihat Kundli", icon: BookOpen, to: "/kundli", about: "A detailed Kundli guide with planets, dashas and doshas." },
  { name: "Horoscope 2026", icon: CalendarRange, about: "2026 brings Jupiter's movement through Gemini and Cancer — a year to learn, travel and rebuild routines. Sample guidance." },
  { name: "Lal Kitab Horoscope", icon: BookOpen, about: "Lal Kitab offers simple traditional remedies such as feeding birds, donating and keeping silver with you." },
  { name: "Sade Sati Report", icon: Moon, about: "Sade Sati is Saturn's 7½-year transit over the 12th, 1st and 2nd houses from your Moon sign. In 2026 it is traditionally active for Aquarius, Pisces and Aries Moon signs." },
  { name: "Varshphal", icon: CalendarDays, about: "The annual solar-return chart, cast for the moment the Sun returns to its birth position each year." },
  { name: "Baby Name Suggestion", icon: Baby, calc: "baby", about: "Traditional first syllables by Nakshatra." },
  { name: "Gochar Phal", icon: Globe2, about: "Transit report: Saturn in Pisces, Rahu in Aquarius and Ketu in Leo through 2026 (traditional sidereal positions)." },
  { name: "Life Report", icon: FileText, about: "A full reading of temperament, career, relationships and life phases from your chart." },
  { name: "Hindi Kundli", icon: Languages, to: "/kundli", about: "हिन्दी में जन्म कुंडली मार्गदर्शन।" },
  { name: "Numerology Calculator", icon: Hash, calc: "numerology", about: "Find your Mulank (root number) from your birth date." },
  { name: "Love Horoscope", icon: Heart, calc: "love", about: "A light-hearted sign compatibility check." },
  { name: "Learn Astrology", icon: Lightbulb, about: "Start with the 12 signs, 12 houses, 9 grahas and 27 Nakshatras — the four pillars of Jyotish." },
  { name: "Gemstones Report", icon: Gem, about: "Ruby for Sun, Pearl for Moon, Red Coral for Mars, Emerald for Mercury, Yellow Sapphire for Jupiter, Diamond for Venus, Blue Sapphire for Saturn. Wear only after consultation." },
  { name: "Mangal Dosha", icon: Flame, about: "Mars in the 1st, 4th, 7th, 8th or 12th house of the Lagna or Moon chart is traditionally called Manglik." },
  { name: "Dasha Phal Analysis", icon: Timer, to: "/kundli", about: "Vimshottari Mahadasha and Antardasha guidance." },
  { name: "Ascendant Calculator", icon: Sunrise, about: "Your Lagna changes about every two hours and needs exact birth time and place. Share them in a consultation." },
  { name: "Today's Rahu Kaal", icon: Clock, calc: "rahu", about: "Approximate Rahu Kaal for today." },
  { name: "Kaalsarp Dosha", icon: InfinityIcon, about: "When all seven planets fall between Rahu and Ketu, it is traditionally called Kaal Sarp Yoga. Remedies include puja at Trimbakeshwar." },
  { name: "Vastu Guide", icon: Compass, to: "/vastu", about: "Directions, rooms and remedies." },
  { name: "Palm Reading", icon: Hand, to: "/palm-reading", about: "Palm lines and mounts." },
  { name: "Face Reading", icon: ScanFace, to: "/face-reading", about: "Samudrika Shastra." },
  { name: "Celebrity Horoscope", icon: Star, about: "Famous charts are studied to learn how yogas work in real lives. Coming soon." },
];

const signs = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const nakshatraSyllables: [string, string][] = [["Ashwini", "Chu, Che, Cho, La"], ["Bharani", "Li, Lu, Le, Lo"], ["Krittika", "A, I, U, E"], ["Rohini", "O, Va, Vi, Vu"], ["Mrigashira", "Ve, Vo, Ka, Ki"], ["Ardra", "Ku, Gha, Na, Chha"], ["Punarvasu", "Ke, Ko, Ha, Hi"], ["Pushya", "Hu, He, Ho, Da"], ["Ashlesha", "Di, Du, De, Do"], ["Magha", "Ma, Mi, Mu, Me"], ["Purva Phalguni", "Mo, Ta, Ti, Tu"], ["Uttara Phalguni", "Te, To, Pa, Pi"], ["Hasta", "Pu, Sha, Na, Tha"], ["Chitra", "Pe, Po, Ra, Ri"], ["Swati", "Ru, Re, Ro, Ta"], ["Vishakha", "Ti, Tu, Te, To"], ["Anuradha", "Na, Ni, Nu, Ne"], ["Jyeshtha", "No, Ya, Yi, Yu"], ["Mula", "Ye, Yo, Bha, Bhi"], ["Purva Ashadha", "Bhu, Dha, Pha, Dha"], ["Uttara Ashadha", "Bhe, Bho, Ja, Ji"], ["Shravana", "Ju, Je, Jo, Gha"], ["Dhanishta", "Ga, Gi, Gu, Ge"], ["Shatabhisha", "Go, Sa, Si, Su"], ["Purva Bhadrapada", "Se, So, Da, Di"], ["Uttara Bhadrapada", "Du, Tha, Jha, Da"], ["Revati", "De, Do, Cha, Chi"]];
const numberMeaning = ["", "Sun · Leadership and independence", "Moon · Sensitivity and care", "Jupiter · Wisdom and teaching", "Rahu · Original, unconventional thinking", "Mercury · Communication and business", "Venus · Beauty, harmony and family", "Ketu · Spiritual insight", "Saturn · Patience and discipline", "Mars · Courage and energy"];

// Weekday tables (0 = Sunday), traditional 1½-hour segments from a 6:00 AM sunrise.
const rahu = ["4:30 – 6:00 PM", "7:30 – 9:00 AM", "3:00 – 4:30 PM", "12:00 – 1:30 PM", "1:30 – 3:00 PM", "10:30 AM – 12:00 PM", "9:00 – 10:30 AM"];
const yamaganda = ["12:00 – 1:30 PM", "10:30 AM – 12:00 PM", "9:00 – 10:30 AM", "7:30 – 9:00 AM", "6:00 – 7:30 AM", "3:00 – 4:30 PM", "1:30 – 3:00 PM"];
const gulika = ["3:00 – 4:30 PM", "1:30 – 3:00 PM", "12:00 – 1:30 PM", "10:30 AM – 12:00 PM", "9:00 – 10:30 AM", "7:30 – 9:00 AM", "6:00 – 7:30 AM"];
const weekdays = ["Sunday · Ravivar", "Monday · Somvar", "Tuesday · Mangalvar", "Wednesday · Budhvar", "Thursday · Guruvar", "Friday · Shukravar", "Saturday · Shanivar"];
const choghadiyaCycle = ["Udveg", "Char", "Labh", "Amrit", "Kaal", "Shubh", "Rog"];
const choghadiyaStart = [0, 3, 6, 2, 5, 1, 4];
const goodChoghadiya = ["Amrit", "Shubh", "Labh", "Char"];
const horaOrder = ["Sun", "Venus", "Mercury", "Moon", "Saturn", "Jupiter", "Mars"];
const horaStart = [0, 3, 6, 2, 5, 1, 4];
const vratByDay = ["Surya puja · offer water to the Sun", "Somvar vrat · Shiva abhishek", "Hanuman Chalisa · Mangal shanti", "Ganesh puja · green offerings", "Guruvar vrat · Vishnu & Brihaspati", "Lakshmi puja · white sweets", "Shani puja · mustard-oil lamp"];
const festivals = [
  { name: "Karva Chauth", date: "29 Oct 2026" }, { name: "Dhanteras", date: "6 Nov 2026" }, { name: "Narak Chaturdashi", date: "7 Nov 2026" },
  { name: "Diwali · Lakshmi Puja", date: "8 Nov 2026" }, { name: "Govardhan Puja", date: "9 Nov 2026" }, { name: "Bhai Dooj", date: "10 Nov 2026" },
  { name: "Chhath Puja", date: "15 Nov 2026" }, { name: "Dev Uthani Ekadashi", date: "20 Nov 2026" }, { name: "Kartik Purnima", date: "24 Nov 2026" },
];
const muhurats = [
  { name: "Vivah (marriage)", icon: Heart, dates: "21, 22, 25, 26 Nov · 2, 3, 4 Dec 2026" },
  { name: "Griha Pravesh", icon: Flower2, dates: "21, 25 Nov · 3, 9 Dec 2026" },
  { name: "Vehicle purchase", icon: Sparkles, dates: "30 Oct · 6, 13, 20 Nov 2026" },
  { name: "Property purchase", icon: Compass, dates: "6, 13 Nov · 4 Dec 2026" },
  { name: "Mundan sanskar", icon: Baby, dates: "23, 26 Nov · 2 Dec 2026" },
  { name: "Naamkaran", icon: Gift, dates: "29 Oct · 5, 12, 23 Nov 2026" },
];

function useSpiritualDay() {
  const [day, setDay] = useState<{ index: number } | null>(null);
  useEffect(() => {
    const read = () => { const p = new Intl.DateTimeFormat("en", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date()); const g = (t: string) => Number(p.find(x => x.type === t)?.value ?? 0); setDay({ index: Math.floor(Date.UTC(g("year"), g("month") - 1, g("day")) / 86400000) }); };
    read(); const t = window.setInterval(read, 60000); return () => window.clearInterval(t);
  }, []);
  return day;
}
const fmt = (mins: number) => { const h = Math.floor(mins / 60) % 24, m = Math.round(mins % 60); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };

function useIstMinutes() {
  const [mins, setMins] = useState<number | null>(null);
  useEffect(() => {
    const read = () => { const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()); setMins(Number(p.find(x => x.type === "hour")?.value) * 60 + Number(p.find(x => x.type === "minute")?.value)); };
    read(); const t = window.setInterval(read, 60000); return () => window.clearInterval(t);
  }, []);
  return mins;
}

function ToolBody({ tool }: { tool: Tool }) {
  const [date, setDate] = useState("");
  const [a, setA] = useState(0);
  const [b, setB] = useState(6);
  const [nak, setNak] = useState(0);
  const day = useSpiritualDay();
  if (tool.calc === "numerology") {
    const digits = date.replace(/\D/g, "").slice(-2);
    let n = digits ? Number(digits) : 0;
    while (n > 9) n = String(n).split("").reduce((s, d) => s + Number(d), 0);
    return <div className="free-calc"><label>Birth date<input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>{n > 0 && <div className="free-result"><strong>Mulank {n}</strong><p>{numberMeaning[n]}</p></div>}</div>;
  }
  if (tool.calc === "love") {
    const score = 55 + (((a * 7 + b * 5 + Math.abs(a - b) * 3) % 9) * 5);
    return <div className="free-calc"><div className="free-calc-row"><label>Your sign<select value={a} onChange={e => setA(Number(e.target.value))}>{signs.map((s, i) => <option key={s} value={i}>{s}</option>)}</select></label><label>Partner's sign<select value={b} onChange={e => setB(Number(e.target.value))}>{signs.map((s, i) => <option key={s} value={i}>{s}</option>)}</select></label></div><div className="free-result"><strong>{score}% harmony</strong><p>{signs[a]} & {signs[b]} · For fun only. Real matching uses full Kundli Gun Milan.</p></div></div>;
  }
  if (tool.calc === "baby") {
    return <div className="free-calc"><label>Baby's Nakshatra<select value={nak} onChange={e => setNak(Number(e.target.value))}>{nakshatraSyllables.map(([n], i) => <option key={n} value={i}>{n}</option>)}</select></label><div className="free-result"><strong>{nakshatraSyllables[nak]?.[1]}</strong><p>Traditional starting syllables for a name.</p></div></div>;
  }
  if (tool.calc === "rahu") {
    const wd = day ? (day.index + 4) % 7 : 0;
    return <div className="free-result"><strong>{rahu[wd]}</strong><p>{weekdays[wd]} · approximate, from a 6:00 AM sunrise. Local times vary with your city.</p></div>;
  }
  return null;
}

export function FreeTools({ onSelect }: Props) {
  const [open, setOpen] = useState<Tool | null>(null);
  const [all, setAll] = useState(false);
  const shown = all ? tools : tools.slice(0, 9);
  return <section className="orbit-section" aria-labelledby="free-tools-title">
    <div className="orbit-section-title"><div><span className="eyebrow">100% FREE</span><h2 id="free-tools-title">Free horoscope & astrology tools</h2></div><span className="orbit-caption">{tools.length} tools · no sign-up</span></div>
    <div className="free-grid">{shown.map(t => {
      const Icon = t.icon;
      const inner = <><span className="free-icon"><Icon /></span><span>{t.name}</span><em>FREE</em></>;
      return t.to
        ? <Button key={t.name} variant="navigation" asChild className="free-tile"><Link to={t.to}>{inner}</Link></Button>
        : <Button key={t.name} variant="navigation" className="free-tile" onClick={() => setOpen(t)}>{inner}</Button>;
    })}</div>
    <div className="free-more"><Button variant="celestial" onClick={() => setAll(!all)}>{all ? "Show fewer tools" : `View all ${tools.length} free tools`}<ArrowRight /></Button></div>
    <Dialog open={!!open} onOpenChange={o => !o && setOpen(null)}>
      <DialogContent>
        {open && <><DialogTitle>{open.name}</DialogTitle><DialogDescription>{open.about}</DialogDescription><ToolBody tool={open} />
          <p className="orbit-caption">Free educational guide · Traditional information, not a personal reading.</p>
          <Button variant="gold" asChild><Link to="/consult" onClick={() => { onSelect("Personalized Astrology"); setOpen(null); }}>Ask Bhaishree personally <ArrowRight /></Link></Button></>}
      </DialogContent>
    </Dialog>
  </section>;
}

// The Astrology shortcut: every free tool explained in a detailed 2-column card.
export function AstrologyTools({ onSelect }: Props) {
  const [open, setOpen] = useState<Tool | null>(null);
  const kindOf = (t: Tool) => (t.calc ? "Try it now" : t.to ? "Open guide" : "Know more");
  return <section className="orbit-section" aria-labelledby="astro-tools-title">
    <div className="orbit-section-title"><div><span className="eyebrow">FREE &amp; OPEN TO ALL</span><h2 id="astro-tools-title">All free horoscope &amp; astrology tools</h2></div><span className="orbit-caption">{tools.length} tools · no sign-up</span></div>
    <div className="astro-grid">{tools.map(t => {
      const Icon = t.icon;
      const inner = <>
        <span className="astro-card-top"><span className="astro-icon"><Icon aria-hidden="true" /></span><span className="astro-kind">{t.calc ? "Calculator" : t.to ? "Guide" : "Reading guide"}</span></span>
        <strong>{t.name}</strong>
        <span className="astro-about">{t.about}</span>
        <span className="astro-foot"><em>FREE</em><span>{kindOf(t)}<ArrowRight /></span></span>
      </>;
      return t.to
        ? <Button key={t.name} variant="navigation" asChild className="astro-card"><Link to={t.to}>{inner}</Link></Button>
        : <Button key={t.name} variant="navigation" className="astro-card" onClick={() => setOpen(t)}>{inner}</Button>;
    })}</div>
    <p className="orbit-caption orbit-daily-note">Free educational guides · Traditional information and sample timings, not a personal reading or live calculation.</p>
    <Dialog open={!!open} onOpenChange={o => !o && setOpen(null)}>
      <DialogContent>
        {open && <><DialogTitle>{open.name}</DialogTitle><DialogDescription>{open.about}</DialogDescription><ToolBody tool={open} />
          <p className="orbit-caption">Free educational guide · Traditional information, not a personal reading.</p>
          <Button variant="gold" asChild><Link to="/consult" onClick={() => { onSelect("Personalized Astrology"); setOpen(null); }}>Ask Bhaishree personally <ArrowRight /></Link></Button></>}
      </DialogContent>
    </Dialog>
  </section>;
}

const periods = ["Daily", "Weekly", "Monthly", "Yearly"] as const;
const periodLines: Record<(typeof periods)[number], string[]> = {
  Daily: [],
  Weekly: ["This week rewards planning early and finishing what you start.", "Midweek brings a helpful conversation; the weekend favours family.", "Keep spending modest this week and give time to health routines."],
  Monthly: ["This month opens doors through people you already know.", "Work may feel busy in the first half; rest well in the second.", "A good month to start a spiritual practice or learning habit."],
  Yearly: ["2026 is a year of steady growth — build slowly and keep promises.", "Relationships deepen when you lead with patience this year.", "Travel, study and new skills are favoured in the second half."],
};
export function PeriodHoroscope({ sign, signName }: { sign: number; signName: string }) {
  const [p, setP] = useState<(typeof periods)[number]>("Daily");
  return <><div className="orbit-topic-tabs free-period-tabs" role="tablist" aria-label="Horoscope period">{periods.map(x => <Button key={x} role="tab" aria-selected={p === x} variant="celestial" className={p === x ? "orbit-selected" : ""} onClick={() => setP(x)}>{x}</Button>)}</div>
    {p !== "Daily" && <div className="free-result" aria-live="polite"><strong>{signName} · {p} horoscope</strong><p>{periodLines[p][sign % 3]} {periodLines[p][(sign + 1) % 3]}</p></div>}</>;
}

// Approximate key muhurat in IST for each festival (moonrise for Karva Chauth is recalculated locally when available).
export const festivalEvents = [
  { name: "Karva Chauth · Moonrise", iso: "2026-10-29T20:15:00+05:30", mins: 60, note: "Moon darshan and arghya, then break the fast.", moon: true },
  { name: "Dhanteras Puja", iso: "2026-11-06T18:05:00+05:30", mins: 90, note: "Pradosh kaal puja of Dhanvantari, Kubera and Lakshmi." },
  { name: "Narak Chaturdashi · Abhyang Snan", iso: "2026-11-07T05:10:00+05:30", mins: 75, note: "Pre-dawn oil bath and Yama deepam." },
  { name: "Diwali · Lakshmi Puja", iso: "2026-11-08T17:55:00+05:30", mins: 120, note: "Pradosh kaal with Sthir Lagna for Lakshmi–Ganesh puja." },
  { name: "Govardhan Puja", iso: "2026-11-09T06:35:00+05:30", mins: 120, note: "Morning Annakut and Govardhan parikrama." },
  { name: "Bhai Dooj", iso: "2026-11-10T13:10:00+05:30", mins: 135, note: "Afternoon tilak muhurat for brothers." },
  { name: "Chhath Puja · Sandhya Arghya", iso: "2026-11-15T17:25:00+05:30", mins: 30, note: "Evening arghya to the setting Sun." },
  { name: "Dev Uthani Ekadashi", iso: "2026-11-20T06:40:00+05:30", mins: 120, note: "Tulsi vivah and Vishnu prabodhan." },
  { name: "Kartik Purnima", iso: "2026-11-24T05:00:00+05:30", mins: 120, note: "Sacred bath and Dev Deepawali lamps." },
];
type FestivalEvent = (typeof festivalEvents)[number];
const icsStamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
function eventStart(e: FestivalEvent, moonrise?: (d: Date) => Date | undefined) {
  const base = new Date(e.iso);
  if (e.moon && moonrise) { const r = moonrise(new Date(base.getTime() - 6 * 3600000)); if (r && Math.abs(r.getTime() - base.getTime()) < 6 * 3600000) return r; }
  return base;
}
function downloadIcs(e: FestivalEvent, start: Date) {
  const end = new Date(start.getTime() + e.mins * 60000);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Navgrah Orbit//Muhurat//EN", "BEGIN:VEVENT", `UID:${icsStamp(start)}-${e.name.length}@navgrah-orbit`, `DTSTAMP:${icsStamp(new Date())}`, `DTSTART:${icsStamp(start)}`, `DTEND:${icsStamp(end)}`, `SUMMARY:${e.name}`, `DESCRIPTION:${e.note} Approximate muhurat — confirm with Bhaishree.`, "BEGIN:VALARM", "TRIGGER:-PT1H", "ACTION:DISPLAY", `DESCRIPTION:${e.name} in 1 hour`, "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a"); a.href = url; a.download = `${e.name.split(" ·")[0]?.replace(/\s+/g, "-").toLowerCase()}.ics`; a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const googleLink = (e: FestivalEvent, start: Date) => `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.name)}&dates=${icsStamp(start)}/${icsStamp(new Date(start.getTime() + e.mins * 60000))}&details=${encodeURIComponent(e.note)}`;
const when = (d: Date) => d.toLocaleString("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export function FestivalStrip({ moonrise, compact }: { moonrise?: (d: Date) => Date | undefined; compact?: boolean }) {
  const [ready, setReady] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => setReady(true), []);
  const share = async (e: FestivalEvent, start: Date) => {
    const text = `${e.name} — ${when(start)}. ${e.note} (via Navgrah Orbit)`;
    try { if (navigator.share) await navigator.share({ title: e.name, text }); else { await navigator.clipboard.writeText(text); setMsg("Muhurat details copied — paste to share."); } } catch { /* cancelled */ }
  };
  return <section className="orbit-section" aria-labelledby="festival-title"><div className="orbit-section-title"><div><span className="eyebrow">UPCOMING FESTIVALS & MUHURAT</span><h2 id="festival-title">Add to your calendar</h2></div><span className="orbit-caption"><CalendarDays aria-hidden="true" />Reminder 1 hour before</span></div>
    <div className="fest-list">{(compact ? festivalEvents.filter(e => !ready || new Date(e.iso).getTime() > Date.now() - 3600000).slice(0, 3) : festivalEvents).map(e => {
      const start = ready ? eventStart(e, moonrise) : new Date(e.iso);
      return <article key={e.name}><Flower2 aria-hidden="true" /><div><strong>{e.name}</strong><small>{ready ? when(start) : e.iso.slice(0, 10)}{e.moon && " · at your location"}</small>{!compact && <p>{e.note}</p>}</div>
        <div className="fest-actions"><Button variant="gold" size="sm" onClick={() => downloadIcs(e, start)}>{compact ? "Set reminder" : "Add + remind"}</Button>{!compact && <><Button variant="celestial" size="sm" asChild><a href={googleLink(e, start)} target="_blank" rel="noreferrer">Google</a></Button><Button variant="celestial" size="sm" onClick={() => share(e, start)}>Share</Button></>}</div></article>;
    })}</div>
    {compact && <div className="free-more"><Button variant="celestial" asChild><Link to="/calendar">Open Hindu calendar <ArrowRight /></Link></Button></div>}
    {msg && <p className="orbit-caption" role="status">{msg}</p>}
    {!compact && <p className="orbit-caption">"Add + remind" works with iPhone, Android, Outlook and other calendars and sets an alert 1 hour before. Times are approximate (IST); regional observance can differ by a day.</p>}</section>;
}

export type LocalTimes = { sunriseMin: number; sunsetMin: number; rahu: string; yamaganda: string; gulika: string; abhijit: string; brahma: string };
export function BrahminDaily({ onSelect, local }: Props & { local?: LocalTimes | null }) {
  const day = useSpiritualDay();
  const ist = useIstMinutes();
  const [deviceNow, setDeviceNow] = useState<number | null>(null);
  useEffect(() => { const r = () => { const d = new Date(); setDeviceNow(d.getHours() * 60 + d.getMinutes()); }; r(); const t = window.setInterval(r, 60000); return () => window.clearInterval(t); }, []);
  const now = local ? deviceNow : ist;
  const wd = local ? new Date().getDay() : day ? (day.index + 4) % 7 : 0;
  const sunrise = local?.sunriseMin ?? 6 * 60 + 30, sunset = local?.sunsetMin ?? 17 * 60 + 50, slot = (sunset - sunrise) / 8, horaLen = (sunset - sunrise) / 12;
  const chog = Array.from({ length: 8 }, (_, i) => ({ name: choghadiyaCycle[((choghadiyaStart[wd] ?? 0) + i) % 7] ?? "", from: sunrise + i * slot, to: sunrise + (i + 1) * slot }));
  const horas = Array.from({ length: 12 }, (_, i) => ({ lord: horaOrder[((horaStart[wd] ?? 0) + i) % 7] ?? "", from: sunrise + i * horaLen, to: sunrise + (i + 1) * horaLen }));
  const active = (f: number, t: number) => now !== null && now >= f && now < t;
  return <section className="orbit-section" aria-labelledby="pandit-title">
    <div className="orbit-section-title"><div><span className="eyebrow">PANDIT'S DAILY DESK</span><h2 id="pandit-title">Muhurat, Choghadiya & Hora</h2></div><span className="orbit-caption"><Sun aria-hidden="true" />{weekdays[wd]}</span></div>
    <div className="free-kaal">{[{ l: "Rahu Kaal", v: local?.rahu ?? rahu[wd] }, { l: "Yamaganda", v: local?.yamaganda ?? yamaganda[wd] }, { l: "Gulika Kaal", v: local?.gulika ?? gulika[wd] }, { l: "Abhijit Muhurat", v: local?.abhijit ?? "11:47 AM – 12:33 PM" }, { l: "Brahma Muhurat", v: local?.brahma ?? "4:54 – 5:42 AM" }].map(k => <article key={k.l} className={k.l.includes("Muhurat") ? "free-good" : ""}><ShieldAlert aria-hidden="true" /><small>{k.l}</small><strong>{k.v}</strong></article>)}</div>
    <h3 className="free-sub">Day Choghadiya</h3>
    <div className="free-chog">{chog.map((c, i) => <div key={i} className={`${goodChoghadiya.includes(c.name) ? "free-good" : "free-avoid"}${active(c.from, c.to) ? " free-now" : ""}`}><strong>{c.name}</strong><small>{fmt(c.from)} – {fmt(c.to)}</small>{active(c.from, c.to) && <em>NOW</em>}</div>)}</div>
    <h3 className="free-sub">Planetary Hora</h3>
    <div className="free-chog free-hora">{horas.map((h, i) => <div key={i} className={active(h.from, h.to) ? "free-now" : ""}><strong>{h.lord}</strong><small>{fmt(h.from)}</small>{active(h.from, h.to) && <em>NOW</em>}</div>)}</div>
    <h3 className="free-sub">Shubh Muhurat · Nov – Dec 2026</h3>
    <div className="free-muhurat">{muhurats.map(({ name, icon: Icon, dates }) => <article key={name}><Icon aria-hidden="true" /><div><strong>{name}</strong><small>{dates}</small></div><Button variant="celestial" size="sm" asChild><Link to="/consult" onClick={() => onSelect("Personalized Astrology")}>Confirm</Link></Button></article>)}</div>
    <div className="free-result"><strong>Today's vrat & puja</strong><p>{vratByDay[wd]}</p></div>
    <p className="orbit-caption">{local ? "Calculated from sunrise and sunset at your location." : "Approximate times for an Indian sunrise of 6:30 AM."} Confirm exact local muhurat with Bhaishree before any sanskar.</p>
  </section>;
}

// Approximate Hindu calendar observances (IST, 2026–27). Sample table, not live Panchang calculation.
const hinduDays: Record<string, string[]> = {
  "2026-10-20": ["Dussehra"], "2026-10-26": ["Papankusha Ekadashi"], "2026-10-28": ["Pradosh Vrat"], "2026-10-29": ["Karva Chauth"],
  "2026-10-25": ["Sharad Purnima"], "2026-11-02": ["Ahoi Ashtami"], "2026-11-05": ["Rama Ekadashi"], "2026-11-06": ["Dhanteras"], "2026-11-07": ["Narak Chaturdashi"],
  "2026-11-08": ["Diwali · Lakshmi Puja", "Amavasya"], "2026-11-09": ["Govardhan Puja"], "2026-11-10": ["Bhai Dooj"], "2026-11-15": ["Chhath Puja"],
  "2026-11-20": ["Dev Uthani Ekadashi"], "2026-11-24": ["Kartik Purnima", "Dev Deepawali"], "2026-12-05": ["Utpanna Ekadashi"], "2026-12-08": ["Amavasya"],
  "2026-12-16": ["Dhanu Sankranti"], "2026-12-20": ["Mokshada Ekadashi · Gita Jayanti"], "2026-12-23": ["Margashirsha Purnima"],
  "2027-01-04": ["Saphala Ekadashi"], "2027-01-07": ["Amavasya"], "2027-01-14": ["Makar Sankranti"], "2027-01-19": ["Putrada Ekadashi"], "2027-01-22": ["Paush Purnima"],
};
const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const ymd = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
export function HinduCalendar() {
  const [today, setToday] = useState<string | null>(null);
  const [view, setView] = useState({ y: 2026, m: 9 });
  const [sel, setSel] = useState<string | null>(null);
  useEffect(() => {
    const t = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
    const [y, m] = t.split("-").map(Number);
    setToday(t); setSel(t); setView({ y: y!, m: m! - 1 });
  }, []);
  const first = new Date(view.y, view.m, 1).getDay();
  const days = new Date(view.y, view.m + 1, 0).getDate();
  const move = (n: number) => setView(v => { const d = new Date(v.y, v.m + n, 1); return { y: d.getFullYear(), m: d.getMonth() }; });
  const title = new Date(view.y, view.m, 1).toLocaleString("en-IN", { month: "long", year: "numeric" });
  const monthEvents = Object.entries(hinduDays).filter(([k]) => k.startsWith(ymd(view.y, view.m, 1).slice(0, 7))).sort();
  return <section className="orbit-section hcal" aria-labelledby="hcal-title">
    <div className="hcal-head"><Button variant="celestial" size="sm" onClick={() => move(-1)} aria-label="Previous month">‹</Button><h2 id="hcal-title">{title}</h2><Button variant="celestial" size="sm" onClick={() => move(1)} aria-label="Next month">›</Button></div>
    <div className="hcal-grid" role="grid">
      {weekDays.map(w => <span key={w} className="hcal-wd">{w}</span>)}
      {Array.from({ length: first }, (_, i) => <span key={`b${i}`} />)}
      {Array.from({ length: days }, (_, i) => { const k = ymd(view.y, view.m, i + 1); const ev = hinduDays[k];
        return <button key={k} type="button" className={`hcal-day${k === today ? " hcal-today" : ""}${ev ? " hcal-event" : ""}${k === sel ? " hcal-sel" : ""}`} onClick={() => setSel(k)} aria-label={`${k}${ev ? `: ${ev.join(", ")}` : ""}${k === today ? " (today)" : ""}`}>{i + 1}{ev && <i aria-hidden="true" />}</button>; })}
    </div>
    {sel && <div className="free-result" aria-live="polite"><strong>{new Date(sel + "T12:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}{sel === today && " · Today"}</strong><p>{hinduDays[sel]?.join(" · ") ?? "No major observance listed."}</p></div>}
    <div className="fest-list">{monthEvents.map(([k, v]) => <article key={k}><Flower2 aria-hidden="true" /><div><strong>{v.join(" · ")}</strong><small>{new Date(k + "T12:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</small></div></article>)}</div>
    <p className="orbit-caption">Dates are approximate (IST) from a sample table; regional observance can differ by a day.</p>
  </section>;
}
