import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { PwaInstall } from "@/components/pwa-install";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpenText,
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
  Orbit as OrbitIcon,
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
import vastu from "@/assets/vastu.jpg";
import palmistry from "@/assets/palmistry.jpg";
import havan from "@/assets/havan.jpg";
import celestial from "@/assets/celestial.jpg";
import pooja from "@/assets/pooja.jpg";
import expert from "@/assets/bhaishree-portrait.png.asset.json";
import { FreeTools, BrahminDaily, FestivalStrip, HinduCalendar, AstrologyTools } from "@/components/orbit-free";
import { TodaySkyStrip, PanditGlimpse, LocalSkyDetail, useLocalSky, moonriseOn } from "@/components/orbit-sky";
import { BlogTeaser, BlogList, BlogArticle, type Lang, type Post } from "@/components/orbit-blog";
import { AboutContent } from "@/components/orbit-about";
import { Discovery, ExploreLinks, ReadingExperience, KundliExperience, VastuExperience } from "@/components/orbit-features";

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
  selectedService: string;
  selectService: (service: string) => void;
  search: string;
  setSearch: (search: string) => void;
  category: string;
  setCategory: (category: string) => void;
}>({
  bookings: [],
  addBooking: () => {},
  cancelBooking: () => {},
  selectedService: "Consultation with Bhaishree",
  selectService: () => {},
  search: "",
  setSearch: () => {},
  category: "All",
  setCategory: () => {},
});
export function OrbitProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedService, selectService] = useState("Consultation with Bhaishree");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  return (
    <AppContext.Provider
      value={{
        bookings,
        selectedService,
        selectService,
        search,
        setSearch,
        category,
        setCategory,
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
  { label: "Services", to: "/services", icon: Grid2X2 },
  { label: "Consult", to: "/consult", icon: MessagesSquare },
  { label: "Bookings", to: "/bookings", icon: CalendarDays },
  { label: "Profile", to: "/profile", icon: UserRound },
] as const;
const bottomNav = [
  { label: "Home", to: "/", icon: House },
  { label: "Kundli", to: "/kundli", icon: OrbitIcon },
  { label: "Consult", to: "/consult", icon: MessagesSquare },
  { label: "Books", to: "/books", icon: BookOpenText },
  { label: "Calendar", to: "/calendar", icon: CalendarDays },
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
  const { search, setSearch, category, setCategory, bookings } = useContext(AppContext);
  const [menu, setMenu] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [bottomNavHidden, setBottomNavHidden] = useState(false);
  useEffect(() => {
    setBottomNavHidden(false);
    let anchor = Math.max(0, window.scrollY);
    const onScroll = () => {
      const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight));
      if (y <= 32) {
        setBottomNavHidden(false);
        anchor = y;
        return;
      }
      if (Math.abs(y - anchor) < 10) return;
      setBottomNavHidden(y > anchor);
      anchor = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);
  const browsing = path === "/" || path === "/services";
  const featureNav = [
    { label: "Kundli & charts", to: "/kundli", icon: OrbitIcon },
    { label: "Palm reading", to: "/palm-reading", icon: Hand },
    { label: "Face reading", to: "/face-reading", icon: ScanFace },
    { label: "Vastu Shastra", to: "/vastu", icon: Compass },
    { label: "About Bhaishree", to: "/about", icon: Star },
  ] as const;
  const categories = [
    { value: "All", label: "All services", icon: Grid2X2 },
    { value: "Astrology", label: "Astrology", icon: Sparkles },
    { value: "Desk", label: "Pandit's Daily Desk", icon: Sun, to: "/muhurat" },
    { value: "Festivals", label: "Festivals", icon: CalendarDays, to: "/muhurat", hash: "festival-title" },
    { value: "Palmistry", label: "Palm Reading", icon: Hand },
    { value: "Panchang", label: "Daily Panchang", icon: Sun },
    { value: "Katha", label: "Bhagwad Katha", icon: MessagesSquare },
  ];
  return (
    <div className="app-shell">
      <div className="workspace">
        <header className={`market-header${browsing ? " market-header-merged" : ""}${browsing && bottomNavHidden ? " market-header-compact" : ""}`}>
          <Logo />
          {!browsing && <span className="header-page-title">{title}</span>}
          <nav className="header-navigation" aria-label="Main navigation">
            {nav.slice(0, 4).map((n) => (
              <Button key={n.label} variant="navigation" asChild>
                <Link to={n.to} className={path === n.to ? "nav-active" : ""}>
                  {n.label}
                  {n.label === "Bookings" && bookings.length > 0 && (
                    <span className="booking-count">{bookings.length}</span>
                  )}
                </Link>
              </Button>
            ))}
          </nav>
          <div className="header-actions">
            <PwaInstall />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              onClick={() => setNotifications(true)}
            >
              <Bell />
            </Button>
            <Button variant="celestial" size="icon" asChild aria-label="Your profile">
              <Link to="/profile">
                <UserRound />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="menu-toggle"
              aria-label="Open menu"
              onClick={() => setMenu(true)}
            >
              <Menu />
            </Button>
          </div>
        </header>
        {browsing && (
          <div className={`market-search-row${bottomNavHidden ? " market-search-row-hidden" : ""}`}>
            <div className="market-search">
              <Search />
              <input
                aria-label="Search services, poojas"
                placeholder="Search for poojas, consultations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Clear search"
                  onClick={() => setSearch("")}
                >
                  <X />
                </Button>
              )}
            </div>
          </div>
        )}
        {browsing && (
          <nav className="category-rail" aria-label="Service categories">
            {categories.map(({ value, label, icon: CategoryIcon, to, hash }) => to ? (
              <Button key={value} variant="navigation" asChild>
                <Link to={to} {...(hash ? { hash } : {})}>
                  <span className="category-icon"><CategoryIcon aria-hidden="true" /></span>
                  <span>{label}</span>
                </Link>
              </Button>
            ) : (
              <Button
                key={value}
                variant="navigation"
                aria-pressed={category === value}
                className={category === value ? "category-active" : ""}
                onClick={() => {
                  setCategory(value);
                  setSearch("");
                }}
              >
                <span className="category-icon"><CategoryIcon aria-hidden="true" /></span>
                <span>{label}</span>
              </Button>
            ))}
          </nav>
        )}
        <main className="page-content" key={path}>{children}</main>
        <nav
          className={`bottom-nav${bottomNavHidden ? " bottom-nav-hidden" : ""}`}
          aria-label="Mobile navigation"
          aria-hidden={bottomNavHidden}
          inert={bottomNavHidden}
          onFocusCapture={() => setBottomNavHidden(false)}
        >
          {bottomNav.map((n) => (
            <Button variant="navigation" asChild key={n.label}>
              <Link to={n.to} className={`${path === n.to ? "nav-active" : ""}${n.label === "Consult" ? " bottom-nav-center" : ""}`}>
                <n.icon />
                <span>{n.label}</span>
              </Link>
            </Button>
          ))}
        </nav>
      </div>
      <Dialog open={menu} onOpenChange={setMenu}>
        <DialogContent>
          <DialogTitle>Navgrah Orbit</DialogTitle>
          <DialogDescription>Your spiritual journey</DialogDescription>
          <nav className="menu-links">
            {[...nav, ...featureNav].map((n) => (
              <Button variant="celestial" asChild key={n.label}>
                <Link to={n.to} onClick={() => setMenu(false)}>
                  <n.icon />
                  {n.label}
                </Link>
              </Button>
            ))}
          </nav>
        </DialogContent>
      </Dialog>
      <Dialog open={notifications} onOpenChange={setNotifications}>
        <DialogContent>
          <DialogTitle>Your cosmic updates</DialogTitle>
          <DialogDescription>Thursday, 8 October · Illustrative daily guide</DialogDescription>
          <div className="notice">
            <Sun />
            <div>
              <strong>Auspicious moments await</strong>
              <p>Abhijit Muhurat · 11:58 AM – 12:45 PM</p>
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
const marketplaceServices = [
  {
    name: "Personalized Astrology",
    category: "Astrology",
    price: "₹20 / min",
    cost: 20,
    duration: "Voice consultation",
    image: celestial,
    description: "Personal guidance through your birth chart and planetary influences.",
  },
  {
    name: "Vedic Vastu Consultation",
    category: "Vastu",
    price: "₹2,500",
    cost: 2500,
    duration: "60 min",
    image: vastu,
    description: "Bring balance to your home or workspace with Vedic Vastu guidance.",
  },
  {
    name: "Palmistry Reading",
    category: "Palmistry",
    price: "₹20 / min",
    cost: 20,
    duration: "Voice consultation",
    image: palmistry,
    description: "Explore the lines of your hands with thoughtful guidance from Bhaishree.",
  },
  {
    name: "Laxmi Pooja",
    category: "Pooja",
    price: "₹2,100",
    cost: 2100,
    duration: "45–60 min",
    image: pooja,
    description: "A traditional sacred ritual for prosperity and divine blessings.",
  },
  {
    name: "Diwali Pooja",
    category: "Pooja",
    price: "₹3,100",
    cost: 3100,
    duration: "60–90 min",
    image: havan,
    description: "Celebrate the festival of light with a meaningful family ritual.",
  },
  {
    name: "Kundli Pooja",
    category: "Pooja",
    price: "₹1,500",
    cost: 1500,
    duration: "45 min",
    image: celestial,
    description: "Personalized rituals for balance and harmony in planetary energies.",
  },
];
const additionalServices = [
  {
    name: "Kundli & Birth Chart Consultation",
    category: "Astrology",
    price: "On request",
    cost: 0,
    duration: "By consultation",
    image: celestial,
    description: "Lagna, divisional charts, planetary periods and traditional compatibility guidance.",
  },
  {
    name: "Bhagwad Katha",
    category: "Katha",
    price: "On request",
    cost: 0,
    duration: "By consultation",
    image: havan,
    description: "Sacred stories, timeless wisdom and spiritual connection.",
  },
  ...services
    .filter((s) => ["Face Reading", "Horoscope", "Gems Stone", "Rudraksha"].includes(s.name))
    .map((s) => ({
      name: s.name,
      category: "Astrology",
      price: "On request",
      cost: 0,
      duration: "By consultation",
      image: celestial,
      description: s.sub,
    })),
];
type OrbitService = (typeof marketplaceServices)[number];
const homeBottomServiceNames = [
  "Vedic Vastu Consultation",
  "Palmistry Reading",
  "Laxmi Pooja",
  "Diwali Pooja",
  "Kundli Pooja",
];
function ServiceCard({ service, onBook }: { service: OrbitService; onBook: () => void }) {
  return (
    <article className="market-service-card">
      <div className="market-card-image">
        <img src={service.image} alt={service.name} width={1200} height={768} loading="lazy" />
        <span>{service.category}</span>
      </div>
      <div className="market-card-body">
        <div className="market-card-title">
          <h2>{service.name}</h2>
          <strong>{service.price}</strong>
        </div>
        <p>{service.description}</p>
        <span className="duration">
          <Clock3 />
          {service.duration}
        </span>
        <Button variant="celestial" className="market-book-button" onClick={onBook}>
          {service.category === "Pooja" ? "Book Pooja" : "Book Consultation"}
          <ArrowUpRight />
        </Button>
      </div>
    </article>
  );
}
function HomeFeatureServices({ onBook }: { onBook: (s: OrbitService) => void }) {
  const featured = marketplaceServices.filter((s) => homeBottomServiceNames.includes(s.name));
  return (
    <section className="orbit-section home-feature-services" aria-labelledby="home-feature-title">
      <div className="orbit-section-title">
        <div>
          <span className="eyebrow">VASTU · PALMISTRY · POOJA</span>
          <h2 id="home-feature-title">Traditional guidance, blessings &amp; remedies</h2>
        </div>
        <Button variant="link" asChild>
          <Link to="/services">
            All services <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <div className="marketplace-grid home-feature-grid">
        {featured.map((s) => (
          <ServiceCard key={s.name} service={s} onBook={() => onBook(s)} />
        ))}
      </div>
      <p className="orbit-caption">
        Pooja dates, samagri and charges are confirmed with Bhaishree before any arrangement.
      </p>
    </section>
  );
}
function PanchangDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>Daily Panchang & Muhurat</DialogTitle>
        <DialogDescription>Illustrative guide · Thursday, 8 October 2026 · IST</DialogDescription>
        <div className="panchang-rows">
          {[
            ["Tithi", "Krishna Trayodashi"],
            ["Nakshatra", "Purva Phalguni"],
            ["Yoga", "Shukla"],
            ["Sunrise · Sunset", "06:31 AM · 06:18 PM"],
            ["Abhijit Muhurat", "11:58 AM – 12:45 PM"],
            ["Amrit Kaal", "04:32 PM – 06:10 PM"],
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
  );
}
function ExpertBanner() {
  const { selectService } = useContext(AppContext);
  return (
    <section className="market-expert-banner">
        <img
          className="market-banner-cosmos"
          src={celestial}
          alt="Golden zodiac wheel"
          width={1536}
          height={768}
        />
        <div className="market-banner-copy">
          <span className="eyebrow">YOUR SPIRITUAL GUIDE</span>
          <h1>
            Private Consultation
            <br />
            with <em>Bhaishree</em>
          </h1>
          <p>
            Shastri Shri Manojbhai Shukal
            <br />
            Astrologer, Palmist & Vedic Vastu Consultant
          </p>
          <Button variant="gold" asChild>
            <Link to="/consult" onClick={() => selectService("Consultation with Bhaishree")}>
              Book Appointment <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="market-banner-portrait">
          <img src={expert.url} alt="Shastri Shri Manojbhai Shukal (Bhaishree)" />
          <span>Bhaishree</span>
        </div>
    </section>
  );
}

function Marketplace({ full = false }: { full?: boolean }) {
  const { search, setSearch, category, setCategory, selectService } = useContext(AppContext);

  const [panchang, setPanchang] = useState(false);
  const local = useLocalSky();
  const [budget, setBudget] = useState(false);
  const [short, setShort] = useState(false);
  const [sort, setSort] = useState("featured");
  const [selected, setSelected] = useState<(typeof marketplaceServices)[number] | null>(null);
  const catalog =
    full || category !== "All" || search
      ? [...marketplaceServices, ...additionalServices]
      : [
          ...marketplaceServices.filter((s) => !homeBottomServiceNames.includes(s.name)),
          ...additionalServices,
        ];
  const filtered = catalog.filter(
    (s) =>
      (category === "All" || s.category === category) &&
      `${s.name} ${s.description}`.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!budget || (s.cost > 0 && s.cost < 2000)) &&
      (!short || s.duration.includes("45") || s.duration.includes("Voice")),
  );
  if (sort === "price") filtered.sort((a, b) => (a.cost || Infinity) - (b.cost || Infinity));
  if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
  const home = !full && !search && category === "All";
  const clear = () => {
    setSearch("");
    setCategory("All");
    setBudget(false);
    setShort(false);
    setSort("featured");
  };
  const astroView = category === "Astrology" && !search.trim();
  const servicesBlock = astroView ? (
    <AstrologyTools onSelect={selectService} />
  ) : (
    <>
      <div className="market-filterbar">
        <div className="market-filters">
          <Button
            variant="celestial"
            className={!budget && !short ? "filter-selected" : ""}
            onClick={clear}
          >
            All Categories
          </Button>
          <Button
            variant="celestial"
            aria-pressed={budget}
            className={budget ? "filter-selected" : ""}
            onClick={() => setBudget(!budget)}
          >
            {budget && <Check />}Under ₹2,000
          </Button>
          <Button
            variant="celestial"
            aria-pressed={short}
            className={short ? "filter-selected" : ""}
            onClick={() => setShort(!short)}
          >
            <Clock3 />
            Short sessions
          </Button>
          <Button variant="celestial" onClick={() => setPanchang(true)}>
            <Sun />
            Today's Muhurat
          </Button>
        </div>
        <label className="market-sort">
          Sort by:
          <select aria-label="Sort services" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="price">Price: low to high</option>
            <option value="name">Name: A to Z</option>
          </select>
        </label>
      </div>
      <div className="market-section-heading">
        <h2>
          {category === "Panchang"
            ? "Daily Panchang"
            : search
              ? `Results for “${search}”`
              : full
                ? "Services & Pooja"
                : "Sacred services, personal guidance"}
        </h2>
        <span aria-live="polite">
          {category === "Panchang" ? "Daily guide" : `${filtered.length} services`}
        </span>
      </div>
      {category === "Panchang" ? (
        <section className="daily-guide">
          <Sun />
          <h2>Today's auspicious moments</h2>
          <p>Abhijit Muhurat · 11:58 AM – 12:45 PM</p>
          <p>Amrit Kaal · 04:32 PM – 06:10 PM</p>
          <Button variant="gold" onClick={() => setPanchang(true)}>
            View full Panchang <ArrowRight />
          </Button>
        </section>
      ) : (
        <div className="marketplace-grid">
          {filtered.map((s) => (
            <ServiceCard key={s.name} service={s} onBook={() => setSelected(s)} />
          ))}
        </div>
      )}
      {filtered.length === 0 && category !== "Panchang" && (
        <div className="empty-state">
          <Search />
          <h2>No services found</h2>
          <p>Try another search or category.</p>
          <Button variant="gold" onClick={clear}>
            Clear filters
          </Button>
        </div>
      )}
    </>
  );
  return (
    <Shell title={full ? "Services & Pooja" : "Home"}>
      {!home && (
      <div className="panchang-strip">
        <span className="panchang-date">
          <Sun /> Thursday, 8 Oct 2026
        </span>
        <span>
          Tithi: <strong>Krishna Trayodashi</strong>
        </span>
        <span className="strip-nakshatra">
          Nakshatra: <strong>Purva Phalguni</strong>
        </span>
        <Button variant="celestial" onClick={() => setPanchang(true)}>
          Abhijit Muhurat: 11:58 AM – 12:45 PM <ChevronRight />
        </Button>
      </div>
      )}
      {home && (
        <div className="panchang-strip" aria-label="Today's muhurat at a glance">
          <span className="panchang-date">
            <Sun /> {local.sky ? local.sky.tithi : "Today"}
          </span>
          <span>
            Nakshatra: <strong>{local.sky?.nakshatra ?? "—"}</strong>
          </span>
          <span className="strip-nakshatra">
            Moon in <strong>{local.sky?.rashi.split(" ")[0] ?? "—"}</strong>
          </span>
          <Button variant="celestial" asChild>
            <Link to="/muhurat">
              Abhijit Muhurat: {local.sky?.abhijit ?? "—"} <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
      {home && <FreeTools onSelect={selectService} />}
      {full && <ExpertBanner />}
      {full && <ExploreLinks />}
      {full && (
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
              <Flower2 />
              {label}
              <ChevronRight />
            </Button>
          ))}
        </div>
      )}
      {!home && servicesBlock}
      {home && (
        <>
          <nav className="quick-menu" aria-label="Quick tools">
            {quickTools.map(({ label, to, icon: Icon }) => (
              <Button key={label} variant="navigation" asChild>
                <Link to={to}>
                  <span className="category-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>{label}</span>
                </Link>
              </Button>
            ))}
          </nav>
          <TodaySkyStrip />
          <ExpertBanner />
          <Discovery onSelect={selectService} part="explore" />
          <Discovery onSelect={selectService} part="rest" />
          <PanditGlimpse />
          <VastuTeaser />
          <FestivalStrip compact moonrise={(d) => moonriseOn(d, local.coords)} />
          <BlogTeaser />
          <HomeFeatureServices onBook={setSelected} />
          {servicesBlock}
        </>
      )}
      <p className="demo-note">
        Illustrative services and rates · Requests are demos, not confirmed appointments · No
        payment required
      </p>
      <footer className="market-footer">
        <Button variant="link" asChild>
          <Link to="/services">
            All services <ArrowRight />
          </Link>
        </Button>
        <span>
          Navigate Your Life With <em>power of the Planets.....</em>
        </span>
        <Button variant="link" asChild>
          <Link to="/bookings">
            My bookings <CalendarDays />
          </Link>
        </Button>
      </footer>
      <PanchangDialog open={panchang} onOpenChange={setPanchang} />
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{selected?.name}</DialogTitle>
          <DialogDescription>
            Discuss your service and arrangements with Bhaishree. Prices and availability are
            illustrative.
          </DialogDescription>
          {selected && (
            <><div className="service-detail-summary">
              <Clock3 />
              <span>{selected.duration}</span>
              <strong>{selected.price}</strong>
            </div><div className="orbit-service-inclusions"><h3>Your consultation can cover</h3><ul>{(selected.category === "Vastu" ? ["Home or office floor-plan review", "Room placement and directional guidance", "Practical, non-demolition options"] : selected.category === "Palmistry" ? ["Major palm lines and mounts", "Traditional interpretation and your questions", "A considered discussion, without guaranteed predictions"] : selected.category === "Pooja" || selected.category === "Katha" ? ["Purpose and traditional ritual process", "Materials, duration and arrangements", "Final scope and charges with Bhaishree"] : ["Your birth details and questions", "Traditional chart and planetary interpretation", "Optional spiritual practices without guarantees"]).map(item => <li key={item}>{item}</li>)}</ul></div></>
          )}
          <Button variant="gold" asChild>
            <Link
              to="/consult"
              onClick={() => {
                if (selected) selectService(selected.name);
              }}
            >
              Select date & time <ArrowRight />
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
    </Shell>
  );
}
function VastuTeaser() {
  const { selectService } = useContext(AppContext);
  return (
    <section className="orbit-section" aria-labelledby="vastu-teaser-title">
      <div className="orbit-section-title">
        <div>
          <span className="eyebrow">VEDIC VASTU SHASTRA</span>
          <h2 id="vastu-teaser-title">Harmony in your home, plot &amp; workspace</h2>
        </div>
        <Button variant="celestial" size="sm" asChild>
          <Link to="/vastu">
            Open Vastu guide <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="orbit-info-grid">
        {[
          ["Home & entrance", "Main door, kitchen, prayer corner and the rooms you use every day."],
          ["Office & workplace", "Seating, cabins, storage and the movement of people and money."],
          ["Plot & construction", "Orientation, shape and layout to review before you build."],
          ["Practical remedies", "Simple, non-demolition changes, discussed without fear or pressure."],
        ].map(([title, text]) => (
          <article key={title}>
            <Compass />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <p className="orbit-caption">
        Vastu is a traditional spatial practice · Safety, building rules and structural advice come first.
      </p>
      <Button variant="gold" asChild>
        <Link to="/vastu" onClick={() => selectService("Vedic Vastu Consultation")}>
          Plan your space with Bhaishree <ArrowRight />
        </Link>
      </Button>
    </section>
  );
}
const quickTools = [
  { label: "Muhurat", to: "/muhurat", icon: Sun },
  { label: "Kundli", to: "/kundli", icon: OrbitIcon },
  { label: "Palm", to: "/palm-reading", icon: Hand },
  { label: "Face", to: "/face-reading", icon: ScanFace },
  { label: "Vastu", to: "/vastu", icon: Compass },
  { label: "Pooja", to: "/services", icon: Flower2 },
  { label: "Blog", to: "/blog", icon: CalendarDays },
] as const;
export function MuhuratPage() {
  const { selectService } = useContext(AppContext);
  const { sky, coords } = useLocalSky();
  return (
    <Shell title="Pandit's daily desk">
      <LocalSkyDetail />
      <BrahminDaily onSelect={selectService} local={sky} />
      <FestivalStrip moonrise={(d) => moonriseOn(d, coords)} />
    </Shell>
  );
}
export function BlogPage({ lang }: { lang: Lang }) {
  return <Shell title="Blog"><BlogList lang={lang} /></Shell>;
}
export function BlogPostPage({ post, lang }: { post: Post; lang: Lang }) {
  const { selectService } = useContext(AppContext);
  return <Shell title="Blog"><BlogArticle post={post} lang={lang} onBook={() => selectService(post.tag === "Diwali" ? "Diwali Pooja" : "Personalized Astrology")} /></Shell>;
}
export function HomePage() {
  return <Marketplace />;
}
export function ServicesPage() {
  return <Marketplace full />;
}
export function PalmReadingPage() {
  const { selectService } = useContext(AppContext);
  return <Shell title="Palm Reading"><ReadingExperience kind="palm" onSelect={selectService} /></Shell>;
}
export function FaceReadingPage() {
  const { selectService } = useContext(AppContext);
  return <Shell title="Face Reading"><ReadingExperience kind="face" onSelect={selectService} /></Shell>;
}
export function KundliPage() {
  const { selectService } = useContext(AppContext);
  return <Shell title="Kundli & Charts"><KundliExperience onSelect={selectService} /></Shell>;
}
export function VastuPage() {
  const { selectService } = useContext(AppContext);
  return <Shell title="Vastu Shastra"><VastuExperience onSelect={selectService} /></Shell>;
}
export function ConsultPage() {
  const { addBooking, selectedService, selectService } = useContext(AppContext);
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
              <span className="live-dot" /> Personal consultations with Bhaishree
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
          <label className="consult-service-select">
            Service
            <select
              aria-label="Selected service"
              value={selectedService}
              onChange={(e) => selectService(e.target.value)}
            >
              <option>Consultation with Bhaishree</option>
              {[...marketplaceServices, ...additionalServices].map((s) => (
                <option key={s.name}>{s.name}</option>
              ))}
            </select>
          </label>
          <div className="communication-options">
            {[
              { name: "Voice Call", icon: Phone, price: "₹20 / min" },
              { name: "Video Call", icon: Video, price: "₹25 / min" },
            ].map((m) => (
              <Button
                variant="celestial"
                aria-pressed={mode === m.name}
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
                aria-pressed={day === d}
                aria-label={`Select ${d} ${month.toLocaleDateString("en-IN", { month: "long" })}`}
                onClick={() => setDay(d)}
              >
                {d}
              </Button>
            ))}
          </div>
          <div className="time-label">
            <Clock3 />
            <span>Illustrative time slots</span>
          </div>
          <div className="time-grid">
            {["10:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"].map((t) => (
              <Button
                variant="celestial"
                aria-pressed={time === t}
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
              : `${selectedService} · Bhaishree · ${mode} · ${time === "Now" ? "Instant consultation" : `${date} at ${time}`} (IST). This is a demonstration booking, not a confirmed appointment.`}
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
                  service: selectedService,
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

export function CalendarPage() {
  return <Shell title="Hindu calendar"><HinduCalendar /></Shell>;
}

export function BooksPage() {
  return <Shell title="Books"><section className="orbit-section orbit-mind" style={{ textAlign: "center" }}><BookOpenText aria-hidden="true" /><h3>Coming soon</h3><p>Sacred books and spiritual reading will be available here shortly.</p></section></Shell>;
}

export function AboutPage() {
  return <Shell title="About Bhaishree"><AboutContent /></Shell>;
}
