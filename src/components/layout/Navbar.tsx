"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { buttonClasses } from "@/lib/buttonStyles";
import { cn } from "@/lib/cn";
import { navItems } from "@/lib/site";

/**
 * Sticky header with an active-section indicator.
 *
 * The active item is the last section whose top has passed the header, which keeps the
 * indicator honest when a short section follows a long one. Smooth scrolling is CSS
 * (`scroll-behavior`), so the links still work before this component hydrates.
 */
export function Navbar() {
  const [active, setActive] = useState<string>(navItems[0].href.slice(1));

  useEffect(() => {
    const ids = navItems.flatMap((item) => item.sections);

    const update = () => {
      let current = ids[0];
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= 96) current = id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-5xl items-center justify-between gap-6 px-5 py-3 sm:px-8"
      >
        <a href="#top" className="text-[15px] font-medium text-ink transition-colors hover:text-accent">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => {
            const isActive = item.sections.includes(active);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative py-1 text-sm transition-colors hover:text-accent",
                    isActive ? "text-accent" : "text-muted",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-300 ease-[var(--ease-spring)]",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <a href={profile.cvPath} download className={buttonClasses("secondary", "min-h-10 px-4 py-2")}>
          CV
        </a>
      </nav>

      {/* Small screens: the same sections, as one scrollable row. */}
      <nav
        aria-label="Sections"
        className="scrollbar-none overflow-x-auto border-t border-line/70 lg:hidden"
      >
        <ul className="flex w-max items-center gap-4 px-5 py-2">
          {navItems.map((item) => {
            const isActive = item.sections.includes(active);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "block py-1 text-[13px] whitespace-nowrap transition-colors",
                    isActive ? "text-accent" : "text-muted",
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
