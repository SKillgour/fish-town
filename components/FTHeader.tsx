"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

function FishLogo() {
  return (
    <svg
      width="28"
      height="22"
      viewBox="0 0 28 22"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 11C2 11 8 2 16 4C21 5.5 24 9 25 11C24 13 21 16.5 16 18C8 20 2 11 2 11Z"
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="20" cy="9.5" r="1.2" fill="#fff" opacity="0.85" />
      <path
        d="M25 11C26.5 9.5 28 7 28 7C28 7 28 15 28 15C28 15 26.5 12.5 25 11Z"
        fill="currentColor"
        opacity="0.7"
      />
      <path
        d="M2 11C0.5 9 0 7 0 7L3.5 11L0 15C0 15 0.5 13 2 11Z"
        fill="currentColor"
        opacity="0.5"
      />
    </svg>
  );
}

export default function FTHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLight = !scrolled && !mobileOpen;

  return (
    <header
      ref={headerRef}
      className={`ft-header ${scrolled ? "ft-header--scrolled" : "ft-header--top"}`}
    >
      <div className="container">
        <div className="ft-header__inner">
          <Link
            href="/"
            className={`ft-logo ${isLight ? "ft-logo--light" : ""}`}
            aria-label="Fishtown Takeaways home"
          >
            <FishLogo />
            fishtown
          </Link>

          <nav className="ft-nav" aria-label="Main navigation">
            <Link
              href="/menu"
              className={`ft-nav__link ${isLight ? "ft-nav__link--light" : ""}`}
            >
              Menu
            </Link>
            <Link
              href="/contact"
              className={`ft-nav__link ${isLight ? "ft-nav__link--light" : ""}`}
            >
              Contact
            </Link>
            <a
              href="https://fishtowntakeaways.booknorder.co.nz"
              target="_blank"
              rel="noopener noreferrer"
              className="ft-nav__cta"
            >
              Order Online
            </a>
          </nav>

          <button
            className={`ft-mobile-toggle ${isLight ? "ft-mobile-toggle--light" : ""}`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="ft-mobile-menu ft-mobile-menu--open" aria-label="Mobile navigation">
          <Link
            href="/menu"
            className="ft-mobile-menu__link"
            onClick={() => setMobileOpen(false)}
          >
            Menu
          </Link>
          <Link
            href="/contact"
            className="ft-mobile-menu__link"
            onClick={() => setMobileOpen(false)}
          >
            Contact
          </Link>
          <a
            href="https://fishtowntakeaways.booknorder.co.nz"
            target="_blank"
            rel="noopener noreferrer"
            className="ft-nav__cta"
            onClick={() => setMobileOpen(false)}
          >
            Order Online
          </a>
        </nav>
      )}
    </header>
  );
}
