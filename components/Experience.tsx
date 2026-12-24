"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  EARLIER_CONTRIBUTIONS,
  EXPERIENCE_ROLES,
  VIRTUAL_PROGRAMS,
} from "@/data/portfolio";
import { assetPath } from "@/lib/utils";
import { ChevronDown } from "@/components/Icons";

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [showVirtual, setShowVirtual] = useState(false);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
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
          className="mb-16 max-w-3xl"
        >
          <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] mb-4" style={{ color: "var(--accent)" }}>
            03 / Experience &amp; Leadership
          </p>
          <h2
            className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-[clamp(2.25rem,5vw,4rem)]"
            style={{ color: "var(--text)" }}
          >
            Taking ideas from people to possibilities.
          </h2>
        </motion.div>

        {/* Interactive Scroll-Linked Vertical Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Base rail */}
          <div
            className="absolute left-5 md:left-7 top-2 bottom-2 w-px"
            style={{ backgroundColor: "var(--border)" }}
            aria-hidden="true"
          />
          {/* Animated lime progress rail */}
          <motion.div
            className="absolute left-5 md:left-7 top-2 bottom-2 w-[2px] -translate-x-[0.5px] origin-top"
            style={{
              scaleY: lineScale,
              backgroundColor: "var(--accent)",
            }}
            aria-hidden="true"
          />

          <div className="space-y-8 md:space-y-10">
            {EXPERIENCE_ROLES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.04 }}
                className="relative pl-14 md:pl-20 group"
              >
                {/* Monogram node */}
                <div
                  className="absolute left-0 md:left-2 top-5 w-10 h-10 rounded-full flex items-center justify-center font-mono-meta text-[10px] font-semibold tracking-wider transition-all duration-300"
                  style={{
                    backgroundColor: "var(--bg)",
                    border: "1px solid var(--border-strong)",
                    color: "var(--accent)",
                  }}
                >
                  {item.orgShort}
                </div>

                <div className="editorial-card rounded-2xl overflow-hidden">
                  <div
                    className={`grid grid-cols-1 ${
                      item.image ? "lg:grid-cols-12" : ""
                    }`}
                  >
                    <div
                      className={`p-6 sm:p-8 flex flex-col justify-between ${
                        item.image ? "lg:col-span-7 xl:col-span-8" : ""
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em]" style={{ color: "var(--accent)" }}>
                            {item.period}
                          </span>
                          <span className="font-mono-meta text-[11px]" style={{ color: "var(--text-muted)" }}>
                            {item.location}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight" style={{ color: "var(--text)" }}>
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium mt-1 mb-4" style={{ color: "var(--text-muted)" }}>
                          {item.org}
                        </p>

                        <p className="text-[15px] leading-[1.75] mb-4" style={{ color: "var(--text-secondary)" }}>
                          {item.description}
                        </p>

                        <ul className="space-y-2 mb-5">
                          {item.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                              <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: "var(--accent)" }} />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {item.metrics && item.metrics.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                          {item.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="font-mono-meta text-[11px] px-3 py-1 rounded-full font-medium"
                              style={{
                                backgroundColor: "var(--accent-soft)",
                                color: "var(--accent)",
                                border: "1px solid var(--accent-border)",
                              }}
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {item.image && (
                      <div className="lg:col-span-5 xl:col-span-4 relative min-h-[220px] lg:min-h-full overflow-hidden">
                        <img
                          src={assetPath(item.image)}
                          alt={item.imageAlt ?? item.role}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(11,13,16,0.35) 0%, transparent 45%)",
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Earlier Contributions Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mt-16 pt-12"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em] mb-6" style={{ color: "var(--text-muted)" }}>
            Earlier Contributions · Design &amp; Visual Identity
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EARLIER_CONTRIBUTIONS.map((item) => (
              <div key={`${item.role}-${item.org}`} className="editorial-surface rounded-2xl p-6">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h4 className="font-display text-lg font-semibold" style={{ color: "var(--text)" }}>
                    {item.role}
                  </h4>
                  <span
                    className="font-mono-meta text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: "var(--bg)",
                      color: "var(--text-secondary)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {item.org}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Collapsible Virtual Programs & Training */}
        <div className="mt-10 editorial-surface rounded-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowVirtual((v) => !v)}
            className="w-full px-6 py-4 flex items-center justify-between text-left transition-colors"
            style={{ color: "var(--text)" }}
            aria-expanded={showVirtual}
          >
            <div>
              <p className="font-display text-base font-semibold">
                Virtual Programs &amp; Structured Training ({VIRTUAL_PROGRAMS.length})
              </p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                EduSkills Foundation tracks across AWS Cloud, AI/ML, Data Engineering, Cybersecurity &amp; IoT.
              </p>
            </div>
            <ChevronDown
              size={18}
              className={`shrink-0 transition-transform duration-300 ${
                showVirtual ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {showVirtual && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-6 pt-2"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  {VIRTUAL_PROGRAMS.map((vp) => (
                    <div
                      key={`${vp.role}-${vp.period}`}
                      className="rounded-xl p-4"
                      style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
                    >
                      <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
                        {vp.period}
                      </p>
                      <h5 className="font-display text-sm font-semibold mt-1" style={{ color: "var(--text)" }}>
                        {vp.role}
                      </h5>
                      <p className="text-xs mt-0.5 mb-2" style={{ color: "var(--text-muted)" }}>
                        {vp.org}
                      </p>
                      <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {vp.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
