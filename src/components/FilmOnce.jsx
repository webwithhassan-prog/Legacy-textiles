// CLOSE-UP FILM
// A short close-up that plays forwards once when it comes into view, then rests on
// its last frame. "Play again" replays it. With reduced motion the finished
// result is shown as a photo.
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../lib/motion";

export default function FilmOnce({ film, start, end, alt, caption }) {
  const reduced = useReducedMotion();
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
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced]);

  const replay = () => {
    setDone(false);
    ref.current.currentTime = 0;
    ref.current.play();
  };

  return (
    <figure>
      {reduced ? (
        <img src={end} alt={alt} width="1280" height="720" loading="lazy" className="w-full h-auto rounded" />
      ) : (
        <video
          ref={ref}
          src={film}
          poster={start}
          width="1280"
          height="720"
          muted
          playsInline
          preload="metadata"
          aria-label={alt}
          onEnded={() => setDone(true)}
          className="w-full h-auto rounded bg-mist"
        />
      )}
      <figcaption className="mt-2 flex items-baseline justify-between gap-x-6">
        <span className="max-w-[34rem]">{caption}</span>
        {!reduced && (
          <button type="button" onClick={replay} className={`text-link shrink-0 py-1.5 ${done ? "" : "invisible"}`}>
            Play again
          </button>
        )}
      </figcaption>
    </figure>
  );
}
