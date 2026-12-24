"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BEYOND_TECH, SKILL_GROUPS } from "@/data/portfolio";

export default function Skills() {
  const [hoveredTip, setHoveredTip] = useState<{ name: string; tip: string } | null>(null);

  return (
    <section
      id="skills"
      className="py-24 md:py-32 relative"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10"
        >
          <div>
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] mb-4" style={{ color: "var(--accent)" }}>
              07 / Skills &amp; Capabilities
            </p>
            <h2
              className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-[clamp(2.25rem,5vw,4rem)]"
              style={{ color: "var(--text)" }}
            >
              The tools I work with.
              <br />
              The skills I bring.
            </h2>
          </div>
          <p className="text-sm max-w-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Grouped honestly by discipline — hover any skill for real context. No artificial percentages.
          </p>
        </motion.div>

        {/* Live Context Readout Bar (from original portfolio's honest hover context) */}
        <div
          className="mb-6 rounded-xl px-4 py-2.5 flex items-center gap-3 min-h-[40px] transition-colors"
          style={{
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: hoveredTip ? "var(--accent)" : "var(--text-muted)" }}
          />
          {hoveredTip ? (
            <p className="text-xs sm:text-[13px]" style={{ color: "var(--text-secondary)" }}>
              <span className="font-mono-meta font-semibold mr-2" style={{ color: "var(--accent)" }}>
                {hoveredTip.name}
              </span>
              {hoveredTip.tip}
            </p>
          ) : (
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--text-muted)" }}>
              Hover or focus a capability below to see where I&apos;ve applied it
            </p>
          )}
        </div>

        {/* Clean Editorial Capabilities Grid (3×3 balanced) */}
        <div
          className="rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          style={{
            border: "1px solid var(--border)",
            backgroundColor: "var(--surface)",
          }}
        >
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.area}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="p-6 flex flex-col justify-between gap-5"
              style={{
                borderRight: "1px solid var(--border)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold mb-1.5" style={{ color: "var(--text)" }}>
                  {group.area}
                </h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
                  {group.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onMouseEnter={() =>
                      item.tip ? setHoveredTip({ name: item.name, tip: item.tip }) : undefined
                    }
                    onMouseLeave={() => setHoveredTip(null)}
                    onFocus={() =>
                      item.tip ? setHoveredTip({ name: item.name, tip: item.tip }) : undefined
                    }
                    onBlur={() => setHoveredTip(null)}
                    className="font-mono-meta text-[11px] px-2.5 py-1 rounded-lg transition-colors duration-200 cursor-default"
                    style={{
                      backgroundColor:
                        hoveredTip?.name === item.name ? "var(--accent-soft)" : "var(--bg)",
                      color:
                        hoveredTip?.name === item.name
                          ? "var(--accent)"
                          : "var(--text-secondary)",
                      border: `1px solid ${
                        hoveredTip?.name === item.name
                          ? "var(--accent-border)"
                          : "var(--border)"
                      }`,
                    }}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Beyond Technology Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mt-12 editorial-surface rounded-2xl p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: "var(--accent)" }}>
                Beyond Technology
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight mb-2" style={{ color: "var(--text)" }}>
                Hybrid execution.
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Capabilities shaped through leading chapters, organizing multi-city hackathons, and collaborating across teams.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BEYOND_TECH.map((line, i) => (
                <div
                  key={line}
                  className="flex items-center gap-3 rounded-xl px-4 py-3.5"
                  style={{
                    backgroundColor: "var(--bg)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <span className="font-mono-meta text-[11px]" style={{ color: "var(--accent)" }}>
                    0{i + 1}
                  </span>
                  <span className="text-sm font-medium" style={{ color: "var(--text)" }}>
                    {line}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
