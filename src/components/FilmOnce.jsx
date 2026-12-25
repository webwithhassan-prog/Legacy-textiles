// CLOSE-UP FILM
// A short close-up that plays forwards once when it comes into view, then rests on
// its last frame. "Play again" replays it. It starts downloading a screen before it
// is reached, so it never holds up the films above it. With reduced motion the finished
// result is shown as a photo.
import { useEffect, useRef, useState } from "react";
import { forPhone } from "../lib/forPhone";
import { useIsPhone, useReducedMotion } from "../lib/motion";
import { useHoldPictures } from "../lib/useOpeningFilm";
import Photo from "./Photo";

export default function FilmOnce({ film, start, end, alt, caption }) {
  const reduced = useReducedMotion();
  const isPhone = useIsPhone();
  const hold = useHoldPictures();
  const ref = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // If the browser refuses to autoplay, offer the button instead.
        video.play().catch(() => setDone(true));
      },
      { threshold: 0.6 }
    );
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        approach.disconnect();
        video.preload = "auto";
      },
      { rootMargin: "100% 0px" }
    );
    observer.observe(video);
    approach.observe(video);
    return () => {
      observer.disconnect();
      approach.disconnect();
    };
  }, [reduced, isPhone]);

  const replay = () => {
    setDone(false);
    ref.current.currentTime = 0;
    ref.current.play();
  };

  return (
    <figure>
      {reduced ? (
        <Photo src={end} alt={alt} width="1280" height="720" loading="lazy" className="w-full h-auto rounded" />
      ) : (
        <video
          key={isPhone ? "phone" : "wide"}
          ref={ref}
          src={isPhone ? forPhone(film) : film}
          poster={hold ? undefined : isPhone ? forPhone(start) : start}
          width="1280"
          height="720"
          muted
          playsInline
          preload="none"
          aria-label={alt}
          onEnded={() => setDone(true)}
          className="w-full h-auto rounded bg-mist"
        />
      )}
      <figcaption className="mt-2 flex items-baseline justify-between gap-x-6">
        <span className="max-w-[34rem]">{caption}</span>
        {!reduced && (
          <button type="button" onClick={replay} className={`text-link shrink-0 py-2.5 ${done ? "" : "invisible"}`}>
            Play again
          </button>
        )}
      </figcaption>
    </figure>
  );
}
