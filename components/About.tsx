"use client";

import { motion } from "framer-motion";
import { ABOUT } from "@/data/portfolio";
import { assetPath } from "@/lib/utils";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 relative"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Index & Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-14 md:mb-16"
        >
          <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] mb-4" style={{ color: "var(--accent)" }}>
            02 / About Me
          </p>
          <h2
            className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-[clamp(2.25rem,5vw,4rem)]"
            style={{ color: "var(--text)" }}
          >
            {ABOUT.heading}
          </h2>
        </motion.div>

        {/* Main Grid: Sticky Portrait + Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Portrait + Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 lg:sticky lg:top-24 space-y-5"
          >
            <div
              className="rounded-2xl overflow-hidden relative group"
              style={{ border: "1px solid var(--border)", backgroundColor: "var(--surface)" }}
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={assetPath("/about-speaking.jpeg")}
                  alt="Rakesh Bangra speaking with a microphone at a developer event"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(180deg, transparent 55%, rgba(11,13,16,0.82) 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#A3E635] mb-1">
                    Community &amp; Stage
                  </p>
                  <p className="font-display text-base font-medium">
                    Connecting builders across hackathons &amp; campuses
                  </p>
                </div>
              </div>
            </div>

            {/* Compact Editorial Stat Grid */}
            <div className="grid grid-cols-2 gap-3">
              {ABOUT.quickStats.map((stat) => (
                <div key={stat.label} className="editorial-surface rounded-xl p-4">
                  <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
                    {stat.value}
                  </p>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] mt-1" style={{ color: "var(--accent)" }}>
                    {stat.label}
                  </p>
                  <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                    {stat.note}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Narrative + Education */}
          <div className="lg:col-span-7 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="space-y-5"
            >
              {ABOUT.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "font-display text-xl sm:text-2xl font-medium leading-[1.45] tracking-[-0.015em]"
                      : "text-[15px] sm:text-base leading-[1.8]"
                  }
                  style={{ color: idx === 0 ? "var(--text)" : "var(--text-secondary)" }}
                >
                  {text}
                </p>
              ))}
            </motion.div>

            {/* Personal Interests Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className="pt-8"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em] mb-4" style={{ color: "var(--text-muted)" }}>
                Personal Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {ABOUT.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium"
                    style={{
                      backgroundColor: "var(--surface)",
                      border: "1px solid var(--border)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Education Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className="editorial-surface rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between pb-4 mb-6" style={{ borderBottom: "1px solid var(--border)" }}>
                <h3 className="font-display text-lg font-semibold" style={{ color: "var(--text)" }}>
                  Education
                </h3>
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
                  2021 — 2027
                </span>
              </div>

              <div className="space-y-5">
                {ABOUT.education.map((edu, i) => (
                  <div
                    key={i}
                    className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 pb-5 last:pb-0"
                    style={{ borderBottom: i < ABOUT.education.length - 1 ? "1px solid var(--border)" : "none" }}
                  >
                    <div>
                      <p className="font-medium text-[15px]" style={{ color: "var(--text)" }}>
                        {edu.degree}
                      </p>
                      <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className="font-mono-meta text-[11px] px-2.5 py-1 rounded-full"
                        style={{ backgroundColor: "var(--bg)", color: "var(--text-secondary)" }}
                      >
                        {edu.duration}
                      </span>
                      <span
                        className="font-mono-meta text-[11px] px-2.5 py-1 rounded-full font-semibold"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent)",
                          border: "1px solid var(--accent-border)",
                        }}
                      >
                        {edu.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
