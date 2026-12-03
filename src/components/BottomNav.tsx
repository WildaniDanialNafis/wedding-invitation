"use client";

import { useEffect, useState, type ReactNode } from "react";
import { wedding } from "@/data/wedding";

type NavigationItem = {
  id: string;
  label: string;
  icon: "home" | "people" | "calendar" | "gallery" | "message" | "gift" | "check";
};

const navigationItems: NavigationItem[] = [
  { id: "beranda", label: "Beranda", icon: "home" },
  { id: "mempelai", label: "Mempelai", icon: "people" },
  ...(wedding.acara.length > 0
    ? [{ id: "acara", label: "Acara", icon: "calendar" as const }]
    : []),
  ...(wedding.galeri.length > 0
    ? [{ id: "galeri", label: "Galeri", icon: "gallery" as const }]
    : []),
  { id: "ucapan", label: "Ucapan", icon: "message" },
  ...(wedding.rekening.length > 0 || Boolean(wedding.alamatKado?.alamat.trim())
    ? [{ id: "hadiah", label: "Hadiah", icon: "gift" as const }]
    : []),
];

function NavigationIcon({ name }: { name: NavigationItem["icon"] }) {
  const paths: Record<NavigationItem["icon"], ReactNode> = {
    home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />,
    people: <><circle cx="9" cy="8" r="3" /><path d="M3.5 20v-1.5A5.5 5.5 0 0 1 9 13h.5m3.5 7v-1.2a4.8 4.8 0 0 1 4.8-4.8h.4a4.8 4.8 0 0 1 4.8 4.8V20z" /><circle cx="17.5" cy="8.5" r="2.5" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="1" /><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2" /></>,
    gallery: <><rect x="3" y="4" width="18" height="16" rx="1" /><circle cx="8.5" cy="9" r="1.5" /><path d="m4 18 5-5 3 3 3-4 5 6" /></>,
    message: <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-4 2v-6.5A7.5 7.5 0 1 1 20 11.5Z" /><path d="M8 11h.01M12 11h.01M16 11h.01" /></>,
    gift: <path d="M3 10h18v11H3zM2 7h20v3H2zM12 7v14M12 7H8.5a2.5 2.5 0 1 1 2.5-2.5V7Zm0 0h3.5a2.5 2.5 0 1 0-2.5-2.5V7Z" />,
    check: <><path d="M12 3 19 6v5c0 4.5-2.8 8-7 10-4.2-2-7-5.5-7-10V6z" /><path d="m8.5 12 2.3 2.3 4.8-5" /></>,
  };

  return (
    <svg className="bottom-nav__icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default function BottomNav() {
  const [activeId, setActiveId] = useState<string>("beranda");

  useEffect(() => {
    let frameId = 0;
    let isTracking = false;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".invitation-content__main > section, .invitation-content > footer",
      ),
    );
    const navigableIds = new Set(navigationItems.map((item) => item.id));

    function updateActiveSection() {
      frameId = 0;
      const readingLine = window.innerHeight * 0.42;
      const passedSections = sections.filter(
        (section) => section.getBoundingClientRect().top <= readingLine,
      );
      const currentNavSection = passedSections
        .filter((section) => navigableIds.has(section.id))
        .at(-1);

      setActiveId(currentNavSection?.id ?? "beranda");
    }

    function scheduleUpdate() {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateActiveSection);
    }

    function startTracking() {
      if (isTracking) return;
      isTracking = true;
      updateActiveSection();
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate);
    }

    window.addEventListener("wedding:open", startTracking, { once: true });
    return () => {
      window.removeEventListener("wedding:open", startTracking);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <nav className="bottom-nav" aria-label="Navigasi undangan">
      <ul className="bottom-nav__list">
        {navigationItems.map((item) => (
          <li className="bottom-nav__item" key={item.id}>
            <a
              className="bottom-nav__link"
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "location" : undefined}
            >
              <NavigationIcon name={item.icon} />
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
