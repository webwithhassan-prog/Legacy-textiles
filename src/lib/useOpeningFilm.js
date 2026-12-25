// OPENING FILM
// Every time the site is opened or reloaded on the home page, the hero film fills the
// whole screen on its own for 3.5 seconds. Then the menu slides down, and the headline,
// quote form, arrows and stage names come in (styles: "Opening film" in index.css).
// Coming back to Home from another page does not replay it. Scrolling, tapping or
// pressing a key ends it at once. It is skipped with reduced motion, with data saver
// on, and when the browser won't play films by itself.
// Pictures out of sight wait until the film can play, or the opening ends, so on a slow
// connection the film arrives first (useHoldPictures).
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { prefersReducedMotion } from "./motion";

const FILM_ALONE = 3500;
const LONGEST_LOAD = 3000; // slow connection: if the film hasn't started by then, show the page

// Forgotten on reload, so the film plays again; kept while moving between pages.
let shown = window.location.pathname !== "/";
const playsOpening = () => !shown && !prefersReducedMotion() && !navigator.connection?.saveData;

let holding = playsOpening();
const waiting = new Set();
const release = () => {
  holding = false;
  waiting.forEach((notify) => notify());
};
const subscribe = (notify) => {
  waiting.add(notify);
  return () => waiting.delete(notify);
};
export const useHoldPictures = () => useSyncExternalStore(subscribe, () => holding);

export function useOpeningFilm() {
  const [opening, setOpening] = useState(playsOpening);
  const timer = useRef(null);
  const longest = useRef(null);

  const end = () => setOpening(false);

  // Called when the first film really starts moving.
  const filmStarted = () => {
    if (!opening || timer.current) return;
    clearTimeout(longest.current);
    timer.current = setTimeout(end, FILM_ALONE);
  };

  useLayoutEffect(() => {
    if (!opening) return;
    const root = document.documentElement;
    root.dataset.opening = "";
    window.scrollTo(0, 0); // a reload halfway down the page starts at the film too
    return () => {
      delete root.dataset.opening;
      release(); // also when someone leaves Home during the opening
    };
  }, [opening]);

  useEffect(() => {
    if (!opening) {
      shown = true;
      return;
    }
    // A page opened in a background tab waits until someone looks at it.
    const arm = () => {
      if (!document.hidden && !longest.current && !timer.current) longest.current = setTimeout(end, LONGEST_LOAD);
    };
    arm();
    document.addEventListener("visibilitychange", arm);
    const signals = ["wheel", "touchstart", "pointerdown", "keydown"];
    signals.forEach((name) => window.addEventListener(name, end, { passive: true }));
    return () => {
      clearTimeout(longest.current);
      clearTimeout(timer.current);
      longest.current = null;
      timer.current = null;
      document.removeEventListener("visibilitychange", arm);
      signals.forEach((name) => window.removeEventListener(name, end));
    };
  }, [opening]);

  return { filmStarted, filmLoaded: release, end };
}
