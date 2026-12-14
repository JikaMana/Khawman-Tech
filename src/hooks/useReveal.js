import { useEffect } from "react";

/**
 * Reveals elements with the `.reveal` class as they scroll into view.
 * Content stays fully visible if JavaScript or IntersectionObserver is
 * unavailable, because hiding only starts once `reveal-ready` is set.
 */
export function useReveal(routeKey) {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    root.classList.add("reveal-ready");
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, [routeKey]);
}
