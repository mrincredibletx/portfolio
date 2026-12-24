"use client";

import { useRef, MouseEvent } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PROJECTS, ProjectCaseStudy } from "@/data/portfolio";
import ProjectVisual from "@/components/ProjectVisual";
import { ArrowUpRight } from "@/components/Icons";

function TiltCard({
  children,
  className = "",
  maxTilt = 3.5,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SecondaryCard({ project, idx }: { project: ProjectCaseStudy; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      className="h-full"
    >
      <TiltCard className="h-full" maxTilt={3}>
        <Link
          href={`/projects/${project.slug}`}
          className="group h-full editorial-card rounded-2xl overflow-hidden flex flex-col"
        >
          <div className="h-[220px] overflow-hidden" style={{ borderBottom: "1px solid var(--border)" }}>
            <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
              <ProjectVisual theme={project.visualTheme} compact />
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em]" style={{ color: "var(--text-muted)" }}>
                  {project.category}
                </span>
                <span
                  className="font-mono-meta text-[10px] px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: project.status === "Live" ? "var(--accent-soft)" : "var(--bg)",
                    color: project.status === "Live" ? "var(--accent)" : "var(--text-muted)",
                    border: `1px solid ${project.status === "Live" ? "var(--accent-border)" : "var(--border)"}`,
                  }}
                >
                  {project.status}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold tracking-tight mb-2" style={{ color: "var(--text)" }}>
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                {project.tagline}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono-meta text-[10px] px-2 py-0.5 rounded-md"
                    style={{
                      backgroundColor: "var(--bg)",
                      color: "var(--text-muted)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid var(--border)" }}>
              <span className="text-xs font-medium" style={{ color: "var(--text)" }}>
                Open Case Study
              </span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
          </div>
        </Link>
      </TiltCard>
    </motion.div>
  );
}

export default function Projects() {
  const flagship = PROJECTS.find((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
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
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] mb-4" style={{ color: "var(--accent)" }}>
              04 / Projects &amp; Technical Work
            </p>
            <h2
              className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-[clamp(2.25rem,5vw,4rem)]"
              style={{ color: "var(--text)" }}
            >
              Ideas become products when you build them.
            </h2>
          </div>
          <p className="text-sm max-w-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Open any project for the full 7-part case study — overview, problem, solution, architecture, contribution, screens, and links.
          </p>
        </motion.div>

        {/* Flagship Hero Showcase: FarmFlow */}
        {flagship && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <TiltCard maxTilt={2}>
              <Link
                href={`/projects/${flagship.slug}`}
                className="group block editorial-card rounded-3xl overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-7 overflow-hidden">
                    <div className="h-full transition-transform duration-700 group-hover:scale-[1.03]">
                      <ProjectVisual theme={flagship.visualTheme} />
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span
                          className="font-mono-meta text-[11px] uppercase tracking-[0.18em] px-3 py-1 rounded-full font-semibold"
                          style={{
                            backgroundColor: "var(--accent)",
                            color: "var(--accent-ink)",
                          }}
                        >
                          Flagship · {flagship.year}
                        </span>
                        <span className="font-mono-meta text-[11px]" style={{ color: "var(--text-muted)" }}>
                          CASE {flagship.index}
                        </span>
                      </div>

                      <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3" style={{ color: "var(--text)" }}>
                        {flagship.title}
                      </h3>
                      <p className="text-[15px] leading-[1.7] mb-6" style={{ color: "var(--text-secondary)" }}>
                        {flagship.tagline}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {flagship.tech.map((t) => (
                          <span
                            key={t}
                            className="font-mono-meta text-[11px] px-2.5 py-1 rounded-lg"
                            style={{
                              backgroundColor: "var(--bg)",
                              color: "var(--text-secondary)",
                              border: "1px solid var(--border)",
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-5" style={{ borderTop: "1px solid var(--border)" }}>
                      <span className="font-display text-sm font-semibold" style={{ color: "var(--text)" }}>
                        Read Full Case Study
                      </span>
                      <span
                        className="w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent)",
                          border: "1px solid var(--accent-border)",
                        }}
                      >
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </TiltCard>
          </motion.div>
        )}

        {/* Secondary Project Grid (balanced 2×2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {rest.map((project, idx) => (
            <SecondaryCard key={project.slug} project={project} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
