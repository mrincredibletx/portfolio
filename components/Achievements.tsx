"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { assetPath } from "@/lib/utils";

const filters = ["All", "Research", "Academic", "Certification", "Community"] as const;

export default function Achievements() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible =
    filter === "All"
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === filter);

  return (
    <section
      id="achievements"
      className="py-24 md:py-32 relative"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading + Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div>
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] mb-4" style={{ color: "var(--accent)" }}>
              06 / Achievements &amp; Recognition
            </p>
            <h2
              className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-[clamp(2.25rem,5vw,4rem)]"
              style={{ color: "var(--text)" }}
            >
              Milestones along the way.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200"
                  style={{
                    backgroundColor: active ? "var(--accent)" : "var(--surface)",
                    color: active ? "var(--accent-ink)" : "var(--text-secondary)",
                    border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Clean Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="editorial-card rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              {item.image && (
                <div className="h-40 overflow-hidden relative" style={{ borderBottom: "1px solid var(--border)" }}>
                  <img
                    src={assetPath(item.image)}
                    alt={item.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 30%, rgba(11,13,16,0.7) 100%)",
                    }}
                  />
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em]" style={{ color: "var(--accent)" }}>
                      {item.category}
                    </span>
                    <span className="font-mono-meta text-[10px]" style={{ color: "var(--text-muted)" }}>
                      {item.year}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug tracking-tight mb-1.5" style={{ color: "var(--text)" }}>
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium mb-3" style={{ color: "var(--text-muted)" }}>
                    {item.issuer}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {item.description}
                  </p>
                </div>

                <div
                  className="pt-4 flex items-center justify-between gap-2"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em]" style={{ color: "var(--text-muted)" }}>
                    {item.proofLabel}
                  </span>
                  {item.highlight && (
                    <span
                      className="font-mono-meta text-[10px] px-2.5 py-0.5 rounded-full font-medium"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent)",
                        border: "1px solid var(--accent-border)",
                      }}
                    >
                      {item.highlight}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
