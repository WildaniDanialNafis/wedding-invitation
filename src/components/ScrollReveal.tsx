"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      ".invitation-content__main > section, .invitation-content > footer",
    );
    let observer: IntersectionObserver | null = null;

    function revealWithoutMotion() {
      targets.forEach((target) => target.classList.add("is-visible"));
    }

    function startReveal() {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

      if (reduceMotion.matches || !("IntersectionObserver" in window)) {
        revealWithoutMotion();
        return;
      }

      document.documentElement.classList.add("reveal-ready");
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
      );

      targets.forEach((target) => observer?.observe(target));
    }

    window.addEventListener("wedding:open", startReveal, { once: true });

    return () => {
      window.removeEventListener("wedding:open", startReveal);
      observer?.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
