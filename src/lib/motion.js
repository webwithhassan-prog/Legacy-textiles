import { useSyncExternalStore } from "react";

// Live answers to "does this visitor want less movement?" and "is this a phone?".
function useMedia(query) {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches
  );
}

export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
export const useIsPhone = () => useMedia("(max-width: 639px)");
export const useIsWide = () => useMedia("(min-width: 1024px)");
export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
