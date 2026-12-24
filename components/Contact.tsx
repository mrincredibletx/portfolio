"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SITE } from "@/data/portfolio";
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/Icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: no-op
    }
  };

  return (
    <section id="contact" className="pt-24 md:pt-32 pb-12 relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="editorial-surface rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden"
        >
          {/* Soft editorial accent wash */}
          <div
            className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[120px] pointer-events-none"
            style={{ backgroundColor: "var(--accent)", opacity: 0.12 }}
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] mb-4" style={{ color: "var(--accent)" }}>
                09 / Have Something in Mind?
              </p>
              <h2
                className="font-display font-bold tracking-[-0.04em] leading-[0.98] text-[clamp(2.4rem,5.5vw,4.7rem)] mb-6"
                style={{ color: "var(--text)" }}
              >
                Let&apos;s build something meaningful{" "}
                <span style={{ color: "var(--accent)" }}>together</span>
                <span style={{ color: "var(--text-muted)" }}>.</span>
              </h2>
              <p className="text-base sm:text-lg leading-relaxed max-w-2xl" style={{ color: "var(--text-secondary)" }}>
                Whether it&apos;s an opportunity, collaboration, technical initiative or an
                interesting conversation around AI, software, and developer communities — I&apos;d
                love to connect.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              {/* Email display + copy */}
              <div
                className="rounded-2xl p-4 flex items-center justify-between gap-3"
                style={{
                  backgroundColor: "var(--bg)",
                  border: "1px solid var(--border-strong)",
                }}
              >
                <div className="min-w-0">
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-mono-meta text-xs sm:text-[13px] font-medium truncate block mt-0.5 hover:underline"
                    style={{ color: "var(--text)" }}
                  >
                    {SITE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="shrink-0 px-3 py-2 rounded-xl text-[11px] font-mono-meta inline-flex items-center gap-1.5 transition-colors"
                  style={{
                    backgroundColor: copied ? "var(--accent)" : "var(--surface)",
                    color: copied ? "var(--accent-ink)" : "var(--text-secondary)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Phone quick link */}
              <a
                href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                className="editorial-card rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3"
                style={{ color: "var(--text)" }}
              >
                <div>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
                    Phone
                  </p>
                  <p className="font-mono-meta text-xs sm:text-[13px] font-medium mt-0.5">
                    {SITE.phone}
                  </p>
                </div>
                <PhoneIcon size={15} className="shrink-0 opacity-70" />
              </a>

              {/* Social Links */}
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-card rounded-xl px-4 py-3.5 flex items-center justify-between text-sm font-medium"
                  style={{ color: "var(--text)" }}
                >
                  <span className="inline-flex items-center gap-2">
                    <LinkedinIcon size={15} /> LinkedIn
                    <span className="font-mono-meta text-[10px]" style={{ color: "var(--accent)" }}>
                      {SITE.linkedinStats.followers}
                    </span>
                  </span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-card rounded-xl px-4 py-3.5 flex items-center justify-between text-sm font-medium"
                  style={{ color: "var(--text)" }}
                >
                  <span className="inline-flex items-center gap-2">
                    <GithubIcon size={15} /> GitHub
                  </span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <a
                href={`mailto:${SITE.email}`}
                className="w-full py-3.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
              >
                <MailIcon size={15} />
                <span>Start a Conversation</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Minimal Editorial Footer */}
        <footer
          className="mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono-meta text-[11px] uppercase tracking-[0.16em]"
          style={{ borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}
        >
          <p>{SITE.location} · © 2026 {SITE.name}</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            {["Home", "About", "Experience", "Projects", "Impact", "Travel"].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="transition-colors hover:underline underline-offset-4"
                style={{ color: "var(--text-secondary)" }}
              >
                {label}
              </a>
            ))}
          </div>
          <p>{SITE.positioning}</p>
        </footer>
      </div>
    </section>
  );
}
