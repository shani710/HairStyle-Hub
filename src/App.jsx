import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";

const navigation = [
  { label: "Men", href: "#discover", filter: "Men" },
  { label: "Women", href: "#discover", filter: "Women" },
  { label: "Kids", href: "#discover", filter: "Kids" },
  { label: "Trending", href: "#discover", filter: "Trending" },
  { label: "Hair care", href: "#care" },
  { label: "The journal", href: "#journal" },
];

const styles = [
  {
    name: "The soft crop",
    category: "Men",
    description: "A little texture goes a long way.",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85",
    alt: "Barber carefully shaping a short textured haircut",
    time: "5 min read",
    id: "men",
  },
  {
    name: "A bob with room to move",
    category: "Women",
    description: "Easy shape, no special occasion required.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",
    alt: "Woman with a softly shaped, natural hairstyle",
    time: "4 min read",
    id: "women",
  },
  {
    name: "Little curls, big energy",
    category: "Kids",
    description: "A low-fuss cut that lets curls do their thing.",
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85",
    alt: "Smiling child with natural curls",
    time: "3 min read",
    id: "kids",
  },
  {
    name: "The modern shag",
    category: "Trending",
    description: "Soft layers and a fringe that grows out beautifully.",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",
    alt: "Fashion portrait with a relaxed, layered hairstyle",
    time: "6 min read",
    id: "trending",
  },
];

const journalEntries = [
  {
    category: "THE CUT",
    title: "25 Best Low Fade Haircuts for Men",
    date: "December 17, 2026",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1100&q=85",
    alt: "Barber finishing a modern low fade haircut",
    href: "#low-fade",
  },
  {
    category: "THE TREND EDIT",
    title: "20 Trending Hairstyles for Women",
    date: "December 17, 2026",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=85",
    alt: "Woman with a polished, modern hairstyle",
    href: "#trending-women",
  },
  {
    category: "THE KIDS EDIT",
    title: "20 Kids Haircut Styles",
    date: "December 17, 2026",
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1100&q=85",
    alt: "Child showing a natural, neatly styled haircut",
    href: "#kids-haircuts",
  },
];

const lowFadeStyles = [
  ["Classic Low Fade", "A clean taper that starts just above the ear.", "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=85"],
  ["Textured Crop", "Choppy length on top with a soft, low fade.", "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=700&q=85"],
  ["Low Fade Quiff", "A polished quiff with an easy everyday taper.", "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=700&q=85"],
  ["Buzz Cut Fade", "A close crop made sharper with a gradual blend.", "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=700&q=85"],
  ["Side Part Fade", "Classic structure with a modern, understated edge.", "https://images.unsplash.com/photo-1517832606299-7ae9b72a186d?auto=format&fit=crop&w=700&q=85"],
  ["Curly Top Fade", "Natural texture kept long above a tight fade.", "https://images.unsplash.com/photo-1536520002442-39764a41e987?auto=format&fit=crop&w=700&q=85"],
  ["Low Skin Fade", "Smooth scalp contrast with a controlled blend.", "https://images.unsplash.com/photo-1531384698654-7f6e477ca221?auto=format&fit=crop&w=700&q=85"],
  ["French Crop Fade", "A blunt fringe balances a softly faded back.", "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=85"],
  ["Pompadour Fade", "Volume at the front meets a clean low taper.", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85"],
  ["Wavy Fringe Fade", "Loose fringe texture over a neat low fade.", "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?auto=format&fit=crop&w=700&q=85"],
  ["Comb Over Fade", "A tailored comb-over with seamless side detail.", "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=700&q=85"],
  ["Tapered Afro Fade", "Shape and definition for naturally coily hair.", "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=700&q=85"],
  ["Slicked Back Fade", "An elongated top styled back over a crisp fade.", "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=85"],
  ["Short Textured Fringe", "A low-maintenance fringe with relaxed texture.", "https://images.unsplash.com/photo-1528892952291-009c663ce843?auto=format&fit=crop&w=700&q=85"],
  ["Low Fade Mullet", "Short sides, lived-in top, and a longer back.", "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=700&q=85"],
  ["Mohawk Fade", "A restrained mohawk that keeps the sides sharp.", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85"],
  ["Temple Fade", "A subtle fade concentrated around the temples.", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85"],
  ["Spiky Hair Fade", "Defined spikes for a playful, high-impact finish.", "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=700&q=85"],
  ["Drop Fade", "The fade dips behind the ear for extra contour.", "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?auto=format&fit=crop&w=700&q=85"],
  ["Mid-Length Sweep", "Airy length swept to one side with a low fade.", "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85"],
  ["Military Fade", "Minimal, practical, and exceptionally neat.", "https://images.unsplash.com/photo-1583864697784-a0efc8379f70?auto=format&fit=crop&w=700&q=85"],
  ["Messy Crop Fade", "Ruffled texture that looks better without overstyling.", "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=700&q=85"],
  ["Bro Flow Fade", "Longer layers that flow back into a low taper.", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85"],
  ["Hard Part Low Fade", "A precise shaved line adds definition.", "https://images.unsplash.com/photo-1506794771507-c9a7adf1eb3e?auto=format&fit=crop&w=700&q=85"],
  ["Low Fade with Beard", "Balanced facial hair makes the fade feel seamless.", "https://images.unsplash.com/photo-1530268729831-4b0b9e170218?auto=format&fit=crop&w=700&q=85"],
];

const trendingWomenStyles = [
  ["Butterfly Layers", "Airy face-framing layers with plenty of movement.", "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85"],
  ["Modern Shag", "Soft, lived-in layers and an easy fringe.", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85"],
  ["French Bob", "A chin-length bob with a subtle, undone finish.", "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=700&q=85"],
  ["Quiet Luxury Bob", "A polished blunt cut that falls around the jaw.", "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=85"],
  ["Curly Wolf Cut", "Short crown volume blends into playful curl lengths.", "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=85"],
  ["Slicked Back Bun", "A clean, smooth style that keeps hair secure.", "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=700&q=85"],
  ["Textured Pixie", "A short cut shaped with soft, piecey texture.", "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=85"],
  ["Italian Bob", "A fuller, rounded bob with structured ends.", "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=85"],
  ["Birkin Bangs", "Light fringe with loose, collarbone-grazing lengths.", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=85"],
  ["90s Flippy Ends", "Smooth layers turn outward for retro movement.", "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=700&q=85"],
  ["Coily Shaped Fro", "Balanced volume with strong natural texture.", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85"],
  ["Claw Clip Twist", "An effortless updo that works for medium lengths.", "https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?auto=format&fit=crop&w=700&q=85"],
  ["Layered Lob", "A long bob lifted by effortless face-framing layers.", "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=700&q=85"],
  ["Ribbon Braided Pony", "A neat ponytail finished with a soft ribbon detail.", "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=700&q=85"],
  ["Bouncy Blowout", "High shine and rounded volume from root to ends.", "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=700&q=85"],
  ["Side Swept Curls", "Defined curls with dramatic side volume.", "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=85"],
  ["Micro Fringe", "A bold short fringe paired with sleek lengths.", "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=700&q=85"],
  ["Soft Ballet Bun", "A polished low bun with face-framing softness.", "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?auto=format&fit=crop&w=700&q=85"],
  ["Copper Waves", "Deep, warm waves that make the cut feel vivid.", "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=700&q=85"],
  ["Grown-Out Layers", "Relaxed layers designed to look good between cuts.", "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=700&q=85"],
];

const kidsHaircuts = [
  ["Classic Buzz Cut", "A close, even cut that stays neat with almost no styling.", "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=700&q=85"],
  ["Textured Crop", "Short, soft texture that works for busy school mornings.", "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=700&q=85"],
  ["Kids Low Fade", "A clean low fade with an easy length left on top.", "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=85"],
  ["Side Part", "A simple, polished part for a tidy everyday look.", "https://images.unsplash.com/photo-1517832606299-7ae9b72a186d?auto=format&fit=crop&w=700&q=85"],
  ["Curly Top Fade", "Curls stay soft and defined above a neat fade.", "https://images.unsplash.com/photo-1536520002442-39764a41e987?auto=format&fit=crop&w=700&q=85"],
  ["Classic Taper", "Gradual sides and back keep the haircut balanced.", "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=700&q=85"],
  ["Short Curls", "Natural curls are shaped short for simple upkeep.", "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=85"],
  ["French Crop", "A straight, soft fringe pairs with clipped sides.", "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=85"],
  ["Crew Cut", "An even, practical cut with just enough length on top.", "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=700&q=85"],
  ["Spiky Short Hair", "A little product creates playful definition.", "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=700&q=85"],
  ["Long Top Short Sides", "Extra top length gives room for a simple sweep.", "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?auto=format&fit=crop&w=700&q=85"],
  ["Wavy Fringe", "A soft fringe lets natural waves fall across the forehead.", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85"],
  ["Bowl Cut", "A rounded outline brings back this clean, modern shape.", "https://images.unsplash.com/photo-1528892952291-009c663ce843?auto=format&fit=crop&w=700&q=85"],
  ["Afro Fade", "Coils stay full on top with a neatly faded outline.", "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=700&q=85"],
  ["Slick Back", "Short layers are combed back for a neat finish.", "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=85"],
  ["Caesar Cut", "A short, level fringe keeps styling quick and easy.", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85"],
  ["Drop Fade", "The fade curves neatly behind the ear.", "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?auto=format&fit=crop&w=700&q=85"],
  ["Messy Fringe", "A relaxed, tousled fringe works with natural movement.", "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=700&q=85"],
  ["Temple Fade", "Short sides highlight a soft crop through the top.", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85"],
  ["Mohawk Fade", "A compact mohawk shape keeps the sides controlled.", "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=700&q=85"],
];

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("strand-theme");
    return savedTheme
      ? savedTheme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [subscribed, setSubscribed] = useState(false);
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("strand-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const filteredStyles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return styles.filter((style) => {
      const matchesFilter = activeFilter === "All" || style.category === activeFilter;
      const matchesSearch =
        !query ||
        `${style.name} ${style.category} ${style.description}`.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  function handleSubscribe(event) {
    event.preventDefault();
    setSubscribed(true);
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    setMessageSent(true);
  }

  function handleNavigation(item) {
    if (item.filter) setActiveFilter(item.filter);
    closeMobileMenu();
  }

  return (
    <div className="min-h-screen bg-paper text-ink transition-colors duration-300 dark:bg-[#20211d] dark:text-[#f3f0e8]">
      <div className="announcement-bar">
        A good cut changes everything. <a href="#journal">Find your next one <ArrowRight size={13} /></a>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Strand home">
          strand<span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.label} href={item.href} onClick={() => handleNavigation(item)}>
              {item.label}
            </a>
          ))}
          <a className="about-nav-link" href="#about">
            About
          </a>
        </nav>

        <div className="header-actions">
          {searchOpen && (
            <label className="header-search">
              <span className="sr-only">Search hairstyles</span>
              <input
                autoFocus
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setSearchOpen(false);
                  if (event.key === "Enter") {
                    document.querySelector("#discover")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                placeholder="Find a style..."
              />
              <button
                type="button"
                aria-label="Close search"
                className="icon-button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
              >
                <X size={17} />
              </button>
            </label>
          )}
          {!searchOpen && (
            <button
              className="icon-button search-trigger"
              type="button"
              aria-label="Search hairstyles"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={18} strokeWidth={1.7} />
            </button>
          )}
          <button
            className="icon-button theme-toggle"
            type="button"
            aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
            onClick={() => setDarkMode((current) => !current)}
          >
            {darkMode ? <Sun size={18} strokeWidth={1.7} /> : <Moon size={18} strokeWidth={1.7} />}
          </button>
          <button
            className="icon-button mobile-menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((current) => !current)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <a className="contact-button" href="#contact">
            Say hello <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      {mobileMenuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {[...navigation, { label: "About us", href: "#about" }, { label: "Contact", href: "#contact" }].map(
            (item) => (
              <a key={item.label} href={item.href} onClick={() => handleNavigation(item)}>
                {item.label} <ArrowRight size={16} />
              </a>
            ),
          )}
        </nav>
      )}

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> GOOD HAIR, GOOD FEELING</p>
            <h1>Find your next<br />great <em>hair day.</em></h1>
            <p className="hero-description">
              Cuts worth saving. Advice worth keeping. A little inspiration for wherever your hair is headed.
            </p>
            <div className="hero-links">
              <a className="button-primary" href="#discover">
                Find your style <ArrowRight size={16} />
              </a>
              <a className="text-link" href="#about">
                A little about us <ArrowDown size={14} />
              </a>
            </div>
            <div className="hero-note">
              <div className="avatar-stack" aria-hidden="true">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=75" alt="" />
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=75" alt="" />
                <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=80&q=75" alt="" />
              </div>
              <p><strong>Good advice, no gatekeeping.</strong><br />For every head of hair.</p>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                className="hero-image"
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1300&q=90"
                alt="Woman with natural, softly styled hair in warm afternoon light"
              />
              <div className="hero-image-caption">
                <span>THE STYLE EDIT</span>
                <span>VOL. 04 — AUTUMN</span>
              </div>
            </div>
            <div className="hero-sticker" aria-label="Good hair, on your terms">
              <span>GOOD HAIR</span>
              <span>ON YOUR</span>
              <span>TERMS <span className="sticker-star">✳</span></span>
            </div>
            <div className="image-index">01 <span> / </span> 04</div>
          </div>
        </section>

        <section className="ticker" aria-label="Our philosophy">
          <div>
            <span>YOUR HAIR, YOUR CALL</span><i>✳</i><span>NO BAD HAIR DAYS REQUIRED</span><i>✳</i>
            <span>YOUR HAIR, YOUR CALL</span><i>✳</i><span>NO BAD HAIR DAYS REQUIRED</span><i>✳</i>
          </div>
        </section>

        <section className="discover-section section-wrap" id="discover">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A GOOD PLACE TO START</p>
              <h2>Find the cut <em>that feels like you.</em></h2>
            </div>
            <a className="text-link desktop-only" href="#journal">See all stories <ArrowRight size={15} /></a>
          </div>

          <div className="filter-row">
            <div className="filter-tabs" role="group" aria-label="Filter styles by category">
              {["All", "Men", "Women", "Kids", "Trending"].map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={activeFilter === filter ? "filter-tab active" : "filter-tab"}
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                >
                  {filter}
                </button>
              ))}
            </div>
            <span className="results-label">{filteredStyles.length} styles to explore</span>
          </div>

          {filteredStyles.length > 0 ? (
            <div className="style-grid">
              {filteredStyles.map((style, index) => (
                <a className="style-card" href="#journal" key={style.name}>
                  <div className="style-image-wrap">
                    <img src={style.image} alt={style.alt} loading="lazy" />
                    <span className="style-number">0{index + 1}</span>
                    <span className="style-arrow"><ArrowUpRight size={18} /></span>
                  </div>
                  <div className="style-meta"><span>{style.category}</span><span>{style.time}</span></div>
                  <h3>{style.name}</h3>
                  <p>{style.description}</p>
                </a>
              ))}
            </div>
          ) : (
            <div className="empty-search">
              <p>No styles found for “{searchQuery}”. Try a different search.</p>
              <button type="button" onClick={() => { setSearchQuery(""); setActiveFilter("All"); }}>
                Clear search
              </button>
            </div>
          )}
          <a className="text-link mobile-only" href="#journal">See all stories <ArrowRight size={15} /></a>
        </section>

        <section className="manifesto-section" id="about">
          <div className="manifesto-image">
            <img
              src="https://images.unsplash.com/photo-1520975958225-45b5b6b8e3b2?auto=format&fit=crop&w=1200&q=85"
              alt="Stylist working with a client's hair in a bright salon"
              loading="lazy"
            />
            <span className="photo-note">A GOOD CUT IS A CONVERSATION.</span>
          </div>
          <div className="manifesto-copy">
            <p className="eyebrow">A NOTE FROM STRAND</p>
            <h2>Not here to tell you what to do with your hair.</h2>
            <p>
              We’re here to help you figure out what you want. The cuts, the people, the small things that make getting ready feel a little more like yourself.
            </p>
            <a className="button-outline" href="#contact">A bit more about us <ArrowRight size={15} /></a>
            <span className="manifesto-mark">s.</span>
          </div>
        </section>

        <section className="care-section section-wrap" id="care">
          <div className="care-copy">
            <p className="eyebrow">THE EVERYDAY EDIT</p>
            <h2>A little care goes<br />a <em>long way.</em></h2>
            <p>Real-life hair advice from people who know their way around a good hair day.</p>
            <a className="text-link" href="#journal">Read our care notes <ArrowRight size={15} /></a>
          </div>
          <div className="care-list">
            <a href="#journal" className="care-item">
              <span className="care-index">01</span>
              <span><strong>Wash day, made simpler</strong><small>Build a routine that works with your hair, not against it.</small></span>
              <ArrowUpRight size={18} />
            </a>
            <a href="#journal" className="care-item">
              <span className="care-index">02</span>
              <span><strong>Heat styling, less the stress</strong><small>A few thoughtful swaps for healthier-looking ends.</small></span>
              <ArrowUpRight size={18} />
            </a>
            <a href="#journal" className="care-item">
              <span className="care-index">03</span>
              <span><strong>Make your cut last longer</strong><small>Easy ways to keep that just-left-the-salon feeling.</small></span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        <section className="journal-section" id="journal">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">FROM THE JOURNAL</p>
                <h2>Stories for <em>your next chapter.</em></h2>
              </div>
              <a className="text-link desktop-only" href="#contact">More from the journal <ArrowRight size={15} /></a>
            </div>
            <div className="journal-grid">
              {journalEntries.map((entry) => (
                <a className="journal-card" href={entry.href || "#contact"} key={entry.title}>
                  <div className="journal-image"><img src={entry.image} alt={entry.alt} loading="lazy" /><span><ArrowUpRight size={17} /></span></div>
                  <div className="journal-meta"><span>{entry.category}</span><span>{entry.date}</span></div>
                  <h3>{entry.title}</h3>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="low-fade-section section-wrap" id="low-fade">
          <div className="low-fade-heading">
            <div>
              <p className="eyebrow">THE STYLE GUIDE — MEN</p>
              <h2>25 Best Low Fade<br /><em>Haircuts for Men.</em></h2>
            </div>
            <p>
              Low fades keep the sides close without taking the style too far. They work with curls,
              crops, classic parts, and almost every length on top — just tell your barber where you
              want the fade to begin.
            </p>
          </div>

          <div className="low-fade-feature">
            <img
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1100&q=85"
              alt="Close view of a precisely blended low fade"
              loading="lazy"
            />
            <div>
              <span className="feature-label">THE SHORTLIST</span>
              <h3>A low fade should feel like it belongs to you.</h3>
              <p>
                Choose the top length first. The amount of texture, height, or length determines
                the overall mood; the fade simply gives it a sharper finish.
              </p>
            </div>
          </div>

          <div className="low-fade-list" aria-label="25 low fade haircut ideas">
            {lowFadeStyles.map(([name, description, image], index) => (
              <article className="low-fade-item" key={name}>
                <div className="low-fade-item-image">
                  <img src={image} alt={`${name} haircut`} loading="lazy" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="barber-tip">
            <p className="eyebrow">BEFORE YOU SIT DOWN</p>
            <h3>Bring a reference. Say how high you want the fade. Leave room for your barber’s judgment.</h3>
            <a className="text-link" href="#contact">Ask a hair question <ArrowRight size={15} /></a>
          </div>
        </section>

        <section className="trending-women-section section-wrap" id="trending-women">
          <div className="trending-women-heading">
            <div>
              <p className="eyebrow">THE TREND EDIT — WOMEN</p>
              <h2>20 Trending Hairstyles<br /><em>for Women.</em></h2>
            </div>
            <p>
              The styles making waves now share an easy, wearable feeling: soft layers, flattering
              shapes, and finishes that work beyond the salon chair.
            </p>
          </div>

          <div className="trending-women-grid" aria-label="20 trending women hairstyle ideas">
            {trendingWomenStyles.map(([name, description, image], index) => (
              <article className="trending-women-card" key={name}>
                <div className="trending-women-image">
                  <img src={image} alt={`${name} hairstyle`} loading="lazy" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <div className="barber-tip trending-tip">
            <p className="eyebrow">THE BEST NEXT STEP</p>
            <h3>Choose the shape for your hair type, then personalize the length and finish with your stylist.</h3>
            <a className="text-link" href="#contact">Plan your next cut <ArrowRight size={15} /></a>
          </div>
        </section>

        <section className="kids-haircuts-section section-wrap" id="kids-haircuts">
          <div className="kids-haircuts-heading">
            <div>
              <p className="eyebrow">THE KIDS EDIT — HAIRCUTS</p>
              <h2>20 Kids Haircut<br /><em>Styles.</em></h2>
            </div>
            <p>
              Comfortable, neat, and easy to maintain. These haircut ideas balance a polished shape
              with the natural texture and movement of kids’ hair.
            </p>
          </div>

          <div className="kids-haircuts-grid" aria-label="20 kids haircut styles">
            {kidsHaircuts.map(([name, description, image], index) => (
              <article className="kids-haircut-card" key={name}>
                <div className="kids-haircut-image">
                  <img src={image} alt={`${name} kids haircut`} loading="lazy" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <div className="barber-tip kids-tip">
            <p className="eyebrow">FOR A SMOOTHER CUT</p>
            <h3>Bring a clear reference and allow extra time for a comfortable first appointment.</h3>
            <a className="text-link" href="#contact">Ask a hair question <ArrowRight size={15} /></a>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-copy">
            <p className="eyebrow">WE’RE ALL EARS</p>
            <h2>Have a hair<br /><em>question?</em></h2>
            <p>Tell us what’s on your mind — a style question, a story idea, or just a very good hair day.</p>
            <a className="contact-email" href="mailto:hello@strand.studio">hello@strand.studio <ArrowUpRight size={15} /></a>
          </div>
          <div className="contact-form-wrap">
            {messageSent ? (
              <div className="contact-success"><Check size={20} /><span><strong>Message received.</strong><br />Thanks for getting in touch. We’ll be back to you soon.</span></div>
            ) : (
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <label>
                  <span>Your name</span>
                  <input type="text" name="name" autoComplete="name" placeholder="How should we call you?" required />
                </label>
                <label>
                  <span>Email address</span>
                  <input type="email" name="email" autoComplete="email" placeholder="Where can we reach you?" required />
                </label>
                <label>
                  <span>Your message</span>
                  <textarea name="message" rows="3" placeholder="Tell us a little more..." required />
                </label>
                <button className="button-primary" type="submit">Send us a note <ArrowRight size={16} /></button>
              </form>
            )}
          </div>
        </section>

        <section className="newsletter-section" id="newsletter">
          <div className="newsletter-inner">
            <div>
              <p className="eyebrow">A GOOD THING IN YOUR INBOX</p>
              <h2>Consider this your<br /><em>hair’s happy place.</em></h2>
            </div>
            <div className="newsletter-form-wrap">
              <p>Good reads, fresh cuts, and the occasional very good fringe. No noise.</p>
              {subscribed ? (
                <div className="success-message"><Check size={18} /> You’re on the list. Keep an eye on your inbox.</div>
              ) : (
                <form className="newsletter-form" onSubmit={handleSubscribe}>
                  <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
                  <input id="newsletter-email" type="email" placeholder="Your email address" required />
                  <button type="submit" aria-label="Subscribe to the newsletter"><ArrowRight size={19} /></button>
                </form>
              )}
              <span className="privacy-note">Just good hair things. Unsubscribe whenever.</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="wordmark" href="#home">strand<span>.</span></a>
            <p>Good hair, good feeling.<br />A little inspiration for every head.</p>
          </div>
          <div className="footer-links">
            <div><span>EXPLORE</span><a href="#discover" onClick={() => setActiveFilter("Men")}>Men’s hair</a><a href="#discover" onClick={() => setActiveFilter("Women")}>Women’s hair</a><a href="#discover" onClick={() => setActiveFilter("Kids")}>Kids’ hair</a><a href="#discover" onClick={() => setActiveFilter("Trending")}>Trending styles</a></div>
            <div><span>THE GOOD STUFF</span><a href="#care">Hair care</a><a href="#journal">The journal</a><a href="#about">About Strand</a><a href="#contact">Get in touch</a></div>
          </div>
          <a className="back-top" href="#home">Back to top <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Strand Studio</span><span>Made for good hair days, everywhere.</span>
          <div><a href="#contact">Instagram</a><a href="#contact">Pinterest</a></div>
        </div>
      </footer>
    </div>
  );
}

export default App;
