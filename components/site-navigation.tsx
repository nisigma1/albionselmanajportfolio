"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { portfolio } from "@/data/portfolio";
import { Close, Menu, Moon, Sun } from "./icons";
import { LineSidebar } from "./line-sidebar";

export function SiteNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");
  const isDark = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("albion-theme-change", onStoreChange);
      return () => window.removeEventListener("albion-theme-change", onStoreChange);
    },
    () => document.documentElement.dataset.theme === "dark",
    () => false,
  );
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("albion-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextTheme = savedTheme === "dark" || (!savedTheme && prefersDark) ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.dispatchEvent(new Event("albion-theme-change"));
  }, []);

  const toggleTheme = () => {
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("albion-theme", nextTheme);
    window.dispatchEvent(new Event("albion-theme-change"));
  };

  useEffect(() => {
    const sections = portfolio.navigation
      .map((item) => document.getElementById(item.sectionId))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.15, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a
          className="brand"
          href="#top"
          aria-label={`${portfolio.person.name}, back to top`}
          onClick={closeMenu}
        >
          <span className="brand-name">{portfolio.person.name}</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {portfolio.navigation.slice(0, 5).map((item) => (
            <a
              key={item.sectionId}
              href={item.href}
              aria-current={
                activeSection === item.sectionId ? "location" : undefined
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-contact" href="#contact">
            Get in touch
          </a>
          <button
            className="theme-toggle"
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={toggleTheme}
          >
            <span className="theme-toggle-track" aria-hidden="true">
              <span className="theme-toggle-thumb">{isDark ? <Moon /> : <Sun />}</span>
            </span>
            <span className="theme-toggle-label">{isDark ? "Night" : "Light"}</span>
          </button>

          <button
            ref={toggleRef}
            className="menu-toggle"
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div className="desktop-section-rail">
        <LineSidebar activeSection={activeSection} items={portfolio.navigation} />
      </div>

      <div
        className={`mobile-menu${isOpen ? " is-open" : ""}`}
        id="mobile-navigation"
        ref={menuRef}
        aria-hidden={!isOpen}
      >
        <nav aria-label="Mobile navigation">
          {portfolio.navigation.map((item, index) => (
            <a
              key={item.sectionId}
              href={item.href}
              tabIndex={isOpen ? 0 : -1}
              aria-current={
                activeSection === item.sectionId ? "location" : undefined
              }
              onClick={closeMenu}
            >
              <span aria-hidden="true">0{index + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-contact">
          <button
            className="mobile-theme-toggle"
            type="button"
            role="switch"
            aria-checked={isDark}
            tabIndex={isOpen ? 0 : -1}
            onClick={toggleTheme}
          >
            {isDark ? <Moon /> : <Sun />}
            <span>{isDark ? "Night theme" : "Light theme"}</span>
          </button>
          <a href={portfolio.person.emailHref} target="_blank" rel="noreferrer" tabIndex={isOpen ? 0 : -1}>
            {portfolio.person.email}
          </a>
          <span>{portfolio.person.location}</span>
        </div>
      </div>
    </header>
  );
}
