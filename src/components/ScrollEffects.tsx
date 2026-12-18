"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const FLIP_SELECTOR = ".card, .therapy, .partner, .product";
const VIEWPORT_TRIGGER_BUFFER = 180;

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const timeouts = new Set<number>();
    const rafIds = new Set<number>();
    let throttleRaf: number | null = null;
    let disposed = false;

    const isInOrAboveViewport = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      return rect.top <= window.innerHeight + VIEWPORT_TRIGGER_BUFFER;
    };

    const scheduleTimeout = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timeouts.delete(id);
        if (!disposed) fn();
      }, ms);
      timeouts.add(id);
      return id;
    };

    const finishFlip = (el: HTMLElement) => {
      if (el.classList.contains("in")) return;
      el.classList.add("in");
      const delay = parseInt(el.style.getPropertyValue("--d"), 10) || 0;
      scheduleTimeout(() => {
        el.classList.add("flip-done");
      }, 500 + delay);
    };

    const runCounter = (el: HTMLElement) => {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      const end = Number(el.dataset.count ?? 0);
      if (prefersReducedMotion || Number.isNaN(end)) {
        el.textContent = String(end);
        return;
      }
      const duration = 1100;
      const t0 = performance.now();
      const tick = (now: number) => {
        if (disposed) return;
        const progress = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(end * eased));
        if (progress < 1) {
          const id = requestAnimationFrame(tick);
          rafIds.add(id);
        }
      };
      const id = requestAnimationFrame(tick);
      rafIds.add(id);
    };

    const prepareFlipElements = (
      candidates: HTMLElement[],
      observer: IntersectionObserver | null
    ) => {
      const fresh = candidates.filter(
        (el) => !el.classList.contains("flip") && !el.closest("[data-no-root-flip]")
      );
      fresh.forEach((el) => {
        const siblings = el.parentElement
          ? Array.from(el.parentElement.children)
          : [el];
        const idx = Math.max(0, siblings.indexOf(el));
        el.classList.remove("reveal", "reveal-d1", "reveal-d2", "reveal-d3");
        el.classList.add("flip");
        if (!el.style.getPropertyValue("--d")) {
          el.style.setProperty("--d", `${(idx % 4) * 60}ms`);
        }

        if (prefersReducedMotion || !observer) {
          el.classList.add("in", "flip-done");
        } else if (isInOrAboveViewport(el)) {
          finishFlip(el);
        } else {
          observer.observe(el);
        }
      });
    };

    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal:not(.in)")
    );
    const counterEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-count]")
    );

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in"));
      prepareFlipElements(
        Array.from(document.querySelectorAll<HTMLElement>(FLIP_SELECTOR)),
        null
      );
      counterEls.forEach((el) => {
        el.dataset.counted = "1";
        el.textContent = el.dataset.count ?? "0";
      });
      return () => {
        timeouts.forEach((id) => clearTimeout(id));
        rafIds.forEach((id) => cancelAnimationFrame(id));
      };
    }

    const observerOptions: IntersectionObserverInit = {
      threshold: 0.01,
      rootMargin: "160px 0px 160px 0px",
    };

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const flipObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          finishFlip(entry.target as HTMLElement);
          flipObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target as HTMLElement);
          counterObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: "80px 0px 80px 0px" }
    );

    const revealVisibleNow = () => {
      document
        .querySelectorAll<HTMLElement>(".reveal:not(.in)")
        .forEach((el) => {
          if (isInOrAboveViewport(el)) {
            el.classList.add("in");
            revealObserver.unobserve(el);
          }
        });

      document
        .querySelectorAll<HTMLElement>(".flip:not(.in)")
        .forEach((el) => {
          if (isInOrAboveViewport(el)) {
            finishFlip(el);
            flipObserver.unobserve(el);
          }
        });

      document
        .querySelectorAll<HTMLElement>("[data-count]")
        .forEach((el) => {
          if (el.dataset.counted !== "1" && isInOrAboveViewport(el)) {
            runCounter(el);
            counterObserver.unobserve(el);
          }
        });
    };

    const scheduleSafetyFallback = () => {
      scheduleTimeout(() => {
        document
          .querySelectorAll<HTMLElement>(".reveal:not(.in)")
          .forEach((el) => {
            if (isInOrAboveViewport(el)) {
              el.classList.add("in");
              revealObserver.unobserve(el);
            }
          });

        document
          .querySelectorAll<HTMLElement>(".flip:not(.in), .flip.in:not(.flip-done)")
          .forEach((el) => {
            if (isInOrAboveViewport(el)) {
              el.classList.add("in", "flip-done");
              flipObserver.unobserve(el);
            }
          });
      }, 900);
    };

    revealEls.forEach((el) => revealObserver.observe(el));
    prepareFlipElements(
      Array.from(document.querySelectorAll<HTMLElement>(FLIP_SELECTOR)),
      flipObserver
    );
    counterEls.forEach((el) => counterObserver.observe(el));

    // Immediate pass on mount / pathname change + safety fallback
    revealVisibleNow();
    scheduleSafetyFallback();

    const onViewportChange = () => {
      if (throttleRaf !== null) return;
      throttleRaf = requestAnimationFrame(() => {
        throttleRaf = null;
        revealVisibleNow();
      });
    };

    window.addEventListener("scroll", onViewportChange, { passive: true });
    window.addEventListener("resize", onViewportChange, { passive: true });

    // Watch for dynamically rendered cards (e.g., filtered product grid)
    const mutationObserver = new MutationObserver((mutations) => {
      const addedFlip: HTMLElement[] = [];
      const addedReveal: HTMLElement[] = [];
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches(FLIP_SELECTOR)) addedFlip.push(node);
          node
            .querySelectorAll<HTMLElement>(FLIP_SELECTOR)
            .forEach((child) => addedFlip.push(child));
          if (node.matches(".reveal:not(.in)")) addedReveal.push(node);
          node
            .querySelectorAll<HTMLElement>(".reveal:not(.in)")
            .forEach((child) => addedReveal.push(child));
        });
      }
      if (addedReveal.length > 0) {
        addedReveal.forEach((el) => revealObserver.observe(el));
      }
      if (addedFlip.length > 0) {
        prepareFlipElements(addedFlip, flipObserver);
      }
      if (addedFlip.length > 0 || addedReveal.length > 0) {
        const id = requestAnimationFrame(() => {
          rafIds.delete(id);
          revealVisibleNow();
        });
        rafIds.add(id);
        scheduleSafetyFallback();
      }
    });

    const mainEl = document.getElementById("main") ?? document.body;
    mutationObserver.observe(mainEl, { childList: true, subtree: true });

    return () => {
      disposed = true;
      window.removeEventListener("scroll", onViewportChange);
      window.removeEventListener("resize", onViewportChange);
      if (throttleRaf !== null) cancelAnimationFrame(throttleRaf);
      revealObserver.disconnect();
      flipObserver.disconnect();
      mutationObserver.disconnect();
      counterObserver.disconnect();
      timeouts.forEach((id) => clearTimeout(id));
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, [pathname]);

  return null;
}
