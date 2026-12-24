"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HERO_PILLARS, SITE } from "@/data/portfolio";
import { assetPath } from "@/lib/utils";
import { ArrowDown, ArrowUpRight } from "@/components/Icons";

const marqueeItems = [
  "Technology × Leadership × Execution",
  "AceHack 5.0 · 5,000+ Registrations",
  "GDG UEM Jaipur",
  "ACM UEMJ Chairperson",
  "AI/ML & Computer Vision",
  "FarmFlow · Geospatial AgriTech",
  "2× IEEE Research Publications",
  "165,121 LinkedIn Impressions · 4K+ Followers",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % SITE.rotatingRoles.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 md:pt-28 pb-16 overflow-hidden flex flex-col justify-between"
      style={{ backgroundImage: "var(--hero-vignette)" }}
    >
      {/* Subtle architectural background grid */}
      <div
        className="absolute inset-0 architectural-grid opacity-[0.22] pointer-events-none"
        style={{
          maskImage: "radial-gradient(ellipse 80% 65% at 50% 35%, black 20%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 65% at 50% 35%, black 20%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center">
        {/* Top Metadata Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 md:mb-14"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div className="flex items-center gap-3 font-mono-meta text-[11px] uppercase tracking-[0.18em]">
            <span style={{ color: "var(--accent)" }}>01</span>
            <span style={{ color: "var(--border-strong)" }}>/</span>
            <span style={{ color: "var(--text-secondary)" }}>Hello, I&apos;m {SITE.name}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono-meta text-[11px] uppercase tracking-[0.16em]">
            <span style={{ color: "var(--text-muted)" }}>{SITE.shortLocation}</span>
            <span className="inline-flex items-center gap-2" style={{ color: "var(--text)" }}>
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--accent)" }}
              />
              {SITE.status}
            </span>
          </div>
        </motion.div>

        {/* Main Split Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Typography & CTAs */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mb-5 flex items-center gap-3 font-mono-meta text-xs"
            >
              <span style={{ color: "var(--text-muted)" }}>ROLE</span>
              <span style={{ color: "var(--accent)" }}>→</span>
              <div className="relative h-5 overflow-hidden flex-1 min-w-[220px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={SITE.rotatingRoles[roleIdx]}
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -16, opacity: 0 }}
                    transition={{ duration: 0.32, ease: "easeOut" }}
                    className="block font-medium"
                    style={{ color: "var(--text)" }}
                  >
                    {SITE.rotatingRoles[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold tracking-[-0.04em] leading-[0.98] text-[clamp(2.6rem,6vw,5.4rem)] mb-7"
              style={{ color: "var(--text)" }}
            >
              Building technology.
              <br />
              Leading communities.
              <br />
              Creating{" "}
              <span style={{ color: "var(--accent)" }}>impact</span>
              <span style={{ color: "var(--text-muted)" }}>.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg leading-[1.7] max-w-2xl mb-4"
              style={{ color: "var(--text-secondary)" }}
            >
              I&apos;m a Computer Science student, technology enthusiast and community builder
              passionate about AI/ML, emerging technologies and creating meaningful experiences
              through technology.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="text-sm sm:text-[15px] leading-[1.7] max-w-xl mb-9"
              style={{ color: "var(--text-muted)" }}
            >
              From developing software projects to leading developer communities and organizing
              large-scale hackathons, I enjoy turning ideas into things that make an impact.
            </motion.p>

            {/* Primary CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
              >
                <span>Explore My Work</span>
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium transition-colors duration-200"
                style={{
                  backgroundColor: "var(--surface)",
                  color: "var(--text)",
                  border: "1px solid var(--border-strong)",
                }}
              >
                <span>Let&apos;s Connect</span>
              </a>

              <a
                href={SITE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium transition-colors duration-200"
                style={{ color: "var(--text-secondary)" }}
              >
                <span className="group-hover:underline underline-offset-4">Download Resume</span>
                <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT: Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 xl:col-span-4 max-w-[400px] w-full mx-auto lg:mx-0 lg:ml-auto"
          >
            <div
              className="relative p-2.5 rounded-2xl"
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              {/* Subtle corner ticks */}
              <span className="absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 rounded-tl-2xl" style={{ borderColor: "var(--accent)" }} aria-hidden="true" />
              <span className="absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 rounded-br-2xl" style={{ borderColor: "var(--accent)" }} aria-hidden="true" />

              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden group">
                <img
                  src={assetPath("/hero-profile.jpeg")}
                  alt="Rakesh Bangra portrait"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(180deg, transparent 58%, rgba(11,13,16,0.78) 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between text-white">
                  <div>
                    <p className="font-display text-sm font-semibold tracking-tight">Rakesh Bangra</p>
                    <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-white/70">
                      B.Tech CSE (AI/ML) · UEM Jaipur
                    </p>
                  </div>
                  <span
                    className="font-mono-meta text-[10px] px-2 py-0.5 rounded-full font-semibold"
                    style={{ backgroundColor: "#A3E635", color: "#0B0D10" }}
                  >
                    9.48 CGPA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Three Identity Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-14 md:mt-16"
        >
          {HERO_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="editorial-card rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                    {pillar.index}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--border-strong)" }} />
                </div>
                <h2 className="font-display text-xl font-semibold tracking-tight mb-2" style={{ color: "var(--text)" }}>
                  {pillar.title}
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {pillar.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2" style={{ borderTop: "1px solid var(--border)" }}>
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-meta text-[10px] px-2 py-0.5 rounded-md"
                    style={{ color: "var(--text-muted)", backgroundColor: "var(--bg)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Kinetic Editorial Marquee */}
      <div
        className="mt-14 py-3.5 overflow-hidden select-none"
        style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
        aria-hidden="true"
      >
        <div className="animate-marquee flex items-center gap-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-mono-meta text-[11px] uppercase tracking-[0.22em] whitespace-nowrap"
              style={{ color: "var(--text-muted)" }}
            >
              <span>{item}</span>
              <span style={{ color: "var(--accent)" }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
