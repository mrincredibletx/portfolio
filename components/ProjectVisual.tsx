"use client";

import React from "react";
import { ProjectCaseStudy } from "@/data/portfolio";

/**
 * Editorial architectural visuals for project cards and case-study headers.
 * Designed to avoid fake stock/template screenshots while keeping each card ultra-crisp.
 */
export default function ProjectVisual({
  theme,
  compact = false,
}: {
  theme: ProjectCaseStudy["visualTheme"];
  compact?: boolean;
}) {
  if (theme === "farmflow") {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex flex-col justify-between p-6 sm:p-8 select-none ${
          compact ? "min-h-[240px]" : "min-h-[300px] md:min-h-[360px]"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 80% 10%, rgba(163, 230, 53, 0.22), transparent 55%), linear-gradient(155deg, #101512 0%, #0B0D10 60%, #141A15 100%)",
        }}
      >
        {/* Subtle contour/grid overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(163,230,53,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(163,230,53,0.18) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
          }}
        />
        {/* Stylized telemetry arc */}
        <svg
          viewBox="0 0 400 180"
          className="absolute right-0 bottom-0 w-4/5 max-w-[440px] opacity-35 pointer-events-none"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 150 Q90 95, 165 112 T310 55 T400 32" stroke="#A3E635" strokeWidth="2" />
          <path d="M0 165 Q100 120, 185 130 T340 85 T400 68" stroke="#A3E635" strokeWidth="1" strokeDasharray="4 5" opacity="0.6" />
          <circle cx="165" cy="112" r="4" fill="#A3E635" />
          <circle cx="310" cy="55" r="5" fill="#A3E635" />
          <circle cx="310" cy="55" r="12" stroke="#A3E635" opacity="0.4" />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#A3E635]">
            FARMFLOW // SYSTEM PREVIEW
          </span>
          <span className="font-mono-meta text-[10px] px-2 py-0.5 rounded-full border border-[#A3E635]/40 text-[#A3E635] bg-[#A3E635]/10">
            FLAGSHIP
          </span>
        </div>

        <div className="relative z-10 mt-8 grid grid-cols-3 gap-2.5 max-w-[420px]">
          {[
            { k: "Layer 01", v: "Workflows" },
            { k: "Layer 02", v: "FastAPI" },
            { k: "Layer 03", v: "AI Advisory" },
          ].map((node) => (
            <div
              key={node.k}
              className="rounded-xl p-3 border border-white/10 bg-black/45 backdrop-blur-md"
            >
              <p className="font-mono-meta text-[9px] uppercase tracking-[0.16em] text-white/45">
                {node.k}
              </p>
              <p className="font-display text-xs sm:text-sm font-semibold text-[#E8EAF0] mt-1">
                {node.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (theme === "jury") {
    return (
      <div
        className="relative w-full h-full min-h-[240px] overflow-hidden flex flex-col justify-between p-6 select-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 20% 100%, rgba(163, 230, 53, 0.14), transparent 55%), linear-gradient(155deg, #13161C 0%, #0B0D10 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(232,234,240,0.4) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-white/55">
            ON-CHAIN LEDGER
          </span>
          <span className="font-mono-meta text-[10px] text-[#A3E635]">ETH · SOLIDITY</span>
        </div>

        <div className="relative z-10 flex items-center gap-2.5 my-4">
          {["0xA4", "0x7F", "0xC9", "VOTE"].map((blk, i) => (
            <React.Fragment key={blk}>
              <div
                className={`flex-1 rounded-xl border p-3 text-center ${
                  i === 3
                    ? "border-[#A3E635]/50 bg-[#A3E635]/10"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <p
                  className={`font-mono-meta text-[11px] font-semibold ${
                    i === 3 ? "text-[#A3E635]" : "text-white/80"
                  }`}
                >
                  {blk}
                </p>
              </div>
              {i < 3 && <span className="text-white/25 font-mono-meta text-xs">→</span>}
            </React.Fragment>
          ))}
        </div>

        <p className="relative z-10 font-mono-meta text-[10px] text-white/40 uppercase tracking-[0.16em]">
          Immutable Ballots · Auditable Judging
        </p>
      </div>
    );
  }

  if (theme === "diabetes") {
    return (
      <div
        className="relative w-full h-full min-h-[240px] overflow-hidden flex flex-col justify-between p-6 select-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 85% 20%, rgba(163, 230, 53, 0.16), transparent 55%), linear-gradient(155deg, #10151A 0%, #0B0D10 100%)",
        }}
      >
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-white/55">
            INFERENCE PIPELINE
          </span>
          <span className="font-mono-meta text-[10px] text-[#A3E635]">SCIKIT-LEARN</span>
        </div>

        <div className="relative z-10 my-5 flex items-end gap-2 h-20 px-1">
          {[36, 54, 48, 72, 62, 88, 78, 94, 68].map((h, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t-md transition-all duration-500"
              style={{
                height: `${h}%`,
                background:
                  idx === 7
                    ? "#A3E635"
                    : "linear-gradient(180deg, rgba(232,234,240,0.32), rgba(232,234,240,0.06))",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono-meta text-[10px] text-white/40 uppercase tracking-[0.16em]">
          <span>Feature Pipeline</span>
          <span>Streamlit UI</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full min-h-[240px] overflow-hidden flex flex-col justify-between p-6 select-none"
      style={{
        background:
          "radial-gradient(ellipse 80% 70% at 50% 0%, rgba(163, 230, 53, 0.14), transparent 55%), linear-gradient(160deg, #15181D 0%, #0B0D10 100%)",
      }}
    >
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-white/55">
          EDITORIAL SYSTEM
        </span>
        <span className="font-mono-meta text-[10px] text-[#A3E635]">2026</span>
      </div>

      <div className="relative z-10 my-4">
        <p className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-[#E8EAF0] leading-none">
          RAKESH<span className="text-[#A3E635]">.</span>
        </p>
        <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-white/45 mt-2">
          Technology × Leadership × Execution
        </p>
      </div>

      <div className="relative z-10 flex items-center gap-2 font-mono-meta text-[10px]">
        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/60">
          #0B0D10
        </span>
        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/60">
          #15181D
        </span>
        <span className="px-2 py-0.5 rounded bg-[#A3E635]/15 border border-[#A3E635]/40 text-[#A3E635]">
          #A3E635
        </span>
      </div>
    </div>
  );
}
