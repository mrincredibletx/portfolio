"use client";

import React from "react";
import { ProjectCaseStudy } from "@/data/portfolio";

/**
 * Editorial architectural visuals for project cards and case-study headers.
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
          compact ? "min-h-[240px]" : "min-h-[300px] md:min-h-[370px]"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 75% 22%, rgba(163, 230, 53, 0.22), transparent 56%), radial-gradient(ellipse 65% 65% at 22% 85%, rgba(56, 189, 248, 0.12), transparent 58%), linear-gradient(155deg, #0E1412 0%, #0B0D10 62%, #111815 100%)",
        }}
      >
        {/* Topographic coordinate grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(163,230,53,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(163,230,53,0.16) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Stylized elevation contours + water-accumulation drainage basin */}
        <svg
          viewBox="0 0 520 260"
          className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path d="M-20 190 C70 120, 140 210, 235 150 C315 100, 390 140, 540 65" stroke="#A3E635" strokeWidth="1.2" opacity="0.45" />
          <path d="M-20 215 C90 155, 165 230, 265 170 C350 120, 415 160, 540 95" stroke="#A3E635" strokeWidth="1" opacity="0.3" />
          <path d="M-20 160 C65 95, 130 185, 210 125 C295 65, 385 110, 540 35" stroke="#A3E635" strokeWidth="1" strokeDasharray="4 6" opacity="0.35" />
          {/* Basin contour rings */}
          <ellipse cx="355" cy="145" rx="92" ry="48" stroke="#38BDF8" strokeWidth="1" opacity="0.32" />
          <ellipse cx="355" cy="145" rx="58" ry="30" stroke="#38BDF8" strokeWidth="1.2" opacity="0.48" fill="rgba(56,189,248,0.08)" />
          <ellipse cx="355" cy="145" rx="26" ry="13" stroke="#38BDF8" strokeWidth="1.5" opacity="0.7" fill="rgba(56,189,248,0.16)" />
          {/* Drainage flow path */}
          <path d="M180 95 Q260 120 355 145 T485 205" stroke="#A3E635" strokeWidth="2" strokeLinecap="round" />
          <circle cx="180" cy="95" r="4" fill="#A3E635" />
          <circle cx="355" cy="145" r="5" fill="#38BDF8" />
          <circle cx="485" cy="205" r="4" fill="#A3E635" />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#A3E635]">
            FARMFLOW // GEOSPATIAL DRAINAGE &amp; GRADING
          </span>
          <span className="font-mono-meta text-[10px] px-2 py-0.5 rounded-full border border-[#A3E635]/40 text-[#A3E635] bg-[#A3E635]/10">
            FLAGSHIP
          </span>
        </div>

        <div className="relative z-10 mt-8 grid grid-cols-3 gap-2.5 max-w-[440px]">
          {[
            { k: "Terrain", v: "Elevation Map" },
            { k: "Analysis", v: "NumPy + FastAPI" },
            { k: "Output", v: "Drainage Plan" },
          ].map((node) => (
            <div
              key={node.k}
              className="rounded-xl p-3 border border-white/10 bg-black/50 backdrop-blur-md"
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

  if (theme === "monitoring") {
    return (
      <div
        className="relative w-full h-full min-h-[240px] overflow-hidden flex flex-col justify-between p-6 select-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 70% 25%, rgba(163, 230, 53, 0.16), transparent 55%), linear-gradient(155deg, #101319 0%, #0B0D10 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(232,234,240,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(232,234,240,0.18) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-white/55">
            CV PIPELINE // LIVE
          </span>
          <span className="font-mono-meta text-[10px] text-[#A3E635]">OPENCV · FLASK</span>
        </div>

        {/* Stylized face-detection bounding frame */}
        <div className="relative z-10 my-3 flex items-center justify-center">
          <div className="relative w-28 h-24 rounded-lg border border-[#A3E635]/60 bg-[#A3E635]/[0.06] flex flex-col items-center justify-center">
            <span className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-[#A3E635]" />
            <span className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-[#A3E635]" />
            <span className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-[#A3E635]" />
            <span className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-[#A3E635]" />
            <span className="w-7 h-7 rounded-full border border-white/40 mb-1" />
            <span className="font-mono-meta text-[9px] text-[#A3E635] uppercase tracking-wider">
              ID MATCHED
            </span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono-meta text-[10px] text-white/40 uppercase tracking-[0.16em]">
          <span>Frame Encoding</span>
          <span>SQL Attendance</span>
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
