// MOVING PHOTO
// A photo of a machine or cloth that quietly moves: a silent film loops over it
// while it is on screen and rests when it is not. Nothing is downloaded until it is
// needed. With reduced motion or data saver on, it stays a photo.
import { useEffect, useRef, useState } from "react";
import { forPhone } from "../lib/forPhone";
import { useIsPhone, useReducedMotion } from "../lib/motion";
import { useHoldPictures } from "../lib/useOpeningFilm";
import Photo from "./Photo";

export default function LoopFilm({ film, still, alt = "", play = true, className = "" }) {
  const reduced = useReducedMotion();
  const isPhone = useIsPhone();
  const hold = useHoldPictures();
  const [saveData] = useState(() => Boolean(navigator.connection?.saveData));
  const [inView, setInView] = useState(false);
  const box = useRef(null);
  const video = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!video.current) return;
    // If the browser won't autoplay, the photo underneath simply stays.
    if (play && inView) video.current.play().catch(() => {});
    else video.current.pause();
  }, [play, inView, reduced, isPhone]);

  return (
    <div ref={box} className={`overflow-hidden ${className}`}>
      <Photo src={hold ? undefined : still} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      {!reduced && !saveData && (
        <video
          key={isPhone ? "phone" : "wide"}
          ref={video}
          src={isPhone ? forPhone(film) : film}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
