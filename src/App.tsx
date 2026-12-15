import { useEffect, useRef, useState } from "react";

/* ---------- reveal on scroll ---------- */
function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const els = node.querySelectorAll<HTMLElement>(".reveal");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

/* ---------- data ---------- */
const NAV = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Residences", href: "#residences" },
  { label: "Materials", href: "#materials" },
  { label: "Location", href: "#location" },
];

const PROJECTS = [
  {
    name: "The Luma Residence",
    place: "Comporta, Portugal",
    image: "/images/project-luma-1000.webp",
    srcSet:
      "/images/project-luma-600.webp 600w, /images/project-luma-1000.webp 1000w, /images/project-luma-1400.webp 1400w",
    sizes: "(min-width: 1024px) 55vw, 100vw",
    width: 1000,
    height: 1250,
    aspect: "aspect-[4/5]",
    note: "A study in light and limestone",
  },
  {
    name: "Casa del Sol",
    place: "Mallorca, Spain",
    image: "/images/project-sol-900.webp",
    srcSet:
      "/images/project-sol-600.webp 600w, /images/project-sol-900.webp 900w, /images/project-sol-1200.webp 1200w",
    sizes: "(min-width: 1024px) 40vw, 100vw",
    width: 900,
    height: 675,
    aspect: "aspect-[5/4]",
    note: "Where interior meets horizon",
  },
  {
    name: "The Dune House",
    place: "Algarve, Portugal",
    image: "/images/project-dune-900.webp",
    srcSet:
      "/images/project-dune-600.webp 600w, /images/project-dune-900.webp 900w, /images/project-dune-1200.webp 1200w",
    sizes: "(min-width: 1024px) 40vw, 100vw",
    width: 900,
    height: 675,
    aspect: "aspect-[4/5]",
    note: "Calm, grounded, elemental",
  },
];

const MATERIALS = [
  {
    title: "Portuguese limestone",
    text: "Hand-selected blocks, cut to honor the stone's natural grain. Each surface carries the memory of its origin.",
    image: "/images/material-stone-900.webp",
    srcSet:
      "/images/material-stone-600.webp 600w, /images/material-stone-900.webp 900w, /images/material-stone-1200.webp 1200w",
    sizes: "(min-width: 768px) 50vw, 100vw",
    width: 900,
    height: 1125,
  },
  {
    title: "Brushed oak & bronze",
    text: "Warm timber joinery paired with patinated bronze details, crafted by local ateliers to age with grace.",
    image: "/images/material-oak-900.webp",
    srcSet:
      "/images/material-oak-600.webp 600w, /images/material-oak-900.webp 900w, /images/material-oak-1200.webp 1200w",
    sizes: "(min-width: 768px) 50vw, 100vw",
    width: 900,
    height: 1125,
  },
];

type FloorKey = "ground" | "first" | "roof";
const FLOORS: {
  key: FloorKey;
  label: string;
  name: string;
  area: string;
  desc: string;
  features: string[];
}[] = [
  {
    key: "ground",
    label: "Ground",
    name: "The living plane",
    area: "286 m²",
    desc: "An open sequence of living, dining and kitchen spaces dissolving into the garden through full-height glass.",
    features: [
      "Double-height living room",
      "Chef's kitchen",
      "Guest suite",
      "Garden terrace",
    ],
  },
  {
    key: "first",
    label: "First",
    name: "The private retreat",
    area: "214 m²",
    desc: "Three suites oriented toward morning light, each with a private terrace and framed views of the landscape.",
    features: [
      "Primary suite",
      "Two bedroom suites",
      "Library nook",
      "Sunrise terrace",
    ],
  },
  {
    key: "roof",
    label: "Roof",
    name: "The open sky",
    area: "148 m²",
    desc: "A rooftop garden and lounge suspended above the pines, designed for long evenings and quiet horizons.",
    features: [
      "Rooftop garden",
      "Outdoor lounge",
      "Reflecting pool",
      "Summer kitchen",
    ],
  },
];

/* ---------- floor plan svg ---------- */
function FloorPlan({ floor }: { floor: FloorKey }) {
  // simple architectural plan drawings per floor
  return (
    <svg
      viewBox="0 0 720 480"
      className="w-full h-auto"
      aria-label={`Floor plan: ${floor} floor`}
    >
      <defs>
        <pattern
          id="hatch"
          patternUnits="userSpaceOnUse"
          width="8"
          height="8"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="8" stroke="#D6D0C8" strokeWidth="1" />
        </pattern>
      </defs>
      {/* outer boundary */}
      <rect
        x="60"
        y="60"
        width="600"
        height="360"
        fill="none"
        stroke="#1A1917"
        strokeWidth="2"
      />
      {/* inner walls common */}
      <line
        x1="300"
        y1="60"
        x2="300"
        y2="420"
        stroke="#1A1917"
        strokeWidth="1.2"
      />
      <line
        x1="60"
        y1="240"
        x2="300"
        y2="240"
        stroke="#1A1917"
        strokeWidth="1.2"
      />
      <line
        x1="300"
        y1="260"
        x2="660"
        y2="260"
        stroke="#1A1917"
        strokeWidth="1.2"
      />
      <line
        x1="480"
        y1="60"
        x2="480"
        y2="260"
        stroke="#1A1917"
        strokeWidth="1.2"
      />

      {floor === "ground" && (
        <g>
          {/* living area fill */}
          <rect
            x="302"
            y="62"
            width="356"
            height="196"
            fill="url(#hatch)"
            opacity="0.5"
          />
          {/* terrace */}
          <rect
            x="60"
            y="422"
            width="600"
            height="38"
            fill="none"
            stroke="#8A7E72"
            strokeWidth="1"
            strokeDasharray="6 4"
          />
          <text
            x="360"
            y="447"
            fontFamily="DM Sans, sans-serif"
            fontSize="10"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="2"
          >
            GARDEN TERRACE
          </text>
          {/* pool */}
          <rect
            x="500"
            y="320"
            width="130"
            height="70"
            rx="2"
            fill="#EAE6E0"
            stroke="#A89F93"
            strokeWidth="1"
          />
          <text
            x="565"
            y="360"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="1.5"
          >
            REFLECTING POOL
          </text>
          {/* labels */}
          <text
            x="480"
            y="155"
            fontFamily="Cormorant Garamond, serif"
            fontSize="22"
            fill="#1A1917"
            textAnchor="middle"
          >
            Living &amp; Dining
          </text>
          <text
            x="480"
            y="178"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="2"
          >
            72 M²
          </text>
          <text
            x="180"
            y="155"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Kitchen
          </text>
          <text
            x="180"
            y="176"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="2"
          >
            34 M²
          </text>
          <text
            x="180"
            y="335"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Guest Suite
          </text>
          <text
            x="180"
            y="356"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="2"
          >
            28 M²
          </text>
          <text
            x="390"
            y="345"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Gallery
          </text>
          {/* door swings */}
          <path
            d="M300 200 A30 30 0 0 1 330 230"
            fill="none"
            stroke="#A89F93"
            strokeWidth="0.8"
          />
          <path
            d="M300 300 A30 30 0 0 0 330 270"
            fill="none"
            stroke="#A89F93"
            strokeWidth="0.8"
          />
          {/* stairs */}
          <g transform="translate(320,280)">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <line
                key={i}
                x1={i * 12}
                y1="0"
                x2={i * 12}
                y2="60"
                stroke="#A89F93"
                strokeWidth="0.8"
              />
            ))}
            <rect
              x="0"
              y="0"
              width="96"
              height="60"
              fill="none"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <text
              x="48"
              y="35"
              fontFamily="DM Sans, sans-serif"
              fontSize="8"
              fill="#8A7E72"
              textAnchor="middle"
              letterSpacing="1"
            >
              STAIR
            </text>
          </g>
          {/* compass */}
          <g transform="translate(620,100)">
            <circle
              cx="0"
              cy="0"
              r="18"
              fill="none"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <line
              x1="0"
              y1="-14"
              x2="0"
              y2="14"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <line
              x1="-14"
              y1="0"
              x2="14"
              y2="0"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <polygon points="0,-14 -3,-4 3,-4" fill="#1A1917" />
            <text
              x="0"
              y="-22"
              fontFamily="DM Sans, sans-serif"
              fontSize="8"
              fill="#1A1917"
              textAnchor="middle"
            >
              N
            </text>
          </g>
        </g>
      )}

      {floor === "first" && (
        <g>
          <rect
            x="62"
            y="62"
            width="236"
            height="176"
            fill="url(#hatch)"
            opacity="0.45"
          />
          <rect
            x="302"
            y="62"
            width="176"
            height="196"
            fill="url(#hatch)"
            opacity="0.25"
          />
          <line
            x1="480"
            y1="260"
            x2="480"
            y2="420"
            stroke="#1A1917"
            strokeWidth="1.2"
          />
          <text
            x="180"
            y="150"
            fontFamily="Cormorant Garamond, serif"
            fontSize="22"
            fill="#1A1917"
            textAnchor="middle"
          >
            Primary Suite
          </text>
          <text
            x="180"
            y="173"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="2"
          >
            48 M²
          </text>
          <text
            x="390"
            y="155"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Suite II
          </text>
          <text
            x="390"
            y="176"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="2"
          >
            32 M²
          </text>
          <text
            x="570"
            y="165"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Suite III
          </text>
          <text
            x="570"
            y="186"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="2"
          >
            30 M²
          </text>
          <text
            x="180"
            y="335"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Library
          </text>
          <text
            x="390"
            y="345"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Terrace
          </text>
          <text
            x="570"
            y="345"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Dressing
          </text>
          {/* terrace balcony */}
          <rect
            x="302"
            y="422"
            width="176"
            height="38"
            fill="none"
            stroke="#8A7E72"
            strokeWidth="1"
            strokeDasharray="6 4"
          />
          <text
            x="390"
            y="447"
            fontFamily="DM Sans, sans-serif"
            fontSize="10"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="2"
          >
            SUNRISE TERRACE
          </text>
          {/* stairs */}
          <g transform="translate(320,280)">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <line
                key={i}
                x1={i * 12}
                y1="0"
                x2={i * 12}
                y2="60"
                stroke="#A89F93"
                strokeWidth="0.8"
              />
            ))}
            <rect
              x="0"
              y="0"
              width="96"
              height="60"
              fill="none"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <text
              x="48"
              y="35"
              fontFamily="DM Sans, sans-serif"
              fontSize="8"
              fill="#8A7E72"
              textAnchor="middle"
              letterSpacing="1"
            >
              STAIR
            </text>
          </g>
          <g transform="translate(620,100)">
            <circle
              cx="0"
              cy="0"
              r="18"
              fill="none"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <line
              x1="0"
              y1="-14"
              x2="0"
              y2="14"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <line
              x1="-14"
              y1="0"
              x2="14"
              y2="0"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <polygon points="0,-14 -3,-4 3,-4" fill="#1A1917" />
            <text
              x="0"
              y="-22"
              fontFamily="DM Sans, sans-serif"
              fontSize="8"
              fill="#1A1917"
              textAnchor="middle"
            >
              N
            </text>
          </g>
        </g>
      )}

      {floor === "roof" && (
        <g>
          {/* open roof garden */}
          <rect
            x="62"
            y="62"
            width="416"
            height="356"
            fill="url(#hatch)"
            opacity="0.35"
          />
          <line
            x1="480"
            y1="260"
            x2="480"
            y2="420"
            stroke="#1A1917"
            strokeWidth="1.2"
          />
          {/* planted areas */}
          <ellipse
            cx="180"
            cy="160"
            rx="80"
            ry="55"
            fill="#E3DDD5"
            stroke="#A89F93"
            strokeWidth="0.8"
          />
          <ellipse
            cx="210"
            cy="180"
            rx="35"
            ry="25"
            fill="none"
            stroke="#A89F93"
            strokeWidth="0.6"
          />
          <text
            x="180"
            y="155"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#7A6A5A"
            textAnchor="middle"
            letterSpacing="1.5"
          >
            NATIVE
          </text>
          <text
            x="180"
            y="170"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#7A6A5A"
            textAnchor="middle"
            letterSpacing="1.5"
          >
            GARDEN
          </text>
          {/* outdoor lounge */}
          <rect
            x="330"
            y="100"
            width="120"
            height="90"
            fill="none"
            stroke="#A89F93"
            strokeWidth="1"
          />
          <text
            x="390"
            y="145"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Lounge
          </text>
          <text
            x="390"
            y="166"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="2"
          >
            38 M²
          </text>
          {/* pool */}
          <rect
            x="120"
            y="300"
            width="180"
            height="80"
            rx="2"
            fill="#EAE6E0"
            stroke="#A89F93"
            strokeWidth="1"
          />
          <text
            x="210"
            y="345"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="1.5"
          >
            REFLECTING POOL
          </text>
          <text
            x="570"
            y="165"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Summer
          </text>
          <text
            x="570"
            y="188"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Kitchen
          </text>
          <text
            x="570"
            y="345"
            fontFamily="Cormorant Garamond, serif"
            fontSize="20"
            fill="#1A1917"
            textAnchor="middle"
          >
            Sky Deck
          </text>
          <text
            x="570"
            y="366"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="2"
          >
            52 M²
          </text>
          {/* pergola lines */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={i}
              x1={330 + i * 20}
              y1="280"
              x2={330 + i * 20}
              y2="400"
              stroke="#CFC8BE"
              strokeWidth="1"
            />
          ))}
          <text
            x="390"
            y="345"
            fontFamily="DM Sans, sans-serif"
            fontSize="9"
            fill="#8A7E72"
            textAnchor="middle"
            letterSpacing="1.5"
          >
            PERGOLA
          </text>
          {/* stairs */}
          <g transform="translate(500,280)">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line
                key={i}
                x1={i * 12}
                y1="0"
                x2={i * 12}
                y2="60"
                stroke="#A89F93"
                strokeWidth="0.8"
              />
            ))}
            <rect
              x="0"
              y="0"
              width="72"
              height="60"
              fill="none"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <text
              x="36"
              y="35"
              fontFamily="DM Sans, sans-serif"
              fontSize="8"
              fill="#8A7E72"
              textAnchor="middle"
              letterSpacing="1"
            >
              STAIR
            </text>
          </g>
          <g transform="translate(620,100)">
            <circle
              cx="0"
              cy="0"
              r="18"
              fill="none"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <line
              x1="0"
              y1="-14"
              x2="0"
              y2="14"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <line
              x1="-14"
              y1="0"
              x2="14"
              y2="0"
              stroke="#A89F93"
              strokeWidth="0.8"
            />
            <polygon points="0,-14 -3,-4 3,-4" fill="#1A1917" />
            <text
              x="0"
              y="-22"
              fontFamily="DM Sans, sans-serif"
              fontSize="8"
              fill="#1A1917"
              textAnchor="middle"
            >
              N
            </text>
          </g>
        </g>
      )}

      {/* dimension marks */}
      <line
        x1="60"
        y1="40"
        x2="660"
        y2="40"
        stroke="#A89F93"
        strokeWidth="0.6"
      />
      <line
        x1="60"
        y1="34"
        x2="60"
        y2="46"
        stroke="#A89F93"
        strokeWidth="0.6"
      />
      <line
        x1="660"
        y1="34"
        x2="660"
        y2="46"
        stroke="#A89F93"
        strokeWidth="0.6"
      />
      <text
        x="360"
        y="34"
        fontFamily="DM Sans, sans-serif"
        fontSize="9"
        fill="#8A7E72"
        textAnchor="middle"
        letterSpacing="1.5"
      >
        24.0 M
      </text>
      <line
        x1="40"
        y1="60"
        x2="40"
        y2="420"
        stroke="#A89F93"
        strokeWidth="0.6"
      />
      <line
        x1="34"
        y1="60"
        x2="46"
        y2="60"
        stroke="#A89F93"
        strokeWidth="0.6"
      />
      <line
        x1="34"
        y1="420"
        x2="46"
        y2="420"
        stroke="#A89F93"
        strokeWidth="0.6"
      />
      <text
        x="28"
        y="245"
        fontFamily="DM Sans, sans-serif"
        fontSize="9"
        fill="#8A7E72"
        textAnchor="middle"
        letterSpacing="1.5"
        transform="rotate(-90 28 245)"
      >
        14.5 M
      </text>
    </svg>
  );
}

function App() {
  const rootRef = useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFloor, setActiveFloor] = useState<FloorKey>("ground");
  const [scrolled, setScrolled] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const activeFloorData = FLOORS.find((f) => f.key === activeFloor)!;

  return (
    <div ref={rootRef} className="bg-paper text-ink font-sans">
      {/* ==================== NAV ==================== */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${
          scrolled
            ? "bg-paper/92 backdrop-blur-md text-ink shadow-[0_1px_0_rgba(26,25,23,0.06)]"
            : "bg-transparent text-paper"
        }`}
      >
        <div className="mx-auto max-w-[1800px] px-6 sm:px-10 lg:px-16 h-20 lg:h-24 flex items-center justify-between">
          <a
            href="#top"
            className={`font-serif text-[28px] sm:text-[32px] tracking-[0.08em] leading-none font-medium relative z-10 transition-colors duration-300 ${
              menuOpen ? "text-ink" : ""
            }`}
          >
            ATELIER
          </a>

          <nav
            className="hidden md:flex items-center gap-8 lg:gap-12"
            aria-label="Primary"
          >
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-[13px] tracking-[0.14em] uppercase transition-colors duration-300 ${
                  scrolled
                    ? "text-ink-muted hover:text-ink"
                    : "text-paper/80 hover:text-paper"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className={`text-[13px] tracking-[0.14em] uppercase ml-2 pb-0.5 border-b transition-colors duration-300 ${
                scrolled
                  ? "border-ink/40 text-ink hover:border-ink"
                  : "border-paper/50 text-paper hover:border-paper"
              }`}
            >
              Inquire
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden relative z-10 w-10 h-10 flex flex-col items-center justify-center gap-[6px]"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              className={`block h-px w-6 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px] bg-ink" : scrolled ? "bg-ink" : "bg-paper"}`}
            />
            <span
              className={`block h-px w-6 transition-all duration-300 ${menuOpen ? "opacity-0 bg-ink" : scrolled ? "bg-ink" : "bg-paper"}`}
            />
            <span
              className={`block h-px w-6 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px] bg-ink" : scrolled ? "bg-ink" : "bg-paper"}`}
            />
          </button>
        </div>

        {/* mobile menu */}
        <div
          id="mobile-nav"
          className={`md:hidden absolute top-0 left-0 w-full bg-paper text-ink transition-all duration-500 ${
            menuOpen
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="px-6 pt-28 pb-10 flex flex-col gap-6">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-[32px] leading-none text-ink-soft hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex self-start text-[13px] tracking-[0.14em] uppercase text-ink border-b border-ink/40 pb-1"
            >
              Inquire
            </a>
          </div>
        </div>
      </header>

      {/* ==================== HERO ==================== */}
      <section
        id="top"
        className="relative min-h-[100svh] flex items-end overflow-hidden bg-ink"
      >
        <div className="absolute inset-0">
          <img
            src="/images/hero-1600.webp"
            srcSet="/images/hero-800.webp 800w, /images/hero-1200.webp 1200w, /images/hero-1600.webp 1600w, /images/hero-2000.webp 2000w"
            sizes="100vw"
            width={1600}
            height={1067}
            alt="A sculptural modern residence bathed in warm evening light, surrounded by landscape"
            className="w-full h-full object-cover object-[center_40%]"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1917]/75 via-[#1A1917]/25 to-[#1A1917]/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1917]/55 via-[#1A1917]/10 to-transparent" />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1800px] px-6 sm:px-10 lg:px-16 pb-10 sm:pb-14 lg:pb-20 pt-32">
          <div className="max-w-[980px]">
            <p className="hero-fade hero-fade-d1 text-paper/75 text-[12px] sm:text-[13px] tracking-[0.28em] uppercase mb-6 sm:mb-8 font-sans">
              Architectural Development
            </p>
            <h1 className="hero-fade hero-fade-d2 font-serif text-paper text-[clamp(2.4rem,11.5vw,9.25rem)] leading-[0.88] tracking-[-0.03em] font-normal m-0">
              <span className="block">SPACE.</span>
              <span className="block pl-[0.06em] sm:pl-[0.28em] italic font-normal">
                REIMAGINED.
              </span>
            </h1>
            <div className="hero-line mt-8 sm:mt-10 h-px w-28 sm:w-40 bg-paper/50 origin-left" />
            <div className="mt-8 sm:mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8 md:gap-16">
              <p className="hero-fade hero-fade-d3 text-paper/80 text-[16px] sm:text-[17px] leading-[1.8] max-w-[440px] font-light">
                Contemporary residences shaped by light, landscape and the quiet
                confidence of enduring craft.
              </p>
              <div className="hero-fade hero-fade-d4 flex items-center gap-8 md:gap-10">
                <a
                  href="#residences"
                  className="group inline-flex items-center gap-4 text-paper text-[13px] tracking-[0.18em] uppercase"
                >
                  <span className="border-b border-paper/50 pb-1 group-hover:border-paper transition-colors duration-300">
                    Explore the Residence
                  </span>
                  <span
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-paper/35 group-hover:border-paper/80 group-hover:translate-x-1 transition-all duration-300"
                    aria-hidden="true"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="stroke-current"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" strokeWidth="1" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero-fade hero-fade-d5 mt-14 sm:mt-20 flex items-end justify-between text-paper/60 text-[11px] tracking-[0.2em] uppercase">
            <span className="hidden sm:block">Comporta, Portugal</span>
            <div className="flex items-center gap-4">
              <span className="block w-8 h-px bg-paper/40" aria-hidden="true" />
              <span>Scroll</span>
            </div>
            <span className="hidden sm:block">40.7633° N, 8.7767° W</span>
          </div>
        </div>
      </section>

      {/* ==================== PHILOSOPHY ==================== */}
      <section
        id="philosophy"
        className="bg-paper px-6 sm:px-10 lg:px-16 py-20 sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[1800px]">
          <div className="reveal flex items-center gap-6 mb-14 lg:mb-20">
            <span className="text-[12px] tracking-[0.22em] uppercase text-ink-muted font-sans">
              The Philosophy
            </span>
            <span className="flex-1 h-px bg-line" aria-hidden="true" />
            <span className="text-[12px] tracking-[0.18em] text-ink-muted font-sans hidden sm:block">
              01
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <h2 className="reveal font-serif text-[40px] sm:text-[56px] lg:text-[76px] xl:text-[88px] leading-[0.96] tracking-[-0.025em] text-ink font-normal max-w-[980px]">
                Architecture that listens to the land,
                <span className="text-taupe"> then speaks softly.</span>
              </h2>

              <div className="reveal reveal-delay-1 mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 max-w-[760px]">
                <p className="text-[16px] leading-[1.9] text-ink-muted">
                  ATELIER creates homes as living compositions. Every line is
                  drawn in conversation with its setting, every volume shaped to
                  hold light, silence, and the rhythm of daily life.
                </p>
                <p className="text-[16px] leading-[1.9] text-ink-muted">
                  We believe luxury is not excess. It is the precision of
                  proportion, the honesty of materials, and the feeling that a
                  space was always meant to be there.
                </p>
              </div>

              <div className="reveal reveal-delay-2 mt-14 lg:mt-20 flex flex-wrap gap-x-14 gap-y-8 sm:gap-x-20 border-t border-line pt-8">
                <div>
                  <p className="font-serif text-[40px] sm:text-[48px] leading-none text-ink">
                    12
                  </p>
                  <p className="mt-3 text-[12px] tracking-[0.18em] uppercase text-ink-muted">
                    Residences crafted
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[40px] sm:text-[48px] leading-none text-ink">
                    8
                  </p>
                  <p className="mt-3 text-[12px] tracking-[0.18em] uppercase text-ink-muted">
                    Years of practice
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[40px] sm:text-[48px] leading-none text-ink">
                    100%
                  </p>
                  <p className="mt-3 text-[12px] tracking-[0.18em] uppercase text-ink-muted">
                    Site-specific design
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 reveal reveal-delay-2">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden bg-stone">
                  <img
                    src="/images/philosophy-900.webp"
                    srcSet="/images/philosophy-600.webp 600w, /images/philosophy-900.webp 900w, /images/philosophy-1200.webp 1200w"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    width={900}
                    height={1125}
                    alt="Sunlit architectural interior with warm stone surfaces and clean lines"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="mt-4 text-[12px] tracking-[0.14em] uppercase text-ink-muted flex items-center justify-between gap-4">
                  <span>The Luma Residence</span>
                  <span className="text-taupe">Comporta</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== GALLERY / RESIDENCES ==================== */}
      <section
        id="residences"
        className="bg-paper px-6 sm:px-10 lg:px-16 pb-20 sm:pb-28 lg:pb-36"
      >
        <div className="mx-auto max-w-[1800px]">
          <div className="reveal flex items-end justify-between gap-8 mb-12 lg:mb-16 border-t border-line pt-8">
            <div>
              <span className="text-[12px] tracking-[0.22em] uppercase text-ink-muted font-sans block mb-5">
                Selected Residences
              </span>
              <h2 className="font-serif text-[38px] sm:text-[52px] lg:text-[64px] leading-[0.95] tracking-[-0.02em] text-ink font-normal">
                Built for the way <span className="italic">you live.</span>
              </h2>
            </div>
            <p className="hidden lg:block text-[14px] leading-[1.8] text-ink-muted max-w-[320px] pb-2">
              Each residence is a singular response to its place, its climate,
              and the people who will call it home.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Project 1 - large */}
            <article className="reveal lg:col-span-7 group">
              <a
                href="#contact"
                className="block"
                aria-label="Inquire about The Luma Residence"
              >
                <div className="overflow-hidden bg-stone aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
                  <img
                    src={PROJECTS[0].image}
                    srcSet={PROJECTS[0].srcSet}
                    sizes={PROJECTS[0].sizes}
                    width={PROJECTS[0].width}
                    height={PROJECTS[0].height}
                    alt="The Luma Residence: a modern architectural living space with warm light and natural materials"
                    className="w-full h-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </a>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <p className="font-serif text-[28px] sm:text-[34px] leading-none text-ink">
                    {PROJECTS[0].name}
                  </p>
                  <p className="mt-2 text-[13px] tracking-[0.08em] text-ink-muted">
                    {PROJECTS[0].place}
                  </p>
                </div>
                <p className="text-[12px] tracking-[0.14em] uppercase text-taupe pt-2 text-right hidden sm:block">
                  {PROJECTS[0].note}
                </p>
              </div>
            </article>

            {/* Project 2 & 3 - stacked */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">
              <article className="reveal reveal-delay-1 group">
                <a
                  href="#contact"
                  className="block"
                  aria-label="Inquire about Casa del Sol"
                >
                  <div className="overflow-hidden bg-stone aspect-[4/3]">
                    <img
                      src={PROJECTS[1].image}
                      srcSet={PROJECTS[1].srcSet}
                      sizes={PROJECTS[1].sizes}
                      width={PROJECTS[1].width}
                      height={PROJECTS[1].height}
                      alt="Casa del Sol: open living interior with natural light and minimalist furnishings"
                      className="w-full h-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </a>
                <div className="mt-4 flex items-start justify-between gap-6">
                  <div>
                    <p className="font-serif text-[24px] sm:text-[28px] leading-none text-ink">
                      {PROJECTS[1].name}
                    </p>
                    <p className="mt-2 text-[13px] tracking-[0.08em] text-ink-muted">
                      {PROJECTS[1].place}
                    </p>
                  </div>
                  <p className="text-[12px] tracking-[0.14em] uppercase text-taupe pt-1 text-right hidden sm:block">
                    {PROJECTS[1].note}
                  </p>
                </div>
              </article>

              <article className="reveal reveal-delay-2 group">
                <a
                  href="#contact"
                  className="block"
                  aria-label="Inquire about The Dune House"
                >
                  <div className="overflow-hidden bg-stone aspect-[4/3]">
                    <img
                      src={PROJECTS[2].image}
                      srcSet={PROJECTS[2].srcSet}
                      sizes={PROJECTS[2].sizes}
                      width={PROJECTS[2].width}
                      height={PROJECTS[2].height}
                      alt="The Dune House: serene minimalist interior with soft textures and warm tones"
                      className="w-full h-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </a>
                <div className="mt-4 flex items-start justify-between gap-6">
                  <div>
                    <p className="font-serif text-[24px] sm:text-[28px] leading-none text-ink">
                      {PROJECTS[2].name}
                    </p>
                    <p className="mt-2 text-[13px] tracking-[0.08em] text-ink-muted">
                      {PROJECTS[2].place}
                    </p>
                  </div>
                  <p className="text-[12px] tracking-[0.14em] uppercase text-taupe pt-1 text-right hidden sm:block">
                    {PROJECTS[2].note}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FULL-WIDTH PHOTO ==================== */}
      <section className="relative bg-ink text-paper">
        <div className="relative h-[70vh] sm:h-[78vh] lg:h-[88vh] min-h-[520px] overflow-hidden">
          <img
            src="/images/dusk-1600.webp"
            srcSet="/images/dusk-800.webp 800w, /images/dusk-1200.webp 1200w, /images/dusk-1600.webp 1600w, /images/dusk-2000.webp 2000w"
            sizes="100vw"
            width={1600}
            height={900}
            alt="A modern sculptural residence at dusk, its windows glowing warmly against the landscape"
            className="w-full h-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1917]/55 via-transparent to-[#1A1917]/10" />
          <div className="absolute inset-x-0 bottom-0 px-6 sm:px-10 lg:px-16 pb-8 sm:pb-12 lg:pb-16">
            <div className="mx-auto max-w-[1800px] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
              <p className="reveal font-serif text-[30px] sm:text-[42px] lg:text-[56px] leading-[1.05] tracking-[-0.02em] max-w-[720px] text-paper">
                Where the day slows down,
                <span className="block text-paper/70 italic">
                  and the house begins to glow.
                </span>
              </p>
              <p className="reveal reveal-delay-1 text-[12px] tracking-[0.2em] uppercase text-paper/70 shrink-0">
                The Luma Residence, dusk
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FLOOR PLAN ==================== */}
      <section
        id="plan"
        className="bg-[#EFEBE6] px-6 sm:px-10 lg:px-16 py-20 sm:py-28 lg:py-36 overflow-hidden"
      >
        <div className="mx-auto max-w-[1800px]">
          <div className="reveal flex items-center gap-6 mb-14 lg:mb-20">
            <span className="text-[12px] tracking-[0.22em] uppercase text-ink-muted font-sans">
              The Residence
            </span>
            <span className="flex-1 h-px bg-line" aria-hidden="true" />
            <span className="text-[12px] tracking-[0.18em] text-ink-muted font-sans hidden sm:block">
              02
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 reveal">
              <h2 className="font-serif text-[40px] sm:text-[52px] lg:text-[60px] leading-[0.96] tracking-[-0.02em] text-ink font-normal">
                A home composed
                <span className="block text-taupe italic">
                  in three movements.
                </span>
              </h2>
              <p className="mt-8 text-[16px] leading-[1.9] text-ink-muted max-w-[400px]">
                Each level of the Luma Residence is shaped around a different
                quality of life: gathering, retreat, and open sky.
              </p>

              <div
                className="mt-10 grid grid-cols-3 gap-2 sm:gap-3 lg:flex lg:flex-col"
                role="tablist"
                aria-label="Floor levels"
              >
                {FLOORS.map((f) => {
                  const active = activeFloor === f.key;
                  return (
                    <button
                      key={f.key}
                      role="tab"
                      aria-selected={active}
                      aria-controls="floorplan-panel"
                      id={`floor-tab-${f.key}`}
                      onClick={() => setActiveFloor(f.key)}
                      className={`group flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-5 py-3 sm:py-4 text-left transition-colors duration-300 border-b min-w-0 ${
                        active
                          ? "border-ink text-ink"
                          : "border-line text-ink-muted hover:text-ink"
                      }`}
                    >
                      <span
                        className={`text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] uppercase sm:w-16 ${active ? "text-bronze" : "text-taupe"}`}
                      >
                        {f.label}
                      </span>
                      <span className="font-serif text-[22px] sm:text-[26px] leading-none hidden lg:inline">
                        {f.name}
                      </span>
                      <span
                        className={`sm:ml-auto text-[11px] sm:text-[12px] tracking-[0.08em] sm:tracking-[0.1em] transition-opacity duration-300 ${active ? "opacity-100" : "opacity-70 lg:opacity-0 lg:group-hover:opacity-50"}`}
                      >
                        {f.area}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                id="floorplan-panel"
                role="tabpanel"
                aria-labelledby={`floor-tab-${activeFloor}`}
                className="mt-10"
              >
                <p className="text-[12px] tracking-[0.18em] uppercase text-taupe mb-3">
                  Level overview
                </p>
                <p className="font-serif text-[28px] sm:text-[32px] leading-[1.15] text-ink mb-4">
                  {activeFloorData.name}
                </p>
                <p className="text-[15px] leading-[1.9] text-ink-muted max-w-[400px]">
                  {activeFloorData.desc}
                </p>
                <div className="mt-8 grid grid-cols-1 min-[420px]:grid-cols-2 gap-x-6 gap-y-3">
                  {activeFloorData.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-3 text-[14px] text-ink-soft"
                    >
                      <span
                        className="mt-[9px] block w-3 h-px bg-bronze/70 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-8 text-[13px] text-ink-muted">
                  <span className="text-ink font-medium">
                    {activeFloorData.area}
                  </span>
                  <span className="mx-3 text-line">|</span>
                  <span>Interior area</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 reveal reveal-delay-1">
              <div className="bg-paper border border-line/70 p-5 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-6">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-ink-muted">
                    Floor plan <span className="text-taupe mx-2">/</span>{" "}
                    {activeFloorData.label} level
                  </p>
                  <p className="text-[11px] tracking-[0.14em] uppercase text-taupe">
                    Scale 1:100
                  </p>
                </div>
                <FloorPlan floor={activeFloor} />
              </div>
              <p className="mt-4 text-[12px] text-ink-muted leading-[1.7] max-w-[520px]">
                Plans are illustrative and represent the architectural intent of
                the Luma Residence. Final layouts may be tailored to site and
                client.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MATERIALS ==================== */}
      <section
        id="materials"
        className="bg-paper px-6 sm:px-10 lg:px-16 py-20 sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[1800px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-14 lg:mb-20">
            <div className="lg:col-span-5 reveal">
              <span className="text-[12px] tracking-[0.22em] uppercase text-ink-muted font-sans block mb-5">
                Materials & Craft
              </span>
              <h2 className="font-serif text-[40px] sm:text-[52px] lg:text-[64px] leading-[0.96] tracking-[-0.02em] text-ink font-normal">
                Made to be felt,
                <span className="block italic text-taupe">not just seen.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 reveal reveal-delay-1 flex items-end">
              <p className="text-[16px] sm:text-[17px] leading-[1.9] text-ink-muted max-w-[560px]">
                We work with a restrained palette of honest materials. Stone
                that cools the summer air. Timber that warms the hand. Metal
                that gathers a quiet patina over time. Every detail is resolved
                with care, so the whole feels effortless.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {MATERIALS.map((m, i) => (
              <article
                key={m.title}
                className={`reveal ${i === 1 ? "reveal-delay-1 md:mt-16 lg:mt-24" : ""}`}
              >
                <div className="overflow-hidden bg-stone aspect-[4/5]">
                  <img
                    src={m.image}
                    srcSet={m.srcSet}
                    sizes={m.sizes}
                    width={m.width}
                    height={m.height}
                    alt={m.title}
                    className="w-full h-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-6 max-w-[420px]">
                  <p className="font-serif text-[28px] sm:text-[32px] leading-none text-ink mb-3">
                    {m.title}
                  </p>
                  <p className="text-[15px] leading-[1.85] text-ink-muted">
                    {m.text}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="reveal mt-16 lg:mt-24 border-t border-line pt-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">
            <p className="text-[13px] tracking-[0.14em] uppercase text-ink-muted">
              The craft
            </p>
            <p className="font-serif text-[24px] sm:text-[30px] lg:text-[36px] leading-[1.3] text-ink-soft max-w-[980px]">
              From the first sketch to the final joinery, we work with master
              builders and local artisans who understand that{" "}
              <span className="text-ink">
                a beautiful home is built, not just drawn.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* ==================== LOCATION ==================== */}
      <section
        id="location"
        className="bg-ink text-paper px-6 sm:px-10 lg:px-16 py-20 sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[1800px]">
          <div className="reveal flex items-center gap-6 mb-14 lg:mb-20">
            <span className="text-[12px] tracking-[0.22em] uppercase text-paper/55 font-sans">
              The Setting
            </span>
            <span className="flex-1 h-px bg-paper/15" aria-hidden="true" />
            <span className="text-[12px] tracking-[0.18em] text-paper/45 font-sans hidden sm:block">
              03
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-5 reveal">
              <p className="text-[13px] tracking-[0.16em] uppercase text-paper/55 mb-5">
                Comporta, Portugal
              </p>
              <h2 className="font-serif text-[42px] sm:text-[56px] lg:text-[72px] leading-[0.95] tracking-[-0.02em] text-paper font-normal">
                A rare place
                <span className="block italic text-[#CFC6BA]">
                  between pines and sea.
                </span>
              </h2>
              <p className="mt-8 text-[16px] leading-[1.9] text-paper/68 max-w-[440px]">
                Set along Portugal's wild Atlantic coast, Comporta is a
                landscape of rice fields, sand dunes and umbrella pines. A place
                that has kept its quiet, and asks the same of its architecture.
              </p>

              <div className="mt-12 space-y-0 border-t border-paper/15">
                {[
                  { place: "Comporta beach", time: "8 min" },
                  { place: "Lisbon", time: "1 hr 15 min" },
                  { place: "Comporta village", time: "5 min" },
                  { place: "Lisbon Airport", time: "1 hr 20 min" },
                ].map((row) => (
                  <div
                    key={row.place}
                    className="flex items-baseline justify-between gap-6 py-4 border-b border-paper/10"
                  >
                    <span className="text-[15px] text-paper/80">
                      {row.place}
                    </span>
                    <span className="text-[13px] tracking-[0.08em] text-paper/50">
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 reveal reveal-delay-1">
              <div className="relative bg-[#232220] border border-paper/10 p-4 min-[420px]:p-6 sm:p-10 lg:p-12 min-h-[300px] min-[420px]:min-h-[420px] sm:min-h-[520px] overflow-hidden">
                {/* stylized map */}
                <svg
                  viewBox="0 0 800 520"
                  className="w-full h-full"
                  aria-label="Stylized map showing the Luma Residence near Comporta, Portugal"
                >
                  <defs>
                    <style>{`
                      .map-line { stroke: #6A665F; stroke-width: 1; fill: none; }
                      .map-line-faint { stroke: #4A4743; stroke-width: 0.8; fill: none; }
                      .map-label { font-family: 'DM Sans', sans-serif; fill: #9A948C; font-size: 11px; letter-spacing: 2px; }
                      .map-label-sm { font-family: 'DM Sans', sans-serif; fill: #7A7670; font-size: 9px; letter-spacing: 1.5px; }
                      .map-place { font-family: 'Cormorant Garamond', serif; fill: #D9D4CC; font-size: 22px; }
                    `}</style>
                  </defs>

                  {/* water / coast */}
                  <path
                    d="M0,0 L0,520 L180,520 C210,480 230,430 240,380 C255,310 250,250 270,200 C290,150 320,120 340,80 C355,50 365,20 380,0 Z"
                    fill="#1C1B19"
                  />
                  <path
                    d="M180,520 C210,480 230,430 240,380 C255,310 250,250 270,200 C290,150 320,120 340,80 C355,50 365,20 380,0"
                    className="map-line"
                    stroke="#8A7E72"
                  />
                  {/* secondary coast lines */}
                  <path
                    d="M150,520 C180,475 200,425 210,375 C225,305 220,245 240,195 C260,145 290,115 310,75 C325,45 335,18 350,0"
                    className="map-line-faint"
                  />
                  <path
                    d="M120,520 C150,470 170,420 180,370 C195,300 190,240 210,190 C230,140 260,110 280,70 C295,40 305,15 320,0"
                    className="map-line-faint"
                  />

                  {/* water label */}
                  <text
                    x="80"
                    y="280"
                    className="map-label"
                    transform="rotate(-70 80 280)"
                  >
                    ATLANTIC OCEAN
                  </text>

                  {/* land roads */}
                  <path
                    d="M340,80 C400,120 470,140 540,160 C610,180 680,210 800,230"
                    className="map-line"
                  />
                  <path
                    d="M270,200 C340,230 420,260 500,290 C580,320 660,340 760,360"
                    className="map-line"
                  />
                  <path
                    d="M240,380 C320,370 420,365 520,370 C620,375 700,390 800,410"
                    className="map-line-faint"
                  />
                  <path
                    d="M540,160 C530,220 520,260 500,290 C480,330 470,350 520,370"
                    className="map-line"
                  />
                  <path
                    d="M430,0 C440,60 450,100 470,140"
                    className="map-line-faint"
                  />

                  {/* rice fields / landscape hints */}
                  <g opacity="0.5">
                    <path
                      d="M560,260 L620,250 L630,280 L570,290 Z"
                      className="map-line-faint"
                    />
                    <path
                      d="M580,300 L650,285 L660,320 L590,335 Z"
                      className="map-line-faint"
                    />
                    <path
                      d="M620,340 L690,330 L695,355 L625,365 Z"
                      className="map-line-faint"
                    />
                    <text x="640" y="380" className="map-label-sm">
                      RICE FIELDS
                    </text>
                  </g>

                  {/* pine forest hint */}
                  <g fill="#5A5854">
                    <circle cx="620" cy="140" r="2" />
                    <circle cx="640" cy="135" r="2" />
                    <circle cx="660" cy="145" r="2" />
                    <circle cx="630" cy="155" r="2" />
                    <circle cx="650" cy="160" r="2" />
                    <circle cx="680" cy="155" r="2" />
                    <circle cx="700" cy="170" r="2" />
                    <circle cx="670" cy="175" r="2" />
                  </g>
                  <text x="690" y="145" className="map-label-sm">
                    PINE FOREST
                  </text>

                  {/* Comporta village */}
                  <circle cx="500" cy="290" r="3" fill="#9A948C" />
                  <text x="515" y="286" className="map-place">
                    Comporta
                  </text>
                  <text x="515" y="304" className="map-label-sm">
                    VILLAGE
                  </text>

                  {/* beach */}
                  <text
                    x="210"
                    y="430"
                    className="map-label-sm"
                    transform="rotate(-65 210 430)"
                  >
                    PRAIA DA COMPORTA
                  </text>
                  <circle cx="255" cy="365" r="2.5" fill="#9A948C" />

                  {/* Lisbon direction */}
                  <g>
                    <line
                      x1="700"
                      y1="80"
                      x2="760"
                      y2="50"
                      stroke="#6A665F"
                      strokeWidth="0.8"
                    />
                    <text x="705" y="70" className="map-label-sm">
                      LISBON
                    </text>
                    <text x="705" y="84" className="map-label-sm">
                      75 KM ↗
                    </text>
                  </g>

                  {/* THE RESIDENCE marker */}
                  <g>
                    <circle
                      cx="430"
                      cy="330"
                      r="28"
                      fill="none"
                      stroke="#8A7E72"
                      strokeWidth="0.8"
                    />
                    <circle
                      cx="430"
                      cy="330"
                      r="18"
                      fill="none"
                      stroke="#8A7E72"
                      strokeWidth="0.5"
                      opacity="0.6"
                    />
                    <circle cx="430" cy="330" r="3.5" fill="#D9D4CC" />
                    <line
                      x1="430"
                      y1="302"
                      x2="430"
                      y2="250"
                      stroke="#8A7E72"
                      strokeWidth="0.8"
                    />
                    <line
                      x1="430"
                      y1="250"
                      x2="500"
                      y2="250"
                      stroke="#8A7E72"
                      strokeWidth="0.8"
                    />
                    <circle cx="500" cy="250" r="2" fill="#D9D4CC" />
                    <text
                      x="508"
                      y="244"
                      fontFamily="DM Sans, sans-serif"
                      fill="#F5F3EF"
                      fontSize="10"
                      letterSpacing="2.5"
                    >
                      THE LUMA RESIDENCE
                    </text>
                    <text x="508" y="260" className="map-label-sm">
                      38.3833° N, 8.7867° W
                    </text>
                  </g>

                  {/* north arrow */}
                  <g transform="translate(740,450)">
                    <circle
                      cx="0"
                      cy="0"
                      r="22"
                      fill="none"
                      stroke="#6A665F"
                      strokeWidth="0.8"
                    />
                    <line
                      x1="0"
                      y1="-16"
                      x2="0"
                      y2="16"
                      stroke="#6A665F"
                      strokeWidth="0.8"
                    />
                    <polygon points="0,-16 -3,-6 3,-6" fill="#D9D4CC" />
                    <text
                      x="0"
                      y="-26"
                      fontFamily="DM Sans, sans-serif"
                      fill="#D9D4CC"
                      fontSize="9"
                      textAnchor="middle"
                      letterSpacing="1"
                    >
                      N
                    </text>
                  </g>

                  {/* scale */}
                  <g transform="translate(60,470)">
                    <line
                      x1="0"
                      y1="0"
                      x2="100"
                      y2="0"
                      stroke="#8A7E72"
                      strokeWidth="0.8"
                    />
                    <line
                      x1="0"
                      y1="-4"
                      x2="0"
                      y2="4"
                      stroke="#8A7E72"
                      strokeWidth="0.8"
                    />
                    <line
                      x1="50"
                      y1="-3"
                      x2="50"
                      y2="3"
                      stroke="#8A7E72"
                      strokeWidth="0.8"
                    />
                    <line
                      x1="100"
                      y1="-4"
                      x2="100"
                      y2="4"
                      stroke="#8A7E72"
                      strokeWidth="0.8"
                    />
                    <text x="0" y="16" className="map-label-sm">
                      0
                    </text>
                    <text x="44" y="16" className="map-label-sm">
                      2
                    </text>
                    <text x="90" y="16" className="map-label-sm">
                      5 KM
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CONTACT / CTA ==================== */}
      <section
        id="contact"
        className="bg-paper px-6 sm:px-10 lg:px-16 py-20 sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[1800px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 reveal">
              <span className="text-[12px] tracking-[0.22em] uppercase text-ink-muted font-sans block mb-5">
                Private Consultations
              </span>
              <h2 className="font-serif text-[42px] sm:text-[56px] lg:text-[72px] leading-[0.95] tracking-[-0.02em] text-ink font-normal">
                Begin the
                <span className="block italic text-taupe">conversation.</span>
              </h2>
              <p className="mt-8 text-[16px] leading-[1.9] text-ink-muted max-w-[420px]">
                Every remarkable home begins with a shared vision. Tell us about
                the life you imagine, and we will show you how it can take
                shape.
              </p>

              <div className="mt-12 space-y-8">
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-taupe mb-2">
                    Studio
                  </p>
                  <p className="text-[16px] leading-[1.8] text-ink-soft">
                    Rua da Arquitectura 27
                    <br />
                    1200-421 Lisboa, Portugal
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-taupe mb-2">
                    Contact
                  </p>
                  <p className="text-[16px] leading-[1.8] text-ink-soft">
                    <a
                      href="mailto:studio@atelier-residences.com"
                      className="hover:text-ink transition-colors border-b border-line hover:border-ink/40 break-words [overflow-wrap:anywhere]"
                    >
                      studio@atelier-residences.com
                    </a>
                    <br />
                    <a
                      href="tel:+351210000000"
                      className="hover:text-ink transition-colors"
                    >
                      +351 210 000 000
                    </a>
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-taupe mb-2">
                    Availability
                  </p>
                  <p className="text-[16px] leading-[1.8] text-ink-soft">
                    By appointment, Monday to Friday
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 reveal reveal-delay-1">
              <div className="bg-[#EFEAE5] border border-line/60 p-6 sm:p-10 lg:p-12">
                <p className="font-serif text-[28px] sm:text-[32px] text-ink mb-2">
                  Request a consultation
                </p>
                <p className="text-[14px] leading-[1.8] text-ink-muted mb-10 max-w-[380px]">
                  Share a few details and our team will respond personally
                  within two business days.
                </p>

                {sent ? (
                  <div className="py-16 text-center" aria-live="polite">
                    <p className="font-serif text-[34px] text-ink mb-4">
                      Thank you.
                    </p>
                    <p className="text-[15px] leading-[1.8] text-ink-muted max-w-[340px] mx-auto">
                      Your inquiry has been noted. A member of our studio will
                      be in touch shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setFormState({ name: "", email: "", message: "" });
                      }}
                      className="mt-8 text-[13px] tracking-[0.14em] uppercase text-ink border-b border-ink/30 pb-1 hover:border-ink transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-7">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[12px] tracking-[0.14em] uppercase text-ink-muted mb-3"
                      >
                        Full name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="Your name"
                        className="w-full border-b border-line bg-transparent py-3 text-[16px] text-ink placeholder:text-[#A9A29A] focus:outline-none focus:border-ink transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[12px] tracking-[0.14em] uppercase text-ink-muted mb-3"
                      >
                        Email address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        className="w-full border-b border-line bg-transparent py-3 text-[16px] text-ink placeholder:text-[#A9A29A] focus:outline-none focus:border-ink transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="interest"
                        className="block text-[12px] tracking-[0.14em] uppercase text-ink-muted mb-3"
                      >
                        Tell us about your vision
                      </label>
                      <textarea
                        id="interest"
                        name="message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            message: e.target.value,
                          }))
                        }
                        placeholder="The residence, the place, the way you want to live..."
                        className="w-full border-b border-line bg-transparent py-3 text-[16px] text-ink placeholder:text-[#A9A29A] focus:outline-none focus:border-ink transition-colors resize-none"
                      />
                    </div>
                    <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
                      <button
                        type="submit"
                        className="group inline-flex items-center justify-center gap-4 bg-ink text-paper px-8 py-4 text-[13px] tracking-[0.16em] uppercase hover:bg-ink-soft transition-colors duration-300"
                      >
                        <span>Request consultation</span>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="stroke-current transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14M13 6l6 6-6 6" strokeWidth="1" />
                        </svg>
                      </button>
                      <p className="text-[12px] leading-[1.7] text-ink-muted">
                        Your information is kept private.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-[#141312] text-paper px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-8">
        <div className="mx-auto max-w-[1800px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-14 border-b border-paper/10">
            <div className="lg:col-span-5">
              <p className="font-serif text-[40px] sm:text-[52px] tracking-[0.06em] leading-none text-paper">
                ATELIER
              </p>
              <p className="mt-6 text-[15px] leading-[1.9] text-paper/55 max-w-[340px]">
                A luxury architectural development studio crafting residences
                that belong to their landscape.
              </p>
            </div>

            <div className="lg:col-span-2 lg:col-start-7">
              <p className="text-[11px] tracking-[0.18em] uppercase text-paper/40 mb-5">
                Studio
              </p>
              <ul className="space-y-3">
                {[
                  { label: "Philosophy", href: "#philosophy" },
                  { label: "Residences", href: "#residences" },
                  { label: "The Plan", href: "#plan" },
                  { label: "Materials", href: "#materials" },
                  { label: "Location", href: "#location" },
                ].map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-[15px] text-paper/70 hover:text-paper transition-colors duration-300"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[11px] tracking-[0.18em] uppercase text-paper/40 mb-5">
                Connect
              </p>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[15px] text-paper/70 hover:text-paper transition-colors duration-300"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pinterest.com/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[15px] text-paper/70 hover:text-paper transition-colors duration-300"
                  >
                    Pinterest
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[15px] text-paper/70 hover:text-paper transition-colors duration-300"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[11px] tracking-[0.18em] uppercase text-paper/40 mb-5">
                Inquiries
              </p>
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:studio@atelier-residences.com"
                    className="text-[15px] text-paper/70 hover:text-paper transition-colors duration-300 break-words"
                  >
                    studio@atelier-residences.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+351210000000"
                    className="text-[15px] text-paper/70 hover:text-paper transition-colors duration-300"
                  >
                    +351 210 000 000
                  </a>
                </li>
                <li className="pt-2">
                  <p className="text-[14px] leading-[1.8] text-paper/50">
                    Lisboa, Portugal
                  </p>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-[12px] text-paper/35 tracking-[0.04em]">
              © {new Date().getFullYear()} ATELIER Architectural Development.
              All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-[12px] text-paper/35">
              <span className="hover:text-paper/60 transition-colors cursor-default">
                Privacy
              </span>
              <span className="hover:text-paper/60 transition-colors cursor-default">
                Legal
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
