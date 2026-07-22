"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/design-system";
import type { Edition } from "@/models/Edition";
import type { Phase } from "@/models/Phase";

type SiteHeaderProps = {
  phase: Phase;
  currentYear: number;
  currentCtaHref: string;
  editions: Edition[];
};

export function SiteHeader({
  phase,
  currentYear,
  currentCtaHref,
  editions,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  // Close on Escape and on a click outside either open panel. This is additive
  // to the trigger buttons (click, Enter, Space) and to the desktop dropdown's
  // blur-out. The dropdown opens on click and keyboard only; there is no hover
  // trigger. Escape also returns focus to the trigger that opened the panel, so
  // keyboard focus is never stranded on a removed node.
  useEffect(() => {
    if (!menuOpen && !mobileOpen) return;

    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (menuRef.current && !menuRef.current.contains(target)) {
        setMenuOpen(false);
      }
      if (mobileRef.current && !mobileRef.current.contains(target)) {
        setMobileOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (menuOpen) {
        setMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
      if (mobileOpen) {
        setMobileOpen(false);
        hamburgerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, mobileOpen]);

  const ctaLabel =
    phase === "post" ? `${currentYear} winners` : "Register your team";

  // The edition list is shared by the desktop dropdown and the mobile panel.
  // Each link closes whichever panel it lives in, because the header sits in the
  // layout and survives client navigation: without this, the panel would stay
  // open over the page the link just loaded.
  const editionRows = (onNavigate: () => void) =>
    editions.map((edition) => (
      <li key={edition.year} className="site-menu-row">
        <Link
          href={edition.href}
          className="site-menu-year"
          onClick={onNavigate}
        >
          {edition.label}
          {edition.isCurrent ? (
            <span className="site-menu-current"> Current</span>
          ) : null}
        </Link>
        <span className="site-menu-links">
          <Link
            href={edition.href}
            className="site-menu-teams"
            onClick={onNavigate}
          >
            Teams
          </Link>
          {edition.winnersHref ? (
            <Link
              href={edition.winnersHref}
              className="site-menu-winners"
              onClick={onNavigate}
            >
              Winners
            </Link>
          ) : null}
        </span>
      </li>
    ));

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link
          href="/"
          className="site-logo-link"
          aria-label="Sitecore Hackathon home"
        >
          <Logo src="/brand/logo-wordmark-ownit.png" height={48} />
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <Link href="/" className="site-nav-link">
            Home
          </Link>
          <Link href="/about/" className="site-nav-link">
            About
          </Link>

          <div
            className="site-menu"
            ref={menuRef}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setMenuOpen(false);
              }
            }}
          >
            <button
              type="button"
              className="site-menu-trigger"
              ref={menuTriggerRef}
              aria-expanded={menuOpen}
              aria-controls="hackathons-menu"
              aria-haspopup="true"
              onClick={() => setMenuOpen((open) => !open)}
            >
              Hackathons{" "}
              <span aria-hidden="true" className="site-menu-caret">
                &#9662;
              </span>
            </button>
            {menuOpen ? (
              <div
                id="hackathons-menu"
                className="site-menu-panel"
                aria-label="Browse past editions"
              >
                <p className="site-menu-heading">Browse past editions</p>
                <ul className="site-menu-list">
                  {editionRows(() => setMenuOpen(false))}
                </ul>
              </div>
            ) : null}
          </div>

          <Link href={currentCtaHref} className="site-cta">
            {ctaLabel}
          </Link>
        </nav>

        <div className="site-mobile" ref={mobileRef}>
          <button
            type="button"
            className="site-hamburger"
            ref={hamburgerRef}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label="Menu"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="site-hamburger-bar" aria-hidden="true" />
            <span className="site-hamburger-bar" aria-hidden="true" />
            <span className="site-hamburger-bar" aria-hidden="true" />
          </button>
          {mobileOpen ? (
            <div id="mobile-nav" className="site-mobile-panel">
              <Link
                href="/"
                className="site-mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about/"
                className="site-mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                About
              </Link>
              <Link
                href={currentCtaHref}
                className="site-cta site-mobile-cta"
                onClick={() => setMobileOpen(false)}
              >
                {ctaLabel}
              </Link>
              <p className="site-menu-heading">Browse past editions</p>
              <ul className="site-menu-list">
                {editionRows(() => setMobileOpen(false))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
