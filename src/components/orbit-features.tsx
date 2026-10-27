import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Upload, X, Hand, ScanFace, Orbit, Compass, Check, ShieldCheck, Sparkles, House, BriefcaseBusiness, Heart, GraduationCap, ChevronDown, Sun, Flower2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PeriodHoroscope } from "@/components/orbit-free";
import vastu from "@/assets/vastu.jpg";

type BookingProps = { onSelect: (service: string) => void };
const pathways = [
  { title: "Your Kundli", sub: "Birth charts · Dashas · Compatibility", to: "/kundli", icon: Orbit },
  { title: "Palm reading", sub: "Palm lines · Mounts · Expert guidance", to: "/palm-reading", icon: Hand },
  { title: "Face reading", sub: "Traditional study · Expert consultation", to: "/face-reading", icon: ScanFace },
  { title: "Vastu Shastra", sub: "Home · Workplace · Eight directions", to: "/vastu", icon: Compass },
] as const;
const signs = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const signGlyphs = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
const reflections = ["Make room for a thoughtful first step. Patience can be as powerful as momentum.", "Return to the routines that help you feel grounded. Keep your priorities simple.", "Give an important conversation your full attention. Listen before deciding.", "A quieter pace offers space to reflect. Spend time with people who feel like home.", "Let your creativity lead, without rushing recognition. Share something meaningful.", "Choose one useful task rather than many unfinished ones. Leave space for rest.", "Consider both sides, then honor your own needs. Seek balance in your commitments.", "Reflect on what you are ready to release. Give yourself time before a big change.", "Explore a fresh perspective. Curiosity does not require an immediate commitment.", "Celebrate steady progress. A sustainable plan matters more than a perfect one.", "Reconnect with a shared idea. Make space for a perspective different from yours.", "Notice what inspires you. Bring a little creativity into an ordinary moment."];
const zodiacDetails = [
  ["Lead with warmth rather than urgency.", "A clear first step can move a stalled task forward.", "Balance an energetic start with a quiet pause."],
  ["Small gestures may feel more meaningful than grand promises.", "Review the details before committing your resources.", "Make time for a familiar, grounding routine."],
  ["An honest conversation may bring a fresh perspective.", "Write down your ideas before choosing a direction.", "Give yourself a break from constant notifications."],
  ["Share what you need instead of expecting others to guess.", "A supportive collaboration may help you find your rhythm.", "Protect a little time for rest and home comforts."],
  ["Let someone else share the spotlight today.", "Bring creativity to a task that has become routine.", "Choose an activity that feels joyful, not competitive."],
  ["Kindness matters more than finding the perfect words.", "Finishing one detail may be more useful than starting five tasks.", "Leave room in your schedule to unwind."],
  ["A balanced conversation may ease a small misunderstanding.", "Consider both viewpoints, then make a clear decision.", "Create a calm corner away from competing demands."],
  ["Allow trust to grow through patient, open communication.", "Focused work may suit you better than multitasking.", "Take a pause before reacting to an intense feeling."],
  ["Curiosity can make a familiar relationship feel fresh.", "Explore a new idea without rushing into a commitment.", "A change of scenery may refresh your perspective."],
  ["Make space for connection alongside responsibilities.", "Steady progress may matter more than immediate recognition.", "Rest is part of a sustainable routine."],
  ["Listen with openness to a viewpoint different from yours.", "A shared idea may benefit from a practical next step.", "Balance social energy with time to yourself."],
  ["Express your feelings gently and clearly.", "Give a creative idea a simple, realistic structure.", "A quiet moment may help you reconnect with your priorities."],
];
const dailyOutlooks = ["Today favors a thoughtful beginning. Let intention guide your next step.", "Today's theme is connection. A little patience may open a useful conversation.", "Today invites a slower, clearer approach. Focus on what matters most.", "A fresh perspective may make today's familiar tasks feel lighter.", "Today favors steady effort. Give small, meaningful progress your attention.", "Make room for reflection today before deciding what comes next.", "Today's theme is balance. Keep your expectations gentle and your plans flexible."];
function useSpiritualDay() {
  const [day, setDay] = useState<{ label: string; index: number } | null>(null);
  useEffect(() => {
    const refresh = () => {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
      const part = (type: string) => Number(parts.find(p => p.type === type)?.value ?? 0);
      setDay({ label: new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "long", year: "numeric" }).format(now), index: Math.floor(Date.UTC(part("year"), part("month") - 1, part("day")) / 86400000) });
    };
    refresh();
    const timer = window.setInterval(refresh, 60000);
    return () => window.clearInterval(timer);
  }, []);
  return day;
}
const mantras = [
  { title: "Ganesha prayer", theme: "A thoughtful beginning", source: "Traditional Ganesha prayer", verse: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥", transliteration: "Vakratunda Mahakaya Suryakoti Samaprabha, Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada.", meaning: "O Lord with a curved trunk and mighty form, radiant like millions of suns, may all my endeavors be free from obstacles, always.", hindi: "हे वक्र सूँड वाले, विशाल शरीर वाले और करोड़ों सूर्यों के समान तेजस्वी देव, मेरे सभी कार्य सदा निर्विघ्न करें।", reflection: "Begin with clarity, humility and a sincere intention." },
  { title: "Gayatri mantra", theme: "Light & wisdom", source: "Rigveda 3.62.10 · With the traditional opening invocation", verse: "ॐ भूर्भुवः स्वः ।\nतत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥", transliteration: "Om Bhur Bhuvah Svah, Tat Savitur Varenyam Bhargo Devasya Dhimahi, Dhiyo Yo Nah Prachodayat.", meaning: "We meditate upon the revered radiance of Savitr, the divine source of light. May that light inspire and guide our understanding.", hindi: "हम सविता देव के वरणीय दिव्य तेज का ध्यान करते हैं। वह प्रकाश हमारी बुद्धि को प्रेरित और प्रकाशित करे।", reflection: "Let your next decision be guided by understanding, not haste." },
  { title: "Karma yoga shloka", theme: "Purposeful action", source: "Bhagavad Gita 2.47", verse: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥", transliteration: "Karmany Evadhikaras Te Ma Phaleshu Kadachana, Ma Karma-phala-hetur Bhur Ma Te Sango 'stv Akarmani.", meaning: "Your responsibility is to act, not to control the fruits of action. Do not make the results your only motive, and do not become attached to inaction.", hindi: "तुम्हारा अधिकार कर्म करने में है, उसके फलों में कभी नहीं। कर्मफल ही तुम्हारा उद्देश्य न बने और अकर्मण्यता में भी तुम्हारी आसक्ति न हो।", reflection: "Give your effort fully; hold the outcome lightly." },
];
export function DailyMantras() {
  const day = useSpiritualDay();
  const [open, setOpen] = useState<string | null>(null);
  const featured = (day?.index ?? 0) % mantras.length;
  const ordered = [...mantras.slice(featured), ...mantras.slice(0, featured)];
  return <section className="orbit-section orbit-mantras" aria-labelledby="daily-mantra-title">
    <div className="orbit-section-title"><div><span className="eyebrow">SANSKRIT WISDOM</span><h2 id="daily-mantra-title">Today's mantra & shloka</h2></div><span className="orbit-caption">A moment of devotion</span></div>
    <div className="orbit-mantra-grid">{ordered.map((m, i) => {
      const expanded = open === m.title;
      const id = `mantra-meaning-${mantras.indexOf(m)}`;
      return <article className="orbit-mantra" key={m.title}>
        <div className="orbit-mantra-top"><Flower2 aria-hidden="true" /><span>{i === 0 ? "TODAY'S MANTRA" : m.theme}</span></div>
        <h3>{m.title}</h3><p className="orbit-sanskrit" lang="sa">{m.verse}</p><small className="orbit-mantra-source">{m.source}</small>
        <Button variant="celestial" aria-expanded={expanded} aria-controls={id} aria-label={`${expanded ? "Hide" : "Read"} ${m.title} meaning`} onClick={() => setOpen(expanded ? null : m.title)}>{expanded ? "Hide meaning" : "Read meaning"}<ChevronDown className={expanded ? "orbit-chevron-open" : ""} /></Button>
        <div id={id} className="orbit-mantra-meaning" hidden={!expanded}><span className="eyebrow">PRONUNCIATION</span><p>{m.transliteration}</p><span className="eyebrow">MEANING · ENGLISH</span><p>{m.meaning}</p><span className="eyebrow">अर्थ · हिन्दी</span><p lang="hi">{m.hindi}</p><p className="orbit-mantra-reflection">{m.reflection}</p></div>
      </article>;
    })}</div>
  </section>;
}
export function Discovery({ onSelect, part = "all" }: BookingProps & { part?: "all" | "explore" | "rest" }) {
  const [sign, setSign] = useState(0);
  const day = useSpiritualDay();
  return <>
    {part !== "rest" && <section className="orbit-section">
      <div className="orbit-section-title"><div><span className="eyebrow">EXPLORE YOUR ORBIT</span><h2>A little clarity, in every direction</h2></div></div>
      <div className="orbit-pathways">{pathways.map(({ title, sub, to, icon: Icon }) => <Button variant="navigation" asChild key={to}><Link to={to}><span className="orbit-path-icon"><Icon /></span><strong>{title}</strong><small>{sub}</small><ArrowRight /></Link></Button>)}</div>
    </section>}
    {part !== "explore" && <><section className="orbit-section orbit-horoscope">
      <div className="orbit-section-title"><div><span className="eyebrow">YOUR DAILY HOROSCOPE</span><h2>Today's zodiac predictions</h2></div><span className="orbit-caption"><Sun aria-hidden="true" />{day ? `${day.label} · IST` : "Today · IST"}</span></div>
      <div className="orbit-signs" role="group" aria-label="Zodiac sign">{signs.map((s, i) => <Button key={s} variant="navigation" aria-label={s} aria-pressed={sign === i} onClick={() => setSign(i)} className={sign === i ? "orbit-selected" : ""}><span aria-hidden="true">{signGlyphs[i]}</span>{s}</Button>)}</div>
      <PeriodHoroscope sign={sign} signName={signs[sign] ?? ""} />
      <div className="orbit-reflection" aria-live="polite"><span className="orbit-zodiac-glyph" aria-hidden="true">{signGlyphs[sign]}</span><div><h3>{signs[sign]} · Today</h3><p>{dailyOutlooks[((day?.index ?? 0) + sign) % dailyOutlooks.length]} {reflections[sign]}</p></div><Button variant="celestial" asChild><Link to="/consult" onClick={() => onSelect("Personalized Astrology")}>Personal guidance <ArrowRight /></Link></Button></div>
      <div className="orbit-mind"><h3>What's on your mind today?</h3><p>Pick what is weighing on you and ask Bhaishree for guidance on {signs[sign]}'s path.</p><div className="orbit-mind-chips">{[{ label: "Love & marriage", icon: Heart }, { label: "Career & money", icon: BriefcaseBusiness }, { label: "Health & peace", icon: Flower2 }, { label: "Education", icon: GraduationCap }, { label: "Home & Vastu", icon: House }, { label: "Something else", icon: Sparkles }].map(({ label, icon: Icon }) => <Button key={label} variant="celestial" size="sm" asChild><Link to="/consult" onClick={() => onSelect("Personalized Astrology")}><Icon aria-hidden="true" />{label}</Link></Button>)}</div></div>
      <p className="orbit-caption orbit-daily-note">Sample daily horoscope · Rotating editorial guidance for entertainment, not live planetary calculations or a personalized forecast.</p>
    </section>
    <DailyMantras />
    <section className="orbit-section"><div className="orbit-section-title"><div><span className="eyebrow">WHAT'S ON YOUR MIND?</span><h2>Guidance for life's turning points</h2></div></div><div className="orbit-concerns">{[{name:"Career & business",icon:BriefcaseBusiness},{name:"Love & marriage",icon:Heart},{name:"Family & home",icon:House},{name:"Education & growth",icon:GraduationCap}].map(({name,icon:Icon}) => <Button key={name} variant="celestial" asChild><Link to="/consult" onClick={() => onSelect("Personalized Astrology")}><Icon />{name}<ArrowRight /></Link></Button>)}</div></section></>}
  </>;
}

export function ExploreLinks() {
  return <div className="orbit-explore-links">{pathways.map(({title,to,icon:Icon}) => <Button key={to} variant="celestial" asChild><Link to={to}><Icon />{title}<ArrowRight /></Link></Button>)}</div>;
}
function BookExpert({ service, onSelect }: BookingProps & { service: string }) {
  return <div className="orbit-book-expert"><div><span className="eyebrow">WITH BHAISHREE</span><h3>Take the next step, thoughtfully</h3><p>Discuss your questions with Shastri Shri Manojbhai Shukal.</p></div><Button variant="gold" asChild><Link to="/consult" onClick={() => onSelect(service)}>Choose a consultation <ArrowRight /></Link></Button><small>Demo request only · No payment or confirmed appointment</small></div>;
}
const palmTopics = [
  ["Heart line", "Traditionally explored in conversations about emotional expression and relationships. Its appearance cannot determine your romantic future."],
  ["Head line", "Used in traditional palmistry to discuss thought and decision-making. It is not a measure of intelligence."],
  ["Life line", "A traditional focus for discussions of vitality and life patterns. Its length does not predict lifespan or health."],
  ["Fate line", "Traditionally associated with work and life direction. Many people have a faint or absent fate line."],
  ["Mounts & hand shape", "The mounts of Venus, Jupiter, Saturn, Sun, Mercury, Moon and Mars form part of a traditional hand-reading discussion."],
];
const faceTopics = [
  ["Forehead", "An area considered in traditional Samudrika Shastra. Appearance cannot establish intelligence or ability."],
  ["Eyes & eyebrows", "Discussed in traditional face-reading traditions, not reliable indicators of character or trustworthiness."],
  ["Nose & mid-face", "An element of traditional symbolic interpretation. It cannot predict prosperity or financial outcomes."],
  ["Lips & chin", "Part of the traditional visual study of the face. It cannot determine personality or relationship compatibility."],
  ["Overall features", "A respectful cultural discussion of Samudrika Shastra, without scoring attractiveness, character or health."],
];
export function ReadingExperience({ kind, onSelect }: BookingProps & { kind: "palm" | "face" }) {
  const isPalm = kind === "palm";
  const [topic, setTopic] = useState(0);
  const [hand, setHand] = useState("Right hand");
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  const topics = isPalm ? palmTopics : faceTopics;
  const Icon = isPalm ? Hand : ScanFace;
  return <div className="orbit-detail">
    <header className="orbit-detail-intro"><span className="eyebrow">{isPalm ? "HASTA SAMUDRIKA" : "SAMUDRIKA SHASTRA"}</span><h1>{isPalm ? "The stories in your hands" : "A traditional perspective on face reading"}</h1><p>{isPalm ? "Explore the language of palmistry, then bring your questions to Bhaishree." : "Discover the cultural tradition of face reading through a respectful, expert-led conversation."}</p></header>
    <div className="orbit-reading-layout"><section className="orbit-photo-tool"><div className="orbit-tool-heading"><Icon /><h2>{isPalm ? "Your palm photograph" : "Your face photograph"}</h2></div>
      {isPalm && <div className="orbit-segments" aria-label="Choose hand">{["Right hand", "Left hand"].map(h => <Button variant="navigation" key={h} aria-pressed={hand === h} className={hand === h ? "orbit-selected" : ""} onClick={() => { setHand(h); setPreview(null); }}>{h}</Button>)}</div>}
      <div className="orbit-photo-preview">{preview ? <img src={preview} alt={isPalm ? `${hand} preview` : "Your selected face photograph"} /> : <><Icon /><span>{isPalm ? hand : "Front-facing portrait"}</span></>}</div>
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" aria-label={`Upload ${kind} photograph`} hidden onChange={e => { const file = e.target.files?.[0]; if (!file) return; if (!["image/jpeg","image/png","image/webp"].includes(file.type) || file.size > 10 * 1024 * 1024) { setError("Choose a JPG, PNG or WebP image under 10 MB."); e.target.value = ""; return; } setError(""); setPreview(URL.createObjectURL(file)); e.target.value = ""; }} />
      <div className="orbit-upload-actions"><Button variant="gold" onClick={() => fileRef.current?.click()}><Upload />{preview ? "Replace photograph" : "Choose photograph"}</Button>{preview && <Button variant="celestial" size="icon" aria-label="Remove photograph" onClick={() => setPreview(null)}><X /></Button>}</div>
      {error && <p role="alert">{error}</p>}<p className="orbit-caption"><ShieldCheck />Local preview only. Your photo is not sent, stored or analyzed.</p>
    </section><section className="orbit-reading-guidance"><h2>A considered reading</h2><p>{isPalm ? "Use even lighting, include your wrist and fingertips, and avoid filters. Keep your palm relaxed and open." : "Use a photograph of yourself, with even lighting and a relaxed expression. Avoid filters and include your full face."}</p><div className="orbit-topic-tabs" role="group" aria-label="Reading topics">{topics.map(([name],i) => <Button variant="celestial" key={name} onClick={() => setTopic(i)} aria-pressed={i === topic} className={i === topic ? "orbit-selected" : ""}>{name}</Button>)}</div><div className="orbit-topic-copy"><span className="eyebrow">TRADITIONAL INTERPRETATION</span><h3>{topics[topic]?.[0]}</h3><p>{topics[topic]?.[1]}</p></div><ul className="orbit-checklist"><li><Check />Bring a clear question to your consultation.</li><li><Check />Share photographs only with your consent.</li><li><Check />No medical diagnosis or guaranteed predictions.</li></ul></section></div>
    <p className="orbit-disclaimer">Palmistry and face reading are traditional interpretive practices, not scientifically validated assessments of personality, health or the future.</p><BookExpert service={isPalm ? "Palmistry Reading" : "Face Reading"} onSelect={onSelect} />
  </div>;
}

const divisions = [
  ["D1", "Rashi / Lagna", "The main birth chart and twelve houses."], ["D2", "Hora", "Traditional study of resources and wealth."], ["D3", "Drekkana", "Siblings, courage and effort."], ["D4", "Chaturthamsha", "Home, property and foundations."], ["D7", "Saptamsha", "Family and children in traditional interpretation."], ["D9", "Navamsha", "Partnership, dharma and planetary dignity."], ["D10", "Dashamsha", "Career and public responsibilities."], ["D12", "Dwadashamsha", "Parents and ancestry."], ["D16", "Shodashamsha", "Comforts and vehicles."], ["D20", "Vimshamsha", "Spiritual practice."], ["D24", "Chaturvimshamsha", "Learning and education."], ["D27", "Bhamsha", "Strengths and challenges."], ["D30", "Trimshamsha", "Traditional study of difficulties."], ["D40", "Khavedamsha", "Maternal heritage."], ["D45", "Akshavedamsha", "Paternal heritage and character traditions."], ["D60", "Shashtiamsha", "Fine-grained traditional interpretation; extremely time-sensitive."],
];
const planets = [["Sun","Leo","12° 18′","5"],["Moon","Taurus","08° 42′","2"],["Mars","Gemini","21° 05′","3"],["Mercury","Virgo","15° 36′","6"],["Jupiter","Cancer","04° 11′","4"],["Venus","Libra","19° 24′","7"],["Saturn","Aquarius","26° 03′","11"],["Rahu","Pisces","10° 15′","12"],["Ketu","Virgo","10° 15′","6"]];
function SampleChart({ style, division }: { style: string; division: string }) {
  if (style !== "North Indian") return <div className={`orbit-chart-grid ${style === "East Indian" ? "orbit-east-chart" : ""}`} aria-label={`${style} sample chart`}>
    {["Pisces", "Aries", "Taurus · Mo", "Gemini · Ma", "Aquarius · Sa", "", "", "Cancer · Ju", "Capricorn", "", "", "Leo · Su", "Sagittarius", "Scorpio", "Libra · Ve", "Virgo · Me Ke"].map((s,i) => <div key={i}>{s}</div>)}<span className="orbit-chart-center">{division}<small>Illustrative only</small></span>
  </div>;
  return <svg className="orbit-chart" viewBox="0 0 400 400" role="img" aria-label="North Indian illustrative chart"><path d="M10 10H390V390H10Z M10 10L390 390 M390 10L10 390 M200 10L390 200L200 390L10 200Z" />{[[200,82,"1 · Asc"],[105,45,"2 · Mo"],[48,110,"3 · Ma"],[83,202,"4 · Ju"],[48,300,"5 · Su"],[110,355,"6 · Me Ke"],[200,319,"7 · Ve"],[300,355,"8"],[355,300,"9"],[319,200,"10"],[355,108,"11 · Sa"],[300,45,"12 · Ra"]].map(([x,y,label]) => <text key={label} x={x} y={y} textAnchor="middle">{label}</text>)}<text x="200" y="202" textAnchor="middle">{division} · SAMPLE</text></svg>;
}
export function KundliExperience({ onSelect }: BookingProps) {
  const [loaded, setLoaded] = useState(false);
  const [division, setDivision] = useState("D1");
  const [style, setStyle] = useState("North Indian");
  const [tab, setTab] = useState("Charts");
  const active = divisions.find(d => d[0] === division);
  return <div className="orbit-detail"><header className="orbit-detail-intro"><span className="eyebrow">YOUR CELESTIAL BLUEPRINT</span><h1>Kundli & birth charts</h1><p>Explore the Vedic chart tradition, planetary positions, dashas and relationship matching.</p></header>
    <form className="orbit-birth-form" onSubmit={e => { e.preventDefault(); setLoaded(true); }}><h2>Birth details</h2><div className="orbit-form-grid"><label>Name<input placeholder="Your name" required maxLength={80} /></label><label>Date of birth<input type="date" required /></label><label>Time of birth<input type="time" required /></label><label>Birthplace<input placeholder="City, country" required /></label><label>Time zone<select defaultValue="Asia/Kolkata"><option value="Asia/Kolkata">IST · UTC +05:30</option><option value="UTC">UTC · +00:00</option></select></label><label>Chart tradition<select><option>Lahiri ayanamsha · Vedic</option></select></label></div><Button variant="gold" type="submit"><Orbit />Explore sample Kundli</Button><p className="orbit-caption">Birth details stay on this page. Charts below are fixed examples, not calculated from your birth details.</p></form>
    {!loaded ? <div className="orbit-sample-invitation"><Sparkles /><div><h3>Get to know your chart</h3><p>Sixteen divisional chart types, three layouts and a guide to reading the basics.</p></div><Button variant="celestial" onClick={() => setLoaded(true)}>Open sample chart <ArrowRight /></Button></div> : <section className="orbit-section"><div className="orbit-section-title"><h2>Sample Kundli explorer</h2><span className="orbit-caption">Illustrative data · Not personalized</span></div><div className="orbit-segments" role="group" aria-label="Kundli sections">{["Charts","Planets","Dashas","Matching","Dosha guide"].map(t => <Button key={t} variant="navigation" className={t === tab ? "orbit-selected" : ""} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</Button>)}</div>
    {tab === "Charts" && <div className="orbit-kundli-layout"><div><div className="orbit-chart-controls"><label>Chart type<select aria-label="Divisional chart" value={division} onChange={e=>setDivision(e.target.value)}>{divisions.map(([code,name])=><option key={code} value={code}>{code} · {name}</option>)}</select></label><label>Layout<select aria-label="Chart layout" value={style} onChange={e=>setStyle(e.target.value)}>{["North Indian","South Indian","East Indian"].map(s=><option key={s}>{s}</option>)}</select></label></div><SampleChart style={style} division={division} /><p className="orbit-caption">Layout study only. Planet labels remain the same illustrative D1 placements across divisional selections.</p></div><div className="orbit-chart-explanation"><span className="eyebrow">{division} CHART GUIDE</span><h3>{active?.[1]}</h3><p>{active?.[2]}</p><h3>Also in a complete reading</h3><ul className="orbit-checklist"><li><Check />Lagna, Moon chart & Bhava Chalit</li><li><Check />Planetary dignity, aspects & conjunctions</li><li><Check />Vimshottari dasha & current transits</li><li><Check />Yogas and an expert's contextual interpretation</li></ul><p>Accurate calculation requires birth coordinates, time-zone history and an astronomical ephemeris. This explorer does not calculate these.</p></div></div>}
    {tab === "Planets" && <div className="orbit-table-wrap"><table><caption>Example planetary positions · No birth calculation</caption><thead><tr><th>Planet</th><th>Sign</th><th>Degree</th><th>House</th></tr></thead><tbody>{planets.map(p=><tr key={p[0]}>{p.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table></div>}
    {tab === "Dashas" && <div className="orbit-topic-copy"><h3>Vimshottari dasha</h3><p>A traditional 120-year planetary-period system based on the Moon's birth nakshatra. Mahadasha, Antardasha and Pratyantardasha are interpreted together.</p><div className="orbit-dasha-list">{[["Ketu","7 years"],["Venus","20 years"],["Sun","6 years"],["Moon","10 years"],["Mars","7 years"],["Rahu","18 years"],["Jupiter","16 years"],["Saturn","19 years"],["Mercury","17 years"]].map(([p,y])=><div key={p}><strong>{p}</strong><span>{y}</span></div>)}</div><p>No personal dasha dates are calculated here.</p></div>}
    {tab === "Matching" && <div className="orbit-topic-copy"><h3>Ashtakoota compatibility</h3><p>Traditional Gun Milan considers eight factors with a total of 36 points. A score is not a guarantee of relationship success.</p><div className="orbit-dasha-list">{["Varna · 1","Vashya · 2","Tara · 3","Yoni · 4","Graha Maitri · 5","Gana · 6","Bhakoot · 7","Nadi · 8"].map(v=><div key={v}>{v}</div>)}</div><p>A full consultation considers both charts alongside communication, consent and shared values. No compatibility score is generated in this sample.</p></div>}
    {tab === "Dosha guide" && <div className="orbit-info-grid">{[["Mangal considerations","Mars placements are assessed in context with both charts; a placement alone is not a verdict."],["Kaal Sarp traditions","Definitions vary across traditions. Expert interpretation is essential; avoid fear-based conclusions."],["Sade Sati","A Saturn transit period traditionally studied relative to the natal Moon. It does not guarantee hardship."],["Yogas & remedies","Discuss symbolic traditions and optional spiritual practices without guarantees or pressure to purchase."]].map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>}
    </section>}<BookExpert service="Kundli & Birth Chart Consultation" onSelect={onSelect} /></div>;
}

const vastuTopics = [
  { name:"Home", icon:House, title:"A home that feels balanced", text:"Explore entrance placement, room use, light and circulation with a traditional Vastu lens.", items:["Main entrance & foyer","Living and dining rooms","Kitchen & cooking orientation","Bedrooms & restful spaces","Pooja room & quiet corners","Bathrooms, stairs & storage"] },
  { name:"Office", icon:BriefcaseBusiness, title:"A thoughtful workspace", text:"Review the plan while prioritizing comfort, accessibility and a practical working environment.", items:["Reception & entrance","Workstations & seating","Cabins & meeting rooms","Accounts & document storage","Light, airflow & circulation","Retail counters & customer movement"] },
  { name:"Plot & construction", icon:Compass, title:"Before you build", text:"Bring your site plan to a qualified professional. Traditional guidance should complement engineering, not replace it.", items:["Plot shape & road access","Site orientation","Brahmasthan & circulation","Building footprint","Water tanks & drainage","Staircases & service areas"] },
  { name:"Remedies", icon:Sparkles, title:"Practical changes, without fear", text:"Start with usable, safe spaces. Optional traditional practices should never promise guaranteed outcomes.", items:["Declutter pathways","Improve daylight safely","Review furniture placement","Create a quiet prayer space","Check ventilation & maintenance","Discuss non-demolition options"] },
];
const directions = [
  ["NW","Northwest","Traditionally associated with movement and guest spaces."],["N","North","Often discussed in relation to entrances and workspaces."],["NE","Northeast","Traditionally considered for quiet reflection or a prayer area."],["W","West","Discussed for storage and room planning in context."],["C","Brahmasthan","The central zone; consider clear and comfortable circulation."],["E","East","Associated with morning light and open, welcoming spaces."],["SW","Southwest","Traditionally considered for a main bedroom and stability."],["S","South","Assess shading, room use and circulation within the full plan."],["SE","Southeast","Traditionally associated with fire and kitchen placement."],
];
export function VastuExperience({ onSelect }: BookingProps) {
  const [topic,setTopic]=useState(0);
  const [direction,setDirection]=useState(2);
  const [rooms,setRooms]=useState<Record<string,string>>({});
  const [checked,setChecked]=useState<string[]>([]);
  const current=vastuTopics[topic];
  if (!current) return null;
  return <div className="orbit-detail"><header className="orbit-vastu-intro"><img src={vastu} alt="Bright home interior with greenery" /><div><span className="eyebrow">VEDIC VASTU SHASTRA</span><h1>Find harmony in your space</h1><p>A considered approach to your home, workspace and the directions around you.</p></div></header><div className="orbit-segments" role="group" aria-label="Vastu topics">{vastuTopics.map(({name,icon:Icon},i)=><Button key={name} variant="navigation" className={topic===i?"orbit-selected":""} aria-pressed={topic===i} onClick={()=>{setTopic(i);setChecked([]);}}><Icon />{name}</Button>)}</div>
    <section className="orbit-section"><div className="orbit-section-title"><h2>{current.title}</h2></div><p>{current.text}</p><div className="orbit-info-grid">{current.items.map(item=><article key={item}><Compass /><h3>{item}</h3><p>Include this area in your floor-plan discussion with Bhaishree.</p></article>)}</div></section>
    <section className="orbit-section"><div className="orbit-section-title"><div><span className="eyebrow">DIRECTION EXPLORER</span><h2>Every space has an orientation</h2></div><span className="orbit-caption">Manual planning guide · Not a device compass</span></div><div className="orbit-vastu-layout"><div className="orbit-direction-grid" aria-label="Vastu directions">{directions.map(([code,name],i)=><Button key={code} variant="navigation" className={direction===i?"orbit-selected":""} aria-pressed={direction===i} onClick={()=>setDirection(i)}><span>{code === "C" ? <Compass /> : code}</span><small>{name}</small>{rooms[code ?? ""] && <em>{rooms[code ?? ""]}</em>}</Button>)}</div><div className="orbit-topic-copy"><span className="eyebrow">{directions[direction]?.[0]} ZONE</span><h3>{directions[direction]?.[1]}</h3><p>{directions[direction]?.[2]}</p><label className="orbit-room-select">What's in this part of your space?<select aria-label="Room in selected direction" value={rooms[directions[direction]?.[0] ?? ""] ?? ""} onChange={e=>setRooms({...rooms,[directions[direction]?.[0] ?? ""]:e.target.value})}><option value="">Choose a room</option>{["Entrance","Living room","Kitchen","Bedroom","Pooja room","Bathroom","Office","Storage","Open space"].map(r=><option key={r}>{r}</option>)}</select></label><p className="orbit-caption">Assignments are a temporary planning sketch, not a Vastu assessment.</p></div></div></section>
    <section className="orbit-section"><div className="orbit-section-title"><h2>Your consultation checklist</h2><span>{checked.length} / 4 ready</span></div><div className="orbit-prep-checklist">{["Floor plan with a marked north direction","Photographs of the main entrance and rooms","Your main questions and practical constraints","Site details and existing construction information"].map(item=><label key={item}><input type="checkbox" checked={checked.includes(item)} onChange={e=>setChecked(e.target.checked?[...checked,item]:checked.filter(v=>v!==item))} />{item}</label>)}</div></section><p className="orbit-disclaimer">Vastu is a traditional spatial practice, not a guarantee of wealth, health or success. Safety, building regulations and professional structural advice take priority.</p><BookExpert service="Vedic Vastu Consultation" onSelect={onSelect} /></div>;
}