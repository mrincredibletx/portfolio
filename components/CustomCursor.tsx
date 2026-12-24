"use client";

import { useEffect, useRef, useState } from "react";

type CursorId =
  | "crosshair"
  | "diamond"
  | "orbital"
  | "brackets"
  | "dual-ring"
  | "shard"
  | "spotlight";

interface CursorPreset {
  id: CursorId;
  label: string;
  size: number;
  hoverSize: number;
  lag: number;
}

const CURSOR_PRESETS: CursorPreset[] = [
  { id: "crosshair", label: "Crosshair Reticle", size: 30, hoverSize: 48, lag: 0.2 },
  { id: "diamond", label: "Diamond Beacon", size: 24, hoverSize: 44, lag: 0.16 },
  { id: "orbital", label: "Orbital Halo", size: 42, hoverSize: 60, lag: 0.13 },
  { id: "brackets", label: "Corner Brackets", size: 34, hoverSize: 54, lag: 0.18 },
  { id: "dual-ring", label: "Dual Target", size: 46, hoverSize: 64, lag: 0.12 },
  { id: "shard", label: "Vector Shard", size: 26, hoverSize: 36, lag: 0.28 },
  { id: "spotlight", label: "Spotlight Lens", size: 54, hoverSize: 78, lag: 0.14 },
];

const STORAGE_KEY = "rb-last-cursor-idx";

function pickNextCursorIndex(): number {
  let prev = -1;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw !== null) prev = Number(raw);
  } catch {
    // Ignore storage restrictions
  }

  let next = Math.floor(Math.random() * CURSOR_PRESETS.length);
  if (CURSOR_PRESETS.length > 1 && next === prev) {
    next = (next + 1 + Math.floor(Math.random() * (CURSOR_PRESETS.length - 1))) % CURSOR_PRESETS.length;
  }

  try {
    sessionStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    // Ignore storage restrictions
  }
  return next;
}

function CursorShape({
  preset,
  hovering,
  pressing,
}: {
  preset: CursorPreset;
  hovering: boolean;
  pressing: boolean;
}) {
  const s = hovering ? preset.hoverSize : preset.size;
  const scale = pressing ? 0.78 : 1;

  const wrapperStyle: React.CSSProperties = {
    width: `${s}px`,
    height: `${s}px`,
    transform: `scale(${scale})`,
    transition:
      "width 0.22s cubic-bezier(0.22, 1, 0.36, 1), height 0.22s cubic-bezier(0.22, 1, 0.36, 1), transform 0.12s ease, opacity 0.2s ease",
  };

  switch (preset.id) {
    case "crosshair":
      return (
        <div
          className="cursor-svg-wrap flex items-center justify-center"
          style={{
            ...wrapperStyle,
            transform: `scale(${scale}) rotate(${hovering ? 45 : 0}deg)`,
          }}
        >
          <svg
            viewBox="0 0 40 40"
            className="w-full h-full overflow-visible"
            style={{ filter: "drop-shadow(0 0 2px rgba(0,0,0,0.85))" }}
            aria-hidden="true"
          >
            <circle
              cx="20"
              cy="20"
              r="11"
              fill={hovering ? "rgba(163, 230, 53, 0.16)" : "none"}
              stroke="#A3E635"
              strokeWidth="1.6"
            />
            <line x1="20" y1="2" x2="20" y2="10" stroke="#A3E635" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="20" y1="30" x2="20" y2="38" stroke="#A3E635" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="2" y1="20" x2="10" y2="20" stroke="#A3E635" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="30" y1="20" x2="38" y2="20" stroke="#A3E635" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "diamond":
      return (
        <div
          className="flex items-center justify-center"
          style={{
            ...wrapperStyle,
            transform: `scale(${scale}) rotate(${hovering ? 135 : 45}deg)`,
            borderRadius: hovering ? "10px" : "3px",
            border: "2px solid #A3E635",
            backgroundColor: hovering ? "rgba(163, 230, 53, 0.18)" : "rgba(11, 13, 16, 0.2)",
            boxShadow: "0 0 0 1px rgba(11, 13, 16, 0.65), 0 0 14px rgba(163, 230, 53, 0.35)",
          }}
        />
      );

    case "orbital":
      return (
        <div
          className="relative rounded-full flex items-center justify-center"
          style={{
            ...wrapperStyle,
            border: "1.5px solid #A3E635",
            backgroundColor: hovering ? "rgba(163, 230, 53, 0.12)" : "transparent",
            boxShadow: "0 0 0 1px rgba(11, 13, 16, 0.6), 0 0 16px rgba(163, 230, 53, 0.25)",
          }}
        >
          <span
            className="absolute inset-0 rounded-full"
            style={{
              animation: `cursor-orbit ${hovering ? "1.1s" : "2.6s"} linear infinite`,
            }}
          >
            <span
              className="absolute -top-[4px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
              style={{
                backgroundColor: "#A3E635",
                boxShadow: "0 0 0 1.5px #0B0D10, 0 0 8px rgba(163, 230, 53, 0.9)",
              }}
            />
          </span>
        </div>
      );

    case "brackets":
      return (
        <div className="relative" style={wrapperStyle}>
          <svg
            viewBox="0 0 40 40"
            className="w-full h-full overflow-visible"
            style={{ filter: "drop-shadow(0 0 2px rgba(0,0,0,0.85))" }}
            aria-hidden="true"
          >
            <path d="M12 4 H4 V12" fill="none" stroke="#A3E635" strokeWidth="2.4" strokeLinecap="square" />
            <path d="M28 4 H36 V12" fill="none" stroke="#A3E635" strokeWidth="2.4" strokeLinecap="square" />
            <path d="M4 28 V36 H12" fill="none" stroke="#A3E635" strokeWidth="2.4" strokeLinecap="square" />
            <path d="M36 28 V36 H28" fill="none" stroke="#A3E635" strokeWidth="2.4" strokeLinecap="square" />
            {hovering && (
              <rect
                x="7"
                y="7"
                width="26"
                height="26"
                rx="4"
                fill="rgba(163, 230, 53, 0.14)"
                stroke="rgba(163, 230, 53, 0.35)"
                strokeWidth="1"
              />
            )}
          </svg>
        </div>
      );

    case "dual-ring":
      return (
        <div
          className="relative rounded-full flex items-center justify-center"
          style={{
            ...wrapperStyle,
            border: "1.5px dashed #A3E635",
            boxShadow: "0 0 0 1px rgba(11, 13, 16, 0.55)",
            animation: `cursor-orbit ${hovering ? "3s" : "8s"} linear infinite`,
          }}
        >
          <span
            className="rounded-full"
            style={{
              width: "56%",
              height: "56%",
              border: "1.8px solid var(--text)",
              backgroundColor: hovering ? "rgba(163, 230, 53, 0.2)" : "transparent",
              boxShadow: "0 0 0 1px rgba(11, 13, 16, 0.55)",
            }}
          />
        </div>
      );

    case "shard":
      return (
        <div
          style={{
            ...wrapperStyle,
            transformOrigin: "3px 3px",
          }}
        >
          <svg
            viewBox="0 0 32 32"
            className="w-full h-full overflow-visible"
            style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.65))" }}
            aria-hidden="true"
          >
            <path
              d="M3 2 L27 14 L15.5 16.5 L12.5 28 Z"
              fill={hovering ? "#E8EAF0" : "#A3E635"}
              stroke="#0B0D10"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "spotlight":
    default:
      return (
        <div
          className="rounded-full flex items-center justify-center"
          style={{
            ...wrapperStyle,
            border: `2px solid ${hovering ? "#A3E635" : "rgba(163, 230, 53, 0.85)"}`,
            background: hovering
              ? "radial-gradient(circle, rgba(163,230,53,0.28) 0%, rgba(163,230,53,0.08) 65%, transparent 100%)"
              : "radial-gradient(circle, rgba(163,230,53,0.16) 0%, rgba(11,13,16,0.06) 60%, transparent 100%)",
            boxShadow: "0 0 0 1.5px rgba(11, 13, 16, 0.6), 0 0 24px rgba(163, 230, 53, 0.3)",
          }}
        />
      );
  }
}

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [presetIdx, setPresetIdx] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressing, setPressing] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const preset = presetIdx !== null ? CURSOR_PRESETS[presetIdx] : null;
  const presetRef = useRef<CursorPreset | null>(null);
  presetRef.current = preset;

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;

    const chosen = pickNextCursorIndex();
    setPresetIdx(chosen);
    setShowToast(true);
    document.body.classList.add("has-custom-cursor");

    const hideToastTimer = setTimeout(() => setShowToast(false), 2600);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let prevX = mouseX;
    let rafId = 0;
    let rippleCounter = 0;
    let shownOnce = false;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!shownOnce) {
        shownOnce = true;
        ringX = mouseX;
        ringY = mouseY;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select, [data-cursor='hover']")
      );
      setHovering(isInteractive);
    };

    const handleDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      setPressing(true);
      const id = ++rippleCounter;
      const x = e.clientX;
      const y = e.clientY;
      setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 520);
    };

    const handleUp = () => setPressing(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const tick = () => {
      const active = presetRef.current;
      const lag = active ? active.lag : 0.16;
      ringX += (mouseX - ringX) * lag;
      ringY += (mouseY - ringY) * lag;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      if (outerRef.current) {
        if (active?.id === "shard") {
          const vx = Math.max(-18, Math.min(18, (mouseX - prevX) * 0.9));
          outerRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) rotate(${vx}deg)`;
        } else {
          outerRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        }
      }

      prevX = mouseX;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      clearTimeout(hideToastTimer);
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!preset || presetIdx === null) return null;

  return (
    <>
      {/* Click Ripple Bursts */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="cursor-ripple"
          style={{ left: `${r.x}px`, top: `${r.y}px` }}
          aria-hidden="true"
        />
      ))}

      {/* Trailing Interactive Shape */}
      <div
        ref={outerRef}
        className="custom-cursor-layer"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.2s ease",
        }}
        aria-hidden="true"
      >
        <CursorShape preset={preset} hovering={hovering} pressing={pressing} />
      </div>

      {/* Precision Center Core Dot (always crisp on light & dark backgrounds) */}
      {preset.id !== "shard" && (
        <div
          ref={dotRef}
          className="custom-cursor-dot"
          style={{
            opacity: visible ? 1 : 0,
            width: pressing ? "10px" : hovering ? "5px" : "7px",
            height: pressing ? "10px" : hovering ? "5px" : "7px",
          }}
          aria-hidden="true"
        />
      )}

      {/* Subtle transient indicator showing which cursor loaded this visit */}
      <div
        className="fixed bottom-5 left-5 z-[9995] pointer-events-none hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full font-mono-meta text-[10px] uppercase tracking-[0.18em] transition-all duration-500"
        style={{
          opacity: showToast ? 1 : 0,
          transform: showToast ? "translateY(0)" : "translateY(8px)",
          backgroundColor: "rgba(11, 13, 16, 0.88)",
          color: "#E8EAF0",
          border: "1px solid rgba(163, 230, 53, 0.35)",
          backdropFilter: "blur(10px)",
        }}
        aria-hidden="true"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#A3E635]" />
        <span>
          Cursor 0{presetIdx + 1}/0{CURSOR_PRESETS.length} · {preset.label}
        </span>
      </div>
    </>
  );
}
