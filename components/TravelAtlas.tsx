"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import indiaMap from "@svg-maps/india";
import { assetPath } from "@/lib/utils";
import Lightbox from "@/components/Lightbox";
import { GalleryPhoto } from "@/data/portfolio";
import { ExpandIcon } from "@/components/Icons";

interface TravelStop {
  id: string;
  name: string;
  state: string;
  lat: number;
  lon: number;
  tag: string;
  isHome?: boolean;
  isPeak?: boolean;
}

interface TravelRoute {
  id: string;
  title: string;
  shortTitle: string;
  region: string;
  badge: string;
  color: string;
  stops: string[];
  returnNote: string;
  summary: string;
}

// Exact Mercator projection calibrated to @svg-maps/india (viewBox 0 0 612 696)
const toMerc = (lat: number) =>
  Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const MERC_N = toMerc(37.08);
const MERC_S = toMerc(8.08);

function project(lat: number, lon: number): { x: number; y: number } {
  const x = (lon - 68.18) * (611.9 / 29.22) - 2.2;
  const y = ((MERC_N - toMerc(lat)) / (MERC_N - MERC_S)) * 667.8 - 1.0;
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
}

const VISITED_STATES = new Set(["rj", "dl", "up", "ut", "hp"]);

const STOPS: Record<string, TravelStop> = {
  jaipur: {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    lat: 26.91,
    lon: 75.79,
    tag: "Home Base",
    isHome: true,
  },
  sikar: {
    id: "sikar",
    name: "Sikar",
    state: "Rajasthan",
    lat: 27.61,
    lon: 75.14,
    tag: "Rajasthan Loop",
  },
  ajmer: {
    id: "ajmer",
    name: "Ajmer",
    state: "Rajasthan",
    lat: 26.45,
    lon: 74.64,
    tag: "Rajasthan Loop",
  },
  delhi: {
    id: "delhi",
    name: "Delhi",
    state: "NCT Delhi",
    lat: 28.61,
    lon: 77.21,
    tag: "Transit Hub",
  },
  noida: {
    id: "noida",
    name: "Noida",
    state: "Uttar Pradesh",
    lat: 28.54,
    lon: 77.52,
    tag: "NCR Run",
  },
  dharamshala: {
    id: "dharamshala",
    name: "Dharamshala",
    state: "Himachal Pradesh",
    lat: 32.22,
    lon: 76.32,
    tag: "Dhauladhar Base",
  },
  triund: {
    id: "triund",
    name: "Triund Trek",
    state: "Himachal Pradesh",
    lat: 32.36,
    lon: 76.48,
    tag: "Summit Trek",
    isPeak: true,
  },
  rishikesh: {
    id: "rishikesh",
    name: "Rishikesh",
    state: "Uttarakhand",
    lat: 30.09,
    lon: 78.27,
    tag: "Gateway to Garhwal",
  },
  dharidevi: {
    id: "dharidevi",
    name: "Dhari Devi",
    state: "Uttarakhand",
    lat: 30.25,
    lon: 78.84,
    tag: "Alaknanda Corridor",
  },
  sari: {
    id: "sari",
    name: "Sari Village",
    state: "Uttarakhand",
    lat: 30.46,
    lon: 79.13,
    tag: "Himalayan Village",
  },
  ukhimath: {
    id: "ukhimath",
    name: "Ukhimath",
    state: "Uttarakhand",
    lat: 30.52,
    lon: 79.02,
    tag: "Valley Stop",
  },
  chopta: {
    id: "chopta",
    name: "Chopta",
    state: "Uttarakhand",
    lat: 30.49,
    lon: 79.21,
    tag: "Trek Basecamp",
  },
  chandrashila: {
    id: "chandrashila",
    name: "Chandrashila Peak",
    state: "Uttarakhand",
    lat: 30.63,
    lon: 79.34,
    tag: "3,690 m · Dec 2026",
    isPeak: true,
  },
};

const ROUTES: TravelRoute[] = [
  {
    id: "chandrashila",
    title: "Chandrashila Summit Expedition",
    shortTitle: "Chandrashila",
    region: "Uttarakhand Himalayas",
    badge: "3,690 m · Dec 2026",
    color: "#A3E635",
    stops: [
      "jaipur",
      "delhi",
      "rishikesh",
      "dharidevi",
      "sari",
      "ukhimath",
      "chopta",
      "chandrashila",
    ],
    returnNote: "Full round trip back to Jaipur",
    summary:
      "The highlight trek of 2026 — climbing from Chopta past Tungnath Temple to the snowy 3,690 m Chandrashila summit (9.54 km, 778 m elevation gain).",
  },
  {
    id: "triund",
    title: "Triund Trek — Dharamshala",
    shortTitle: "Triund Trek",
    region: "Himachal Pradesh",
    badge: "Mountain Trek",
    color: "#38BDF8",
    stops: ["jaipur", "delhi", "dharamshala", "triund"],
    returnNote: "Return: Dharamshala → Jaipur",
    summary:
      "Heading north through Delhi into the Dhauladhar range for the iconic ridge trek above Dharamshala.",
  },
  {
    id: "rishikesh",
    title: "Rishikesh Getaway",
    shortTitle: "Rishikesh",
    region: "Uttarakhand",
    badge: "Round Trip",
    color: "#FBBF24",
    stops: ["jaipur", "delhi", "rishikesh"],
    returnNote: "Return: Rishikesh → Delhi → Jaipur",
    summary:
      "Riverside breaks, mountain air, and the classic road corridor connecting Jaipur, Delhi, and Rishikesh.",
  },
  {
    id: "noida",
    title: "Noida / NCR Run",
    shortTitle: "Noida",
    region: "Uttar Pradesh",
    badge: "Round Trip",
    color: "#C084FC",
    stops: ["jaipur", "noida"],
    returnNote: "Jaipur ⇄ Noida",
    summary:
      "Quick intercity runs between Jaipur and the NCR tech corridor.",
  },
  {
    id: "ajmer",
    title: "Ajmer Loop",
    shortTitle: "Ajmer",
    region: "Rajasthan",
    badge: "Round Trip",
    color: "#FB7185",
    stops: ["jaipur", "ajmer"],
    returnNote: "Jaipur ⇄ Ajmer",
    summary: "Exploring across central Rajasthan and back to Jaipur.",
  },
  {
    id: "sikar",
    title: "Sikar Loop",
    shortTitle: "Sikar",
    region: "Rajasthan",
    badge: "Round Trip",
    color: "#2DD4BF",
    stops: ["jaipur", "sikar"],
    returnNote: "Jaipur ⇄ Sikar",
    summary: "Shekhawati highway trips right out of Jaipur.",
  },
];

const TRAVEL_PHOTOS: GalleryPhoto[] = [
  {
    src: "/travel/himalaya-summit.png",
    alt: "Rakesh Bangra standing above the clouds on the Himalayan ridge during the Chandrashila trek",
    title: "Above the Clouds — Chandrashila Ridge",
    caption: "Garhwal Himalayas, Uttarakhand · December 2026",
    tag: "3,690 m · Summit View",
  },
  {
    src: "/travel/chandrashila-poster.jpg",
    alt: "Chandrashila Peak 3,690 m trek stats poster showing 9.54 km distance, 778 m elevation gain, and 14,630 steps",
    title: "Chandrashila Peak — Trek Log",
    caption: "Chopta → Tungnath Temple → Chandrashila · 9.54 km · 3h 23m · 14,630 steps",
    tag: "07 Dec 2026",
  },
];

const HOBBIES = [
  "High-Altitude Trekking",
  "Road Trips",
  "Mountain Photography",
  "Exploring New Cities",
  "Solo & Group Trails",
];

function buildSmoothPath(stopIds: string[], coords: Record<string, { x: number; y: number }>) {
  const pts = stopIds.map((id) => coords[id]).filter(Boolean);
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const mx = (prev.x + curr.x) / 2;
    const my = (prev.y + curr.y) / 2;
    // Slight arc offset perpendicular to segment for dynamic flight/trail look
    const dx = curr.x - prev.x;
    const dy = curr.y - prev.y;
    const dist = Math.hypot(dx, dy) || 1;
    const bend = Math.min(10, dist * 0.14);
    const cx = mx - (dy / dist) * bend;
    const cy = my + (dx / dist) * bend;
    d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${curr.x} ${curr.y}`;
  }
  return d;
}

export default function TravelAtlas() {
  const [selectedRouteId, setSelectedRouteId] = useState<string>("all");
  const [zoomed, setZoomed] = useState<boolean>(true);
  const [hoveredStop, setHoveredStop] = useState<TravelStop | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [animKey, setAnimKey] = useState<number>(0);
  const mapStageRef = useRef<HTMLDivElement>(null);
  const mapInView = useInView(mapStageRef, { once: true, margin: "-80px" });

  const coords = useMemo(() => {
    const out: Record<string, { x: number; y: number }> = {};
    for (const stop of Object.values(STOPS)) {
      out[stop.id] = project(stop.lat, stop.lon);
    }
    return out;
  }, []);

  const routePaths = useMemo(() => {
    const map: Record<string, string> = {};
    for (const r of ROUTES) {
      map[r.id] = buildSmoothPath(r.stops, coords);
    }
    return map;
  }, [coords]);

  const activeRoute =
    selectedRouteId === "all"
      ? null
      : ROUTES.find((r) => r.id === selectedRouteId) ?? null;

  const activeStopIds = useMemo(() => {
    if (!activeRoute) return new Set(Object.keys(STOPS));
    return new Set(activeRoute.stops);
  }, [activeRoute]);

  const handleSelectRoute = (id: string) => {
    setSelectedRouteId(id);
    setAnimKey((k) => k + 1);
  };

  // Switch between full India silhouette and crisp North-India Himalayan corridor
  const viewBox = zoomed ? "112 88 155 182" : indiaMap.viewBox;

  return (
    <section
      id="travel"
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading + Hobbies Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] mb-4" style={{ color: "var(--accent)" }}>
              08 / Off the Grid · Travel &amp; Hobbies
            </p>
            <h2
              className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-[clamp(2.25rem,5vw,4rem)]"
              style={{ color: "var(--text)" }}
            >
              Chasing altitude &amp; new horizons.
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed mt-4" style={{ color: "var(--text-secondary)" }}>
              Beyond code and hackathons, I recharge on mountain trails and long highways.
              Here&apos;s every route I traveled across India in 2026 — starting from Jaipur.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
            {HOBBIES.map((h) => (
              <span
                key={h}
                className="font-mono-meta text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-full"
                style={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--border)",
                  color: "var(--text-secondary)",
                }}
              >
                {h}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Quick 2026 Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {[
            { label: "2026 Trips", value: "6", note: "Round-trip routes" },
            { label: "Places Connected", value: "13", note: "Cities, villages & peaks" },
            { label: "States & UTs", value: "5", note: "RJ · DL · UP · UK · HP" },
            { label: "Highest Summit", value: "3,690 m", note: "Chandrashila Peak" },
          ].map((stat) => (
            <div key={stat.label} className="editorial-surface rounded-2xl p-4 sm:p-5">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: "var(--accent)" }}>
                {stat.value}
              </p>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] mt-1" style={{ color: "var(--text)" }}>
                {stat.label}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                {stat.note}
              </p>
            </div>
          ))}
        </div>

        {/* Main Grid: Animated India Map + Two Himalayan Photos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch mb-8">
          {/* LEFT: Animated India Route Atlas */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 editorial-surface rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 relative overflow-hidden"
          >
            {/* Subtle top bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
              <div className="flex items-center gap-2 font-mono-meta text-[10px] uppercase tracking-[0.2em]">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "var(--accent)" }} />
                <span style={{ color: "var(--text)" }}>2026 Route Map · India</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  className="px-3 py-1 rounded-full font-mono-meta text-[10px] uppercase tracking-[0.14em] transition-colors"
                  style={{
                    backgroundColor: zoomed ? "var(--accent)" : "var(--bg)",
                    color: zoomed ? "var(--accent-ink)" : "var(--text-secondary)",
                    border: `1px solid ${zoomed ? "var(--accent)" : "var(--border)"}`,
                  }}
                >
                  North Zoom
                </button>
                <button
                  type="button"
                  onClick={() => setZoomed(false)}
                  className="px-3 py-1 rounded-full font-mono-meta text-[10px] uppercase tracking-[0.14em] transition-colors"
                  style={{
                    backgroundColor: !zoomed ? "var(--accent)" : "var(--bg)",
                    color: !zoomed ? "var(--accent-ink)" : "var(--text-secondary)",
                    border: `1px solid ${!zoomed ? "var(--accent)" : "var(--border)"}`,
                  }}
                >
                  Full India
                </button>
              </div>
            </div>

            {/* Interactive SVG Map Stage */}
            <div
              ref={mapStageRef}
              className="relative w-full aspect-[4/4] sm:aspect-[5/4] rounded-2xl overflow-hidden flex items-center justify-center"
              style={{
                background:
                  "radial-gradient(ellipse 75% 65% at 48% 36%, rgba(163, 230, 53, 0.1), transparent 65%), #090B0E",
                border: "1px solid var(--border)",
              }}
            >
              {/* Subtle radar grid lines */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(232,234,240,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(232,234,240,0.12) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />

              <svg
                viewBox={viewBox}
                className="relative z-10 w-full h-full transition-all duration-700 ease-out p-2"
                role="img"
                aria-label="Animated map of India showing Rakesh Bangra's 2026 travel routes"
              >
                <defs>
                  <filter id="route-glow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="1.4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Base India State Polygons */}
                <g>
                  {indiaMap.locations.map((loc) => {
                    const visited = VISITED_STATES.has(loc.id);
                    return (
                      <path
                        key={loc.id}
                        d={loc.path}
                        fill={
                          visited
                            ? "rgba(163, 230, 53, 0.12)"
                            : "rgba(232, 234, 240, 0.035)"
                        }
                        stroke={
                          visited
                            ? "rgba(163, 230, 53, 0.45)"
                            : "rgba(232, 234, 240, 0.14)"
                        }
                        strokeWidth={zoomed ? 0.45 : 0.7}
                      />
                    );
                  })}
                </g>

                {/* Animated Route Paths */}
                <g key={animKey}>
                  {ROUTES.map((route, idx) => {
                    const isActive =
                      selectedRouteId === "all" || selectedRouteId === route.id;
                    const pathD = routePaths[route.id];
                    return (
                      <g
                        key={route.id}
                        style={{
                          opacity: isActive ? 1 : 0.14,
                          transition: "opacity 0.35s ease",
                        }}
                      >
                        {/* Subtle ambient trail */}
                        <path
                          d={pathD}
                          fill="none"
                          stroke={route.color}
                          strokeWidth={zoomed ? (selectedRouteId === route.id ? 2.1 : 1.15) : 2.3}
                          strokeLinecap="round"
                          strokeOpacity={0.28}
                        />
                        {/* Animated draw-in glowing line */}
                        <motion.path
                          d={pathD}
                          fill="none"
                          stroke={route.color}
                          strokeWidth={zoomed ? (selectedRouteId === route.id ? 1.55 : 0.95) : 1.8}
                          strokeLinecap="round"
                          strokeDasharray={selectedRouteId === route.id ? "none" : "2.5 2"}
                          filter="url(#route-glow)"
                          initial={{ pathLength: 0, opacity: 0.35 }}
                          animate={
                            mapInView || animKey > 0
                              ? { pathLength: 1, opacity: 1 }
                              : { pathLength: 0, opacity: 0.35 }
                          }
                          transition={{
                            duration: selectedRouteId === route.id ? 1.4 : 1.25,
                            delay: selectedRouteId === "all" ? idx * 0.14 : 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />

                        {/* Moving comet dot along active route */}
                        {isActive && (
                          <circle
                            r={zoomed ? 1.7 : 3.2}
                            fill="#FFFFFF"
                            stroke={route.color}
                            strokeWidth={zoomed ? 0.8 : 1.2}
                            filter="url(#route-glow)"
                          >
                            <animateMotion
                              dur={`${3.4 + idx * 0.55}s`}
                              repeatCount="indefinite"
                              path={pathD}
                            />
                          </circle>
                        )}
                      </g>
                    );
                  })}
                </g>

                {/* City & Peak Pins */}
                <g>
                  {Object.values(STOPS).map((stop) => {
                    const p = coords[stop.id];
                    const inActiveRoute = activeStopIds.has(stop.id);
                    const isHovered = hoveredStop?.id === stop.id;
                    const showLabel =
                      zoomed &&
                      (stop.isHome ||
                        stop.isPeak ||
                        stop.id === "delhi" ||
                        stop.id === "rishikesh" ||
                        stop.id === "dharamshala" ||
                        stop.id === "ajmer" ||
                        stop.id === "sikar" ||
                        stop.id === "noida" ||
                        isHovered ||
                        (activeRoute !== null && inActiveRoute));

                    // Smart label offsets so neighboring Uttarakhand/Himachal stops stay crisp
                    const labelOffset: Record<string, [number, number, "start" | "end"]> = {
                      jaipur: [-3, 4.5, "end"],
                      sikar: [-3.5, -1, "end"],
                      ajmer: [-3.5, 2.5, "end"],
                      delhi: [-3.2, -1.2, "end"],
                      noida: [3.2, 3.2, "start"],
                      dharamshala: [-3.2, 2.5, "end"],
                      triund: [3.4, -1.5, "start"],
                      rishikesh: [3.2, 2.8, "start"],
                      dharidevi: [3.4, 2.8, "start"],
                      sari: [-3.2, 1.5, "end"],
                      ukhimath: [-3.4, -2, "end"],
                      chopta: [3.4, 2.2, "start"],
                      chandrashila: [3.6, -1.8, "start"],
                    };
                    const [ox, oy, anchor] = labelOffset[stop.id] ?? [3.2, 1, "start"];

                    return (
                      <g
                        key={stop.id}
                        transform={`translate(${p.x}, ${p.y})`}
                        style={{
                          opacity: inActiveRoute ? 1 : 0.25,
                          transition: "opacity 0.25s ease",
                          cursor: "pointer",
                        }}
                        onMouseEnter={() => setHoveredStop(stop)}
                        onMouseLeave={() => setHoveredStop(null)}
                      >
                        {(stop.isHome || stop.isPeak || isHovered) && (
                          <circle
                            r={zoomed ? (stop.isHome ? 5.2 : 4.2) : 8}
                            fill={stop.isHome ? "rgba(163,230,53,0.2)" : "rgba(56,189,248,0.2)"}
                            className="animate-ping"
                            style={{ transformOrigin: "0px 0px", animationDuration: "2.8s" }}
                          />
                        )}
                        <circle
                          r={
                            zoomed
                              ? stop.isHome
                                ? 2.4
                                : stop.isPeak
                                  ? 2.1
                                  : isHovered
                                    ? 2.2
                                    : 1.5
                              : stop.isHome
                                ? 4.2
                                : 3
                          }
                          fill={
                            stop.isHome
                              ? "#A3E635"
                              : stop.isPeak
                                ? "#38BDF8"
                                : "#E8EAF0"
                          }
                          stroke="#0B0D10"
                          strokeWidth={zoomed ? 0.6 : 1}
                        />

                        {showLabel && (
                          <text
                            x={ox}
                            y={oy}
                            textAnchor={anchor}
                            fontSize={stop.isHome || stop.isPeak || isHovered ? 4.1 : 3.4}
                            fontWeight={stop.isHome || stop.isPeak ? 700 : 500}
                            fill={
                              stop.isHome
                                ? "#A3E635"
                                : stop.isPeak
                                  ? "#7DD3FC"
                                  : "#E8EAF0"
                            }
                            style={{
                              paintOrder: "stroke",
                              stroke: "#090B0E",
                              strokeWidth: 1.4,
                              fontFamily: "var(--font-jetbrains-mono), monospace",
                            }}
                          >
                            {stop.name}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
              </svg>

              {/* Hover Stop Info Pill */}
              {hoveredStop && (
                <div
                  className="absolute bottom-3 left-3 z-20 px-3.5 py-2 rounded-xl backdrop-blur-md pointer-events-none"
                  style={{
                    backgroundColor: "rgba(11, 13, 16, 0.9)",
                    border: "1px solid rgba(163, 230, 53, 0.4)",
                  }}
                >
                  <p className="font-display text-xs font-semibold text-white">
                    {hoveredStop.name} ·{" "}
                    <span className="text-[#A3E635]">{hoveredStop.state}</span>
                  </p>
                  <p className="font-mono-meta text-[9px] uppercase tracking-[0.16em] text-white/60 mt-0.5">
                    {hoveredStop.tag}
                  </p>
                </div>
              )}

              {/* Map Legend */}
              <div className="absolute top-3 left-3 z-20 hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/10 font-mono-meta text-[9px] uppercase tracking-[0.14em] text-white/75">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#A3E635]" /> Home
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#38BDF8]" /> Trek Peak
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#E8EAF0]" /> Stop
                </span>
              </div>
            </div>

            {/* Route Filter Chips */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectRoute("all")}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
                style={{
                  backgroundColor: selectedRouteId === "all" ? "var(--accent)" : "var(--bg)",
                  color: selectedRouteId === "all" ? "var(--accent-ink)" : "var(--text-secondary)",
                  border: `1px solid ${selectedRouteId === "all" ? "var(--accent)" : "var(--border)"}`,
                }}
              >
                All Routes
              </button>
              {ROUTES.map((r) => {
                const active = selectedRouteId === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleSelectRoute(r.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: active ? "var(--surface-elevated)" : "var(--bg)",
                      color: active ? "var(--text)" : "var(--text-secondary)",
                      border: `1px solid ${active ? r.color : "var(--border)"}`,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: r.color }}
                    />
                    <span>{r.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Route Breadcrumb Strip */}
            {activeRoute && (
              <div
                className="rounded-xl p-3.5 text-xs"
                style={{
                  backgroundColor: "var(--bg)",
                  border: `1px solid ${activeRoute.color}55`,
                }}
              >
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] mb-1" style={{ color: activeRoute.color }}>
                  {activeRoute.title} · {activeRoute.returnNote}
                </p>
                <p className="leading-relaxed" style={{ color: "var(--text)" }}>
                  {activeRoute.stops.map((id) => STOPS[id]?.name ?? id).join(" → ")}
                </p>
              </div>
            )}
          </motion.div>

          {/* RIGHT: Both Uploaded Himalayan Photographs */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {/* Hero Summit Shot (Above the Clouds) */}
            <motion.button
              type="button"
              onClick={() => setLightboxIdx(0)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="group relative rounded-3xl overflow-hidden text-left min-h-[280px] lg:min-h-[340px]"
              style={{ border: "1px solid var(--border)", backgroundColor: "var(--surface)" }}
            >
              <img
                src={assetPath(TRAVEL_PHOTOS[0].src)}
                alt={TRAVEL_PHOTOS[0].alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(11,13,16,0.08) 0%, transparent 45%, rgba(11,13,16,0.86) 100%)",
                }}
              />
              <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 group-hover:border-[#A3E635] group-hover:text-[#A3E635] transition-colors">
                <ExpandIcon size={14} />
              </span>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#A3E635]">
                  {TRAVEL_PHOTOS[0].tag}
                </p>
                <p className="font-display text-lg font-bold mt-0.5">
                  {TRAVEL_PHOTOS[0].title}
                </p>
                <p className="text-xs text-white/70 mt-0.5">
                  {TRAVEL_PHOTOS[0].caption}
                </p>
              </div>
            </motion.button>

            {/* Chandrashila Peak Trek Poster */}
            <motion.button
              type="button"
              onClick={() => setLightboxIdx(1)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="group relative rounded-3xl overflow-hidden text-left min-h-[260px] lg:min-h-[300px]"
              style={{ border: "1px solid var(--border)", backgroundColor: "#D8E0EA" }}
            >
              <img
                src={assetPath(TRAVEL_PHOTOS[1].src)}
                alt={TRAVEL_PHOTOS[1].alt}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 58%, rgba(11,13,16,0.88) 100%)",
                }}
              />
              <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 group-hover:border-[#A3E635] group-hover:text-[#A3E635] transition-colors">
                <ExpandIcon size={14} />
              </span>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#A3E635]">
                    {TRAVEL_PHOTOS[1].tag}
                  </p>
                  <p className="font-display text-base font-bold mt-0.5">
                    {TRAVEL_PHOTOS[1].title}
                  </p>
                  <p className="text-[11px] text-white/75 mt-0.5">
                    9.54 km · 778 m gain · 14,630 steps
                  </p>
                </div>
                <span className="font-mono-meta text-[10px] px-2.5 py-1 rounded-full bg-black/55 border border-white/15 whitespace-nowrap">
                  Open
                </span>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Interactive Route Log Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ROUTES.map((route) => {
            const active = selectedRouteId === route.id;
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => handleSelectRoute(route.id)}
                className="editorial-card rounded-2xl p-5 text-left flex flex-col justify-between gap-3 transition-all"
                style={{
                  borderColor: active ? route.color : undefined,
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-2 font-mono-meta text-[10px] uppercase tracking-[0.16em]" style={{ color: route.color }}>
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: route.color }} />
                      {route.region}
                    </span>
                    <span className="font-mono-meta text-[10px]" style={{ color: "var(--text-muted)" }}>
                      {route.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold" style={{ color: "var(--text)" }}>
                    {route.title}
                  </h3>
                  <p className="text-xs leading-relaxed mt-1.5" style={{ color: "var(--text-secondary)" }}>
                    {route.summary}
                  </p>
                </div>
                <p
                  className="font-mono-meta text-[10px] pt-3 truncate"
                  style={{ borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}
                >
                  {route.stops.map((id) => STOPS[id]?.name ?? id).join(" → ")}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <Lightbox
        photos={TRAVEL_PHOTOS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </section>
  );
}
