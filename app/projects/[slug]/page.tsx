import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, SITE } from "@/data/portfolio";
import Navbar from "@/components/Navbar";
import ProjectVisual from "@/components/ProjectVisual";
import { ArrowLeft, ArrowUpRight, GithubIcon } from "@/components/Icons";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) return { title: SITE.title };
  return {
    title: `${project.title} — Case Study | ${SITE.name}`,
    description: project.tagline,
  };
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const currentIdx = PROJECTS.findIndex((p) => p.slug === params.slug);
  if (currentIdx === -1) notFound();

  const project = PROJECTS[currentIdx];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <main className="min-h-screen">
      <Navbar isSubpage />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 md:pt-32 pb-20">
        {/* Breadcrumb */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.18em] mb-10 transition-colors hover:underline underline-offset-4"
          style={{ color: "var(--text-secondary)" }}
        >
          <ArrowLeft size={14} />
          <span>Back to Projects</span>
        </Link>

        {/* Case Study Header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-5 font-mono-meta text-[11px] uppercase tracking-[0.18em]">
            <span
              className="px-3 py-1 rounded-full font-semibold"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
            >
              {project.status}
            </span>
            <span style={{ color: "var(--text-muted)" }}>{project.category}</span>
            <span style={{ color: "var(--border-strong)" }}>/</span>
            <span style={{ color: "var(--text-muted)" }}>{project.year}</span>
          </div>

          <h1
            className="font-display font-bold tracking-[-0.04em] leading-[1] text-[clamp(2.4rem,6vw,4.6rem)] mb-5"
            style={{ color: "var(--text)" }}
          >
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl leading-relaxed max-w-2xl mb-8" style={{ color: "var(--text-secondary)" }}>
            {project.tagline}
          </p>

          {/* Metrics Strip */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6"
            style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
          >
            {project.metrics.map((m) => (
              <div key={m.label}>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
                  {m.label}
                </p>
                <p className="font-display text-lg font-semibold mt-1" style={{ color: "var(--text)" }}>
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        </header>

        {/* Visual Hero */}
        <div
          className="rounded-3xl overflow-hidden mb-14"
          style={{ border: "1px solid var(--border)" }}
        >
          <ProjectVisual theme={project.visualTheme} />
        </div>

        {/* 7-Part Structured Case Study */}
        <div className="space-y-14">
          {/* 01 Overview */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                01 / Overview
              </p>
              <h2 className="font-display text-2xl font-bold mt-2" style={{ color: "var(--text)" }}>
                What I built
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base leading-[1.8]" style={{ color: "var(--text-secondary)" }}>
                {project.overview}
              </p>
            </div>
          </section>

          {/* 02 Problem */}
          <section
            className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-12"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <div className="md:col-span-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                02 / Problem
              </p>
              <h2 className="font-display text-2xl font-bold mt-2" style={{ color: "var(--text)" }}>
                Why it was needed
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base leading-[1.8]" style={{ color: "var(--text-secondary)" }}>
                {project.problem}
              </p>
            </div>
          </section>

          {/* 03 Solution */}
          <section
            className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-12"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <div className="md:col-span-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                03 / Solution
              </p>
              <h2 className="font-display text-2xl font-bold mt-2" style={{ color: "var(--text)" }}>
                How it works
              </h2>
            </div>
            <div className="md:col-span-8 space-y-5">
              <p className="text-base leading-[1.8]" style={{ color: "var(--text-secondary)" }}>
                {project.solution}
              </p>
              <div
                className="rounded-2xl p-5"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  border: "1px solid var(--accent-border)",
                }}
              >
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] mb-1.5" style={{ color: "var(--accent)" }}>
                  Key Engineering Takeaway
                </p>
                <p className="text-sm leading-relaxed font-medium" style={{ color: "var(--text)" }}>
                  {project.keyTakeaway}
                </p>
              </div>
            </div>
          </section>

          {/* 04 Architecture */}
          <section
            className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-12"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <div className="md:col-span-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                04 / Architecture
              </p>
              <h2 className="font-display text-2xl font-bold mt-2" style={{ color: "var(--text)" }}>
                Technology &amp; design
              </h2>
            </div>
            <div className="md:col-span-8 space-y-5">
              <p className="text-base leading-[1.8]" style={{ color: "var(--text-secondary)" }}>
                {project.architecture.summary}
              </p>
              <div className="space-y-3">
                {project.architecture.layers.map((layer, idx) => (
                  <div key={layer.label} className="editorial-surface rounded-2xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="font-display text-base font-semibold" style={{ color: "var(--text)" }}>
                        <span className="font-mono-meta text-xs mr-2" style={{ color: "var(--accent)" }}>
                          0{idx + 1}
                        </span>
                        {layer.label}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {layer.tech.map((t) => (
                          <span
                            key={t}
                            className="font-mono-meta text-[10px] px-2 py-0.5 rounded-md"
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
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {layer.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 05 My Contribution */}
          <section
            className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-12"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <div className="md:col-span-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                05 / My Contribution
              </p>
              <h2 className="font-display text-2xl font-bold mt-2" style={{ color: "var(--text)" }}>
                What I implemented
              </h2>
            </div>
            <div className="md:col-span-8">
              <ul className="space-y-3">
                {project.contribution.map((item, i) => (
                  <li
                    key={i}
                    className="editorial-surface rounded-xl px-5 py-4 flex items-start gap-3 text-[15px] leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <span className="font-mono-meta text-xs mt-0.5" style={{ color: "var(--accent)" }}>
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 06 Screenshots */}
          <section
            className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-12"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <div className="md:col-span-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                06 / Screenshots
              </p>
              <h2 className="font-display text-2xl font-bold mt-2" style={{ color: "var(--text)" }}>
                Application screens
              </h2>
            </div>
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.screenshots.map((shot) => (
                <div
                  key={shot.title}
                  className={`editorial-surface rounded-2xl p-6 flex flex-col justify-between min-h-[190px] ${
                    shot.aspect === "wide" ? "sm:col-span-2" : ""
                  }`}
                  style={{ borderStyle: "dashed" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em]" style={{ color: "var(--accent)" }}>
                      Screen Slot
                    </span>
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--border-strong)" }} />
                  </div>
                  <div className="mt-8">
                    <p className="font-display text-base font-semibold" style={{ color: "var(--text)" }}>
                      {shot.title}
                    </p>
                    <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                      {shot.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 07 Links */}
          <section
            className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-12"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <div className="md:col-span-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                07 / Links
              </p>
              <h2 className="font-display text-2xl font-bold mt-2" style={{ color: "var(--text)" }}>
                Code &amp; demo
              </h2>
            </div>
            <div className="md:col-span-8 flex flex-wrap gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
              >
                <GithubIcon size={16} />
                <span>View on GitHub</span>
                <ArrowUpRight size={15} />
              </a>

              {project.liveUrl ? (
                <Link
                  href={project.liveUrl}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium editorial-card"
                  style={{ color: "var(--text)" }}
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={15} />
                </Link>
              ) : (
                <span
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-mono-meta"
                  style={{
                    backgroundColor: "var(--surface)",
                    color: "var(--text-muted)",
                    border: "1px solid var(--border)",
                  }}
                >
                  Live demo URL pending
                </span>
              )}
            </div>
          </section>
        </div>

        {/* Next Project Navigation */}
        <div className="mt-20 pt-10" style={{ borderTop: "1px solid var(--border)" }}>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group editorial-card rounded-2xl p-6 sm:p-8 flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
                Next Case Study
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold mt-1" style={{ color: "var(--text)" }}>
                {nextProject.title}
              </p>
            </div>
            <span
              className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              <ArrowUpRight size={20} />
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}
