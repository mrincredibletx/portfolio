"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SITE } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { ArrowUpRight, MoonIcon, SunIcon } from "@/components/Icons";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ isSubpage = false }: { isSubpage?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
      if (isSubpage) return;
      let current = "home";
      for (const link of navLinks) {
        const el = document.getElementById(link.href.slice(1));
        if (el && el.getBoundingClientRect().top <= 180) {
          current = link.href.slice(1);
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isSubpage]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const resolveHref = (href: string) => (isSubpage ? `/${href}` : href);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "var(--nav-bg)" : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(18px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        }}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href={isSubpage ? "/" : "#home"}
            className="font-display text-lg font-bold tracking-[-0.03em] flex items-center gap-1"
            style={{ color: "var(--text)" }}
          >
            <span>RAKESH</span>
            <span style={{ color: "var(--accent)" }}>.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1 px-1.5 py-1 rounded-full"
            style={{
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          >
            {navLinks.map((link) => {
              const isActive = !isSubpage && active === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={resolveHref(link.href)}
                  className="relative px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200"
                  style={{ color: isActive ? "var(--accent-ink)" : "var(--text-secondary)" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: "var(--accent)" }}
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200"
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              {theme === "dark" ? <SunIcon size={15} /> : <MoonIcon size={15} />}
            </button>

            <a
              href={SITE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              <span>Resume</span>
              <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden w-9 h-9 rounded-full flex flex-col items-center justify-center gap-1.5"
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                className="w-4 h-[1.5px] rounded-full block"
                style={{ backgroundColor: "var(--text)" }}
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                className="w-4 h-[1.5px] rounded-full block"
                style={{ backgroundColor: "var(--text)" }}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col justify-between px-6 pt-28 pb-10"
            style={{ backgroundColor: "var(--bg)" }}
          >
            <nav className="flex flex-col divide-y" style={{ borderColor: "var(--border)" }}>
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={resolveHref(link.href)}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="py-4 flex items-center justify-between font-display text-3xl font-semibold tracking-tight"
                  style={{ color: "var(--text)", borderColor: "var(--border)" }}
                >
                  <span>{link.label}</span>
                  <span className="font-mono-meta text-xs" style={{ color: "var(--text-muted)" }}>
                    0{i + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href={SITE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-semibold"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
              >
                Download Resume <ArrowUpRight size={15} />
              </a>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-center" style={{ color: "var(--text-muted)" }}>
                {SITE.shortLocation} · {SITE.status}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
