"use client";

import { useEffect } from "react";

/**
 * Plays the entrance animation of every `[data-reveal]` element as it scrolls into view.
 *
 * It runs in an effect, so the attributes it sets land after hydration and never make the
 * server HTML disagree with the client. The hidden starting state lives behind the
 * `reveal-ready` class this adds to <html>: without JavaScript nothing is ever hidden.
 * Elements already on screen are marked before that class goes on, so the first paint of
 * the page is never followed by content blinking out and back in.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    // Anything already in view is shown immediately, before the hidden state applies.
    const pending: HTMLElement[] = [];
    for (const node of nodes) {
      const box = node.getBoundingClientRect();
      if (box.top < window.innerHeight * 0.92) node.setAttribute("data-shown", "");
      else pending.push(node);
    }

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    for (const node of pending) observer.observe(node);

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
