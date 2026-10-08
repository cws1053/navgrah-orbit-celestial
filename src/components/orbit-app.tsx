import { createContext, useContext, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Menu,
  X,
  House,
  MessagesSquare,
  Grid2X2,
  CalendarDays,
  UserRound,
  Sparkles,
  Sun,
  Moon,
  Compass,
  Hand,
  ScanFace,
  Gem,
  CircleDot,
  Flower2,
  ChevronRight,
  ChevronLeft,
  Clock3,
  Phone,
  Video,
  Star,
  Search,
  Check,
  ShieldCheck,
  MapPin,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import celestial from "@/assets/celestial.jpg";
import pooja from "@/assets/pooja.jpg";
import expert from "@/assets/bhaishree-portrait.png.asset.json";

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} · Navgrah Orbit` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} · Navgrah Orbit` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
type Booking = { id: number; service: string; date: string; time: string; mode: string };
const AppContext = createContext<{
  bookings: Booking[];
  addBooking: (b: Omit<Booking, "id">) => void;
  cancelBooking: (id: number) => void;
}>({ bookings: [], addBooking: () => {}, cancelBooking: () => {} });
export function OrbitProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  return (
    <AppContext.Provider
      value={{
        bookings,
        addBooking: (b) => setBookings((v) => [...v, { ...b, id: Date.now() }]),
        cancelBooking: (id) => setBookings((v) => v.filter((b) => b.id !== id)),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
const nav = [
  { label: "Home", to: "/", icon: House },
  { label: "Consult", to: "/consult", icon: MessagesSquare },
  { label: "Services", to: "/services", icon: Grid2X2 },
  { label: "Bookings", to: "/bookings", icon: CalendarDays },
  { label: "Profile", to: "/profile", icon: UserRound },
] as const;
function Logo() {
  return (
    <Link to="/" className="brand">
      <span className="brand-symbol">☼</span>
      <span>
        NAVGRAH <b>ORBIT</b>
        <small>ALIGN WITH THE DIVINE</small>
      </span>
    </Link>
  );
}
function Shell({ children, title }: { children: ReactNode; title: string }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [menu, setMenu] = useState(false);
  const [notifications, setNotifications] = useState(false);
  return (
    <div className="app-shell">
      <aside className={`sidebar ${menu ? "sidebar-open" : ""}`}>
        <Logo />
        <Button
          className="mobile-close"
          variant="ghost"
          size="icon"
          aria-label="Close menu"
          onClick={() => setMenu(false)}
        >
          <X />
        </Button>
        <div className="sidebar-line" />
        <div className="nav-caption">YOUR SPIRITUAL SPACE</div>
        <nav>
          {nav.map((n) => (
            <Button variant="navigation" asChild key={n.label}>
              <Link
                to={n.to}
                className={path === n.to ? "nav-active" : ""}
                onClick={() => setMenu(false)}
              >
                <n.icon />
                <span>{n.label}</span>
                {path === n.to && <span className="nav-dot" />}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="small-wheel">☸</div>
          <p>
            Written in the stars.
            <br />
            <em>Guided by wisdom.</em>
          </p>
          <Button variant="celestial" asChild>
            <Link to="/welcome">
              Explore your journey <ArrowUpRight />
            </Link>
          </Button>
          <span className="sidebar-copyright">© 2026 NAVGRAH ORBIT</span>
        </div>
      </aside>
      {menu && <div className="menu-scrim" onClick={() => setMenu(false)} />}
      <div className="workspace">
        <header className="topbar">
          <div className="mobile-brand">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              onClick={() => setMenu(true)}
            >
              <Menu />
            </Button>
            <Logo />
          </div>
          <div className="desktop-breadcrumb">
            Your spiritual journey <ChevronRight />
            <span>{title}</span>
          </div>
          <div className="top-actions">
            <span className="date-label">
              <CalendarDays /> Thursday, 8 October 2026
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="notification-bell"
              aria-label="Notifications"
              onClick={() => setNotifications(true)}
            >
              <Bell />
              <i />
            </Button>
            <Button variant="celestial" size="icon" asChild aria-label="Your profile">
              <Link to="/profile">
                <UserRound />
              </Link>
            </Button>
          </div>
        </header>
        <main className="page-content">{children}</main>
        <nav className="bottom-nav">
          {nav.map((n) => (
            <Button variant="navigation" asChild key={n.label}>
              <Link to={n.to} className={path === n.to ? "nav-active" : ""}>
                <n.icon />
                <span>{n.label}</span>
              </Link>
            </Button>
          ))}
        </nav>
      </div>
      <Dialog open={notifications} onOpenChange={setNotifications}>
        <DialogContent>
          <DialogTitle>Your cosmic updates</DialogTitle>
          <DialogDescription>Thursday, 8 October</DialogDescription>
          <div className="notice">
            <Sun />
            <div>
              <strong>Auspicious moments await</strong>
              <p>Explore today's Muhurat and make space for a new beginning.</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
const services = [
  { name: "Astrology", icon: Sparkles, sub: "Your cosmic blueprint" },
  { name: "Vedic Vastu", icon: Compass, sub: "Harmony in your space" },
  { name: "Palmistry", icon: Hand, sub: "Wisdom in your hands" },
  { name: "Face Reading", icon: ScanFace, sub: "Discover your true self" },
  { name: "Horoscope", icon: Moon, sub: "What the stars reveal" },
  { name: "Gems Stone", icon: Gem, sub: "Energy in every gem" },
  { name: "Rudraksha", icon: CircleDot, sub: "Connect to the sacred" },
  { name: "Daily Panchang", icon: CalendarDays, sub: "Align your everyday" },
];
function Heading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="page-heading">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
function SectionTitle({
  title,
  to,
  label = "View all",
}: {
  title: string;
  to?: "/services" | "/consult";
  label?: string;
}) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {to && (
        <Button variant="link" asChild>
          <Link to={to}>
            {label}
            <ArrowUpRight />
          </Link>
        </Button>
      )}
    </div>
  );
}
export function HomePage() {
  const [slide, setSlide] = useState(0);
  const [panchang, setPanchang] = useState(false);
  return (
    <Shell title="Home">
      <div className="greeting-row">
        <Heading
          eyebrow="A LITTLE GUIDANCE. A GREATER PURPOSE."
          title="Namaste, seeker"
          subtitle="Let the wisdom of the planets light your way."
        />
        <span className="greeting-sun">☼</span>
      </div>
      <div className="home-layout">
        <div className="home-primary">
          <section className="consult-hero">
            <img
              className="hero-cosmos"
              src={celestial}
              alt="Golden zodiac wheel in a celestial night sky"
              width={1536}
              height={768}
            />
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="live-dot" /> GUIDANCE YOU CAN TRUST
              </span>
              <h2>
                {slide === 0 ? "A deeper connection." : "Harmony for your home."}
                <br />
                <em>{slide === 0 ? "A clearer tomorrow." : "Balance for your life."}</em>
              </h2>
              <p>Consult with</p>
              <h3>
                Shastri Shri Manojbhai
                <br />
                Shukal <span>(Bhaishree)</span>
              </h3>
              <span className="hero-description">
                {slide === 0
                  ? "Astrologer, Palmist & Vedic Vastu Consultant"
                  : "Bring sacred Vastu wisdom into your space"}
              </span>
              <Button variant="gold" asChild>
                <Link to="/consult">
                  Book an appointment <ArrowUpRight />
                </Link>
              </Button>
            </div>
            <div className="expert-hero">
              <div className="expert-halo" />
              <img src={expert.url} alt="Shastri Shri Manojbhai Shukal (Bhaishree)" />
              <span className="expert-signature">Bhaishree</span>
            </div>
            <div className="carousel-controls">
              {[0, 1].map((i) => (
                <Button
                  key={i}
                  variant="ghost"
                  className={`carousel-dot ${slide === i ? "selected" : ""}`}
                  aria-label={`Banner ${i + 1}`}
                  onClick={() => setSlide(i)}
                />
              ))}
            </div>
            <span className="hero-corner">✧</span>
          </section>
          <section className="services-section">
            <SectionTitle title="Find your path" to="/services" />
            <div className="service-grid">
              {services.map((s, i) => (
                <Button variant="navigation" asChild key={s.name}>
                  <Link to={i === 7 ? "/services" : "/consult"} className="service-item">
                    <span className="service-orbit">
                      <s.icon />
                    </span>
                    <strong>{s.name}</strong>
                    <small>{s.sub}</small>
                  </Link>
                </Button>
              ))}
            </div>
          </section>
          <section>
            <SectionTitle
              title="Sacred rituals, meaningful beginnings"
              to="/services"
              label="Explore poojas"
            />
            <div className="ritual-feature">
              <img
                src={pooja}
                alt="Golden diya lamps, lotus petals and marigolds for sacred pooja"
                width={1200}
                height={768}
                loading="lazy"
              />
              <div>
                <span className="eyebrow">INVITE POSITIVITY INTO YOUR LIFE</span>
                <h3>
                  A prayer. A purpose.
                  <br />A new beginning.
                </h3>
                <Button variant="celestial" asChild>
                  <Link to="/services">
                    Discover our poojas <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
        <aside className="today-column">
          <section className="today-section">
            <div className="today-title">
              <span className="round-icon">
                <Sun />
              </span>
              <div>
                <h2>Today's cosmic guide</h2>
                <p>Thursday, 8 October</p>
              </div>
              <span className="tiny-star">✧</span>
            </div>
            <div className="panchang-summary">
              <span className="eyebrow">DAILY PANCHANG</span>
              <h3>A day for new possibilities</h3>
              <div className="panchang-rows">
                <div>
                  <span>Tithi</span>
                  <strong>Krishna Trayodashi</strong>
                </div>
                <div>
                  <span>Nakshatra</span>
                  <strong>Purva Phalguni</strong>
                </div>
                <div>
                  <span>Yoga</span>
                  <strong>Shukla</strong>
                </div>
                <div>
                  <span>Sunrise · Sunset</span>
                  <strong>06:31 AM · 06:18 PM</strong>
                </div>
              </div>
              <Button variant="link" onClick={() => setPanchang(true)}>
                View full Panchang <ArrowRight />
              </Button>
            </div>
            <div className="muhurat-heading">
              <Clock3 />
              <h3>Auspicious Muhurat</h3>
            </div>
            <div className="muhurat-scroll">
              <div className="muhurat-card">
                <span className="muhurat-icon">☀</span>
                <div>
                  <strong>Abhijit Muhurat</strong>
                  <p>11:58 AM – 12:45 PM</p>
                  <span className="positive-badge">Auspicious</span>
                </div>
              </div>
              <div className="muhurat-card">
                <span className="muhurat-icon">☽</span>
                <div>
                  <strong>Amrit Kaal</strong>
                  <p>04:32 PM – 06:10 PM</p>
                  <span className="positive-badge">Highly favourable</span>
                </div>
              </div>
            </div>
            <div className="rahu-row">
              <span>Rahu Kaal</span>
              <span>01:30 PM – 03:00 PM</span>
            </div>
          </section>
          <section className="wisdom-section">
            <span className="eyebrow">A MOMENT OF WISDOM</span>
            <span className="quote-mark">“</span>
            <blockquote>
              The planets show the path.
              <br />
              Your actions shape
              <br />
              <em>the journey.</em>
            </blockquote>
            <div className="wisdom-line" />
            <p>SHASTRI SHRI MANOJBHAI SHUKAL</p>
            <span>Bhaishree</span>
          </section>
          <div className="trust-note">
            <ShieldCheck />
            <span>
              Rooted in tradition.
              <br />
              Guided with care.
            </span>
          </div>
        </aside>
      </div>
      <footer className="page-footer">
        <span>
          Navigate Your Life With <em>power of the Planets.....</em>
        </span>
        <span>✧ &nbsp; A journey within</span>
      </footer>
      <Dialog open={panchang} onOpenChange={setPanchang}>
        <DialogContent>
          <DialogTitle>Daily Panchang</DialogTitle>
          <DialogDescription>Illustrative Panchang · Thursday, 8 October 2026</DialogDescription>
          <div className="panchang-rows">
            {[
              ["Tithi", "Krishna Trayodashi"],
              ["Nakshatra", "Purva Phalguni"],
              ["Yoga", "Shukla"],
              ["Sunrise", "06:31 AM"],
              ["Sunset", "06:18 PM"],
              ["Rahu Kaal", "01:30 PM – 03:00 PM"],
            ].map(([a, b]) => (
              <div key={a}>
                <span>{a}</span>
                <strong>{b}</strong>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </Shell>
  );
}
const poojas = [
  {
    name: "Laxmi Pooja",
    category: "Pooja",
    duration: "45–60 min",
    price: "₹2,100",
    description: "Welcome abundance, prosperity and divine blessings.",
    symbol: "❀",
  },
  {
    name: "Diwali Pooja",
    category: "Pooja",
    duration: "60–90 min",
    price: "₹3,100",
    description: "Celebrate the light with a sacred family ritual.",
    symbol: "✧",
  },
  {
    name: "Kundli Pooja",
    category: "Pooja",
    duration: "45 min",
    price: "₹1,500",
    description: "Find balance and harmony in your planetary energies.",
    symbol: "☸",
  },
  {
    name: "Bhagwad Katha",
    category: "Katha",
    duration: "By consultation",
    price: "On request",
    description: "Immerse yourself in sacred stories and timeless wisdom.",
    symbol: "ॐ",
  },
  {
    name: "VASTU Consultation",
    category: "Vastu",
    duration: "60 min",
    price: "₹2,500",
    description: "Create a space that welcomes balance and positive energy.",
    symbol: "⌘",
  },
];
export function ServicesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = poojas.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <Shell title="Services & Pooja">
      <Heading
        eyebrow="SACRED TRADITIONS. PERSONAL GUIDANCE."
        title="Services & Pooja"
        subtitle="Find harmony through rituals that bring you closer to the divine."
      />
      <div className="search-row">
        <div className="search-field">
          <Search />
          <input
            aria-label="Search services, poojas"
            placeholder="Search services, poojas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-row">
          {["All", "Pooja", "Vastu", "Katha"].map((c) => (
            <Button
              variant={category === c ? "gold" : "celestial"}
              key={c}
              onClick={() => setCategory(c)}
            >
              {c === "All" ? "All services" : c}
            </Button>
          ))}
        </div>
      </div>
      <div className="primary-services">
        {[
          ["Bhagwad Katha", "Katha"],
          ["VASTU Consultation", "Vastu"],
          ["ALL RELIGIOUS POOJA", "Pooja"],
        ].map(([label, c]) => (
          <Button
            variant="celestial"
            key={label}
            onClick={() => {
              setCategory(c ?? "All");
              setSearch("");
            }}
          >
            <span className="gold-bullet">✦</span>
            {label}
            <ChevronRight />
          </Button>
        ))}
      </div>
      <SectionTitle
        title={category === "All" ? "Rituals for every beginning" : `${category} services`}
      />
      <div className="pooja-grid">
        {filtered.map((p, i) => (
          <article className={`pooja-card pooja-tone-${i % 3}`} key={p.name}>
            <div className="pooja-art">
              {p.category === "Pooja" ? (
                <img
                  src={pooja}
                  alt={`Diya lamps and flowers for ${p.name}`}
                  width={1200}
                  height={768}
                  loading="lazy"
                />
              ) : (
                <div className="ritual-symbol">{p.symbol}</div>
              )}
              <span className="pooja-category">{p.category}</span>
            </div>
            <div className="pooja-body">
              <h2>{p.name}</h2>
              <p>{p.description}</p>
              <span className="duration">
                <Clock3 />
                {p.duration}
              </span>
              <div className="pooja-price">
                <strong>{p.price}</strong>
                <Button variant="gold" onClick={() => setSelected(p.name)}>
                  Book Now <ArrowUpRight />
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="empty-state">
          <Search />
          <h2>No services found</h2>
          <p>Try another search or category.</p>
          <Button
            variant="gold"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
      <p className="demo-note">Indicative prices. Final details are confirmed with Bhaishree.</p>
      <Dialog
        open={selected !== null}
        onOpenChange={(v) => {
          if (!v) setSelected(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{selected}</DialogTitle>
          <DialogDescription>
            Choose an appointment with Bhaishree to discuss your ritual and arrangements.
          </DialogDescription>
          <Button variant="gold" asChild>
            <Link to="/consult">
              Select date & time <ArrowRight />
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
    </Shell>
  );
}
export function ConsultPage() {
  const { addBooking } = useContext(AppContext);
  const [month, setMonth] = useState(new Date(2026, 9, 1));
  const [day, setDay] = useState(9);
  const [time, setTime] = useState("10:00 AM");
  const [mode, setMode] = useState("Voice Call");
  const [confirm, setConfirm] = useState(false);
  const [done, setDone] = useState(false);
  const start = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const date = `${day} ${month.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}`;
  const changeMonth = (delta: number) => {
    setMonth(new Date(month.getFullYear(), month.getMonth() + delta, 1));
    setDay(1);
  };
  return (
    <Shell title="Consult Bhaishree">
      <Heading
        eyebrow="PERSONAL GUIDANCE, FROM THE HEART"
        title="Meet your spiritual guide"
        subtitle="A meaningful conversation can be the beginning of a clearer path."
      />
      <div className="consult-layout">
        <section className="expert-profile">
          <div className="profile-cover">
            <img src={celestial} alt="Sacred zodiac geometry" width={1536} height={768} />
            <div className="profile-avatar">
              <img src={expert.url} alt="Bhaishree" />
            </div>
          </div>
          <div className="profile-info">
            <span className="expert-status">
              <span className="live-dot" /> Available for consultation
            </span>
            <h2>
              Shastri Shri Manojbhai
              <br />
              Shukal (Bhaishree)
            </h2>
            <p>Astrologer, Palmist & Vedic Vastu Consultant</p>
            <div className="expert-stats">
              <span>
                <Star /> <strong>4.9</strong> (128 reviews)
              </span>
              <span>
                <ShieldCheck /> 25+ years experience
              </span>
            </div>
            <div className="expert-badges">
              {["Vedic Astrology", "Vastu", "Gemstones", "Palmistry"].map((b) => (
                <span key={b}>{b}</span>
              ))}
            </div>
            <h3>Wisdom rooted in tradition</h3>
            <p className="expert-bio">
              Find thoughtful guidance for life's important moments. Bhaishree brings the wisdom of
              Vedic astrology, Vastu and sacred rituals to your personal journey.
            </p>
            <span className="language-label">Languages</span>
            <p>Hindi · Gujarati · English</p>
          </div>
        </section>
        <section className="booking-tool">
          <h2>Your time for clarity</h2>
          <p>Choose how you would like to connect.</p>
          <div className="communication-options">
            {[
              { name: "Voice Call", icon: Phone, price: "₹20 / min" },
              { name: "Video Call", icon: Video, price: "₹25 / min" },
            ].map((m) => (
              <Button
                variant="celestial"
                className={mode === m.name ? "mode-selected" : ""}
                key={m.name}
                onClick={() => setMode(m.name)}
              >
                <m.icon />
                <span>
                  <strong>{m.name}</strong>
                  <small>{m.price}</small>
                </span>
                {mode === m.name && <Check />}
              </Button>
            ))}
          </div>
          <div className="calendar-heading">
            <h3>Select Date & Time</h3>
            <span>IST</span>
          </div>
          <div className="calendar-month">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Previous month"
              disabled={month.getFullYear() === 2026 && month.getMonth() === 9}
              onClick={() => changeMonth(-1)}
            >
              <ChevronLeft />
            </Button>
            <strong>{month.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</strong>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Next month"
              onClick={() => changeMonth(1)}
            >
              <ChevronRight />
            </Button>
          </div>
          <div className="calendar-grid">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <span className="weekday" key={d}>
                {d}
              </span>
            ))}
            {Array.from({ length: start }, (_, i) => (
              <span key={`blank${i}`} />
            ))}
            {Array.from({ length: days }, (_, i) => i + 1).map((d) => (
              <Button
                variant="ghost"
                className={`calendar-day ${day === d ? "day-selected" : ""}`}
                key={d}
                disabled={month.getFullYear() === 2026 && month.getMonth() === 9 && d < 8}
                aria-label={`Select ${d} ${month.toLocaleDateString("en-IN", { month: "long" })}`}
                onClick={() => setDay(d)}
              >
                {d}
              </Button>
            ))}
          </div>
          <div className="time-label">
            <Clock3 />
            <span>Available time slots</span>
          </div>
          <div className="time-grid">
            {["10:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"].map((t) => (
              <Button
                variant="celestial"
                className={time === t ? "time-selected" : ""}
                key={t}
                onClick={() => setTime(t)}
              >
                {t}
              </Button>
            ))}
          </div>
          <div className="booking-summary">
            <CalendarDays />
            <span>
              {date} <b>· {time}</b>
            </span>
          </div>
          <div className="booking-actions">
            <Button
              variant="celestial"
              onClick={() => {
                setDone(false);
                setTime("Now");
                setConfirm(true);
              }}
            >
              Instant Consultation
            </Button>
            <Button
              variant="gold"
              onClick={() => {
                setDone(false);
                if (time === "Now") setTime("10:00 AM");
                setConfirm(true);
              }}
            >
              Book Appointment <ArrowRight />
            </Button>
          </div>
          <p className="demo-note">Illustrative rates and availability · No payment required</p>
        </section>
      </div>
      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent>
          <DialogTitle>{done ? "Appointment request created" : "Your consultation"}</DialogTitle>
          <DialogDescription>
            {done
              ? "Your demo appointment is ready to view in Bookings. No charge has been made."
              : `Bhaishree · ${mode} · ${time === "Now" ? "Instant consultation" : `${date} at ${time}`} (IST). This is a demonstration booking, not a confirmed appointment.`}
          </DialogDescription>
          {done ? (
            <Button variant="gold" asChild>
              <Link to="/bookings">
                View my bookings <ArrowRight />
              </Link>
            </Button>
          ) : (
            <Button
              variant="gold"
              onClick={() => {
                addBooking({
                  service: "Consultation with Bhaishree",
                  date: time === "Now" ? "Today" : date,
                  time,
                  mode,
                });
                setDone(true);
              }}
            >
              Confirm demo appointment <Check />
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </Shell>
  );
}
export function WelcomePage() {
  return (
    <div className="welcome-screen">
      <img
        className="welcome-sky"
        src={celestial}
        alt="Starry celestial sky with golden zodiac wheel"
        width={1536}
        height={768}
      />
      <div className="welcome-content">
        <span className="eyebrow">AN ANCIENT WISDOM. A PERSONAL JOURNEY.</span>
        <div className="welcome-wheel">
          <img src={celestial} alt="Astrological zodiac wheel" />
          <div className="wheel-portrait">
            <img src={expert.url} alt="Shastri Shri Manojbhai Shukal" />
          </div>
        </div>
        <h1>
          NAVGRAH
          <br />
          <span>ORBIT</span>
        </h1>
        <p>
          Navigate Your Life With
          <br />
          <em>power of the Planets.....</em>
        </p>
        <Button variant="gold" asChild>
          <Link to="/">
            Get Started <ArrowRight />
          </Link>
        </Button>
        <small>ASTROLOGY · VASTU · POOJA</small>
      </div>
    </div>
  );
}
export function BookingsPage() {
  const { bookings, cancelBooking } = useContext(AppContext);
  return (
    <Shell title="Bookings">
      <Heading
        eyebrow="YOUR MOMENTS OF CONNECTION"
        title="Your bookings"
        subtitle="A little time set aside for a meaningful journey."
      />
      {bookings.length === 0 ? (
        <div className="empty-state">
          <CalendarDays />
          <h2>Your journey begins here</h2>
          <p>No upcoming appointments yet.</p>
          <Button variant="gold" asChild>
            <Link to="/consult">
              Book a consultation <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((b) => (
            <article className="appointment-card" key={b.id}>
              <span className="round-icon">
                <CalendarDays />
              </span>
              <div>
                <span className="positive-badge">Demo appointment</span>
                <h2>{b.service}</h2>
                <p>
                  {b.date} · {b.time} IST
                </p>
                <small>{b.mode}</small>
              </div>
              <Button variant="celestial" onClick={() => cancelBooking(b.id)}>
                Cancel
              </Button>
            </article>
          ))}
        </div>
      )}
    </Shell>
  );
}
export function ProfilePage() {
  const [saved, setSaved] = useState(false);
  return (
    <Shell title="Profile">
      <Heading
        eyebrow="YOUR OWN CONSTELLATION"
        title="Your profile"
        subtitle="The details that make your journey uniquely yours."
      />
      <form
        className="profile-form"
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
      >
        <span className="round-icon">
          <UserRound />
        </span>
        <h2>Personal & birth details</h2>
        <div className="form-grid">
          <label>
            Full name
            <input required placeholder="Your name" onChange={() => setSaved(false)} />
          </label>
          <label>
            Email address
            <input
              required
              type="email"
              placeholder="you@example.com"
              onChange={() => setSaved(false)}
            />
          </label>
          <label>
            Date of birth
            <input type="date" onChange={() => setSaved(false)} />
          </label>
          <label>
            Time of birth
            <input type="time" onChange={() => setSaved(false)} />
          </label>
          <label className="full-width">
            Place of birth
            <div className="input-with-icon">
              <MapPin />
              <input placeholder="City, country" onChange={() => setSaved(false)} />
            </div>
          </label>
        </div>
        <Button variant="gold" type="submit">
          {saved ? (
            <>
              <Check /> Details saved for this session
            </>
          ) : (
            <>
              Save details <ArrowRight />
            </>
          )}
        </Button>
        <p className="demo-note">
          Your details stay in this prototype session. No account is created.
        </p>
      </form>
      <Button variant="link" asChild>
        <Link to="/welcome">
          <LogOut />
          Back to welcome
        </Link>
      </Button>
    </Shell>
  );
}
