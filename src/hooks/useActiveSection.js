import { useEffect, useState } from "react";

// Tracks which section id is currently most in view, using
// IntersectionObserver rather than scroll-position math — robust to
// sections of very different heights (a short hero vs. a long projects
// list) and cheap since it doesn't run on every scroll event.
export default function useActiveSection(ids, { rootMargin = "-45% 0px -50% 0px" } = {}) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return undefined;

    const lastId = ids[ids.length - 1];
    const visible = new Map();

    // A single decision function used by both the intersection observer and
    // the scroll fallback below, so there's one source of truth instead of
    // two listeners racing to set state.
    const recompute = () => {
      // The observer's center-band margin can leave a short final section
      // unable to ever "win" if the page has no more room to scroll it
      // into that band — once scrolled to (or very near) the bottom, just
      // pin the last section active.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(lastId);
        return;
      }
      let best = null;
      let bestRatio = 0;
      visible.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          best = id;
        }
      });
      if (best) setActive(best);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        recompute();
      },
      { rootMargin, threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );
    elements.forEach((el) => observer.observe(el));

    window.addEventListener("scroll", recompute, { passive: true });
    recompute();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", recompute);
    };
  }, [ids, rootMargin]);

  return active;
}
