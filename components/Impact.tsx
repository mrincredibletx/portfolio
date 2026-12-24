"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  ACEHACK_STATS,
  ECOSYSTEM,
  IMPACT_GALLERY,
  OTHER_INITIATIVES,
  SITE,
} from "@/data/portfolio";
import { assetPath } from "@/lib/utils";
import Lightbox from "@/components/Lightbox";
import { ArrowUpRight, ExpandIcon, LinkedinIcon } from "@/components/Icons";

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export default function Impact() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });
  const bannerY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const bannerScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.14]);

  return (
    <section
      id="impact"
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
          className="mb-14 max-w-3xl"
        >
          <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] mb-4" style={{ color: "var(--accent)" }}>
            05 / Impact &amp; Community
          </p>
          <h2
            className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-[clamp(2.25rem,5vw,4rem)]"
            style={{ color: "var(--text)" }}
          >
            Building more than just technology.
          </h2>
        </motion.div>

        {/* Featured Story: AceHack 5.0 */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="editorial-surface rounded-3xl overflow-hidden mb-10"
        >
          {/* Full-bleed hero photograph with subtle scroll parallax */}
          <div ref={bannerRef} className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden group">
            <motion.img
              style={{ y: bannerY, scale: bannerScale }}
              src={assetPath("/about-cinematic-bg.jpeg")}
              alt="Rakesh addressing a packed auditorium during a university technology initiative"
              className="w-full h-full object-cover object-center will-change-transform"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(11,13,16,0.18) 0%, rgba(11,13,16,0.55) 55%, rgba(11,13,16,0.92) 100%)",
              }}
            />
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono-meta uppercase tracking-[0.14em] bg-black/55 backdrop-blur-md text-white border border-white/15 hover:border-[#A3E635] hover:text-[#A3E635] transition-colors"
            >
              <ExpandIcon size={12} /> View Gallery
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 text-white">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#A3E635] mb-2">
                Featured Story · Rajasthan&apos;s First MLH-Partner Hackathon
              </p>
              <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight max-w-3xl">
                AceHack 5.0 — Building Rajasthan&apos;s Hackathon Ecosystem
              </h3>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10">
              <div className="lg:col-span-7 space-y-4 text-[15px] leading-[1.75]" style={{ color: "var(--text-secondary)" }}>
                <p>
                  One of the most significant experiences of my university journey has been
                  contributing to AceHack, a student-driven hackathon initiative at UEM Jaipur.
                </p>
                <p>
                  As part of the organizing leadership, I worked across event planning, team
                  coordination, partnerships, operations and execution.
                </p>
                <p style={{ color: "var(--text)" }}>
                  The fifth edition became Rajasthan&apos;s first MLH-partner hackathon, bringing
                  together developers and innovators from across India and beyond.
                </p>
              </div>
              <div className="lg:col-span-5 flex items-center">
                <p
                  className="pl-5 text-base sm:text-lg font-display font-medium leading-relaxed"
                  style={{ borderLeft: "2px solid var(--accent)", color: "var(--text)" }}
                >
                  &ldquo;It was more than an event. It was an opportunity to build an ecosystem
                  where students could collaborate, experiment and turn ideas into working
                  solutions.&rdquo;
                </p>
              </div>
            </div>

            {/* By the Numbers */}
            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-8"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {ACEHACK_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--accent)" }}>
                    <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] mt-1" style={{ color: "var(--text-muted)" }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Photo Gallery Strip (Interactive Lightbox) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {IMPACT_GALLERY.map((photo, i) => (
            <motion.button
              key={photo.src}
              type="button"
              onClick={() => setLightboxIdx(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden text-left"
              style={{ border: "1px solid var(--border)", backgroundColor: "var(--surface)" }}
            >
              <img
                src={assetPath(photo.src)}
                alt={photo.alt}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(180deg, transparent 42%, rgba(11,13,16,0.88) 100%)",
                }}
              />
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ExpandIcon size={13} />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p className="font-mono-meta text-[9px] uppercase tracking-[0.2em] text-[#A3E635]">
                  {photo.tag}
                </p>
                <p className="font-display text-sm font-semibold mt-0.5">{photo.title}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Other Initiatives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {OTHER_INITIATIVES.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="editorial-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em]" style={{ color: "var(--text-muted)" }}>
                    {item.meta}
                  </span>
                  <span
                    className="font-mono-meta text-[10px] px-2.5 py-0.5 rounded-full font-medium"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent)",
                      border: "1px solid var(--accent-border)",
                    }}
                  >
                    {item.badge}
                  </span>
                </div>
                <h4 className="font-display text-xl font-bold tracking-tight mb-2" style={{ color: "var(--text)" }}>
                  {item.title}
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* LinkedIn Public Reach & Ecosystem Voice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="editorial-surface rounded-2xl p-6 sm:p-8 mb-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
        >
          <div className="max-w-lg">
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] mb-2 inline-flex items-center gap-2" style={{ color: "var(--accent)" }}>
              <LinkedinIcon size={13} />
              <span>LinkedIn Reach &amp; Community Voice</span>
            </p>
            <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
              Sharing builds, hackathons &amp; lessons in public.
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-8 sm:gap-10">
            <div>
              <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--accent)" }}>
                <AnimatedNumber target={SITE.linkedinStats.impressions} />
              </p>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] mt-1" style={{ color: "var(--text-muted)" }}>
                Impressions
              </p>
            </div>

            <div className="pl-8 sm:pl-10" style={{ borderLeft: "1px solid var(--border)" }}>
              <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
                {SITE.linkedinStats.followers}
              </p>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] mt-1" style={{ color: "var(--text-muted)" }}>
                Followers
              </p>
            </div>

            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              <span>Follow</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>

        {/* Partners & Ecosystem Strip (Clearly Distinguished) */}
        <div className="editorial-surface rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] mb-1" style={{ color: "var(--accent)" }}>
              Event Ecosystem Partners
            </p>
            <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
              Organizations from the AceHack &amp; campus hackathon partner ecosystem.
            </p>
            <div className="flex flex-wrap gap-2">
              {ECOSYSTEM.eventPartners.map((name) => (
                <span
                  key={name}
                  className="font-display text-sm font-semibold px-4 py-2 rounded-xl"
                  style={{
                    backgroundColor: "var(--bg)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                  }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--border)] lg:pt-0 lg:border-t-0 lg:pl-8 lg:border-l lg:border-[var(--border)]">
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] mb-1" style={{ color: "var(--text-secondary)" }}>
              Platforms &amp; Technologies Worked With
            </p>
            <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
              Ecosystems used across community programs, learning cohorts, and builds.
            </p>
            <div className="flex flex-wrap gap-2">
              {ECOSYSTEM.platformsWorkedWith.map((name) => (
                <span
                  key={name}
                  className="font-display text-sm font-medium px-4 py-2 rounded-xl"
                  style={{
                    backgroundColor: "var(--bg)",
                    border: "1px solid var(--border)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Lightbox
        photos={IMPACT_GALLERY}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </section>
  );
}
