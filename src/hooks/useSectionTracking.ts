"use client";

import { useEffect } from "react";
import { logAnalyticsEvent } from "@/lib/analytics";

export function useSectionTracking(): void {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      console.warn(
        "[analytics] IntersectionObserver unavailable; section_view tracking disabled",
      );
      return;
    }

    const seenSections = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const section = (entry.target as HTMLElement).dataset.sectionName;
          if (!section) {
            console.warn(
              "[analytics] Section element is missing data-section-name",
              entry.target,
            );
            return;
          }
          if (seenSections.has(section)) return;
          seenSections.add(section);
          logAnalyticsEvent("section_view", { section });
        });
      },
      { threshold: 0.35 },
    );

    const elements = document.querySelectorAll<HTMLElement>(
      "[data-section-name]",
    );
    if (elements.length === 0) {
      console.warn(
        "[analytics] No [data-section-name] elements found; section_view tracking disabled",
      );
      return;
    }

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}
