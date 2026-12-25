// DENIM, RAW AND WASHED
// The same piece of denim twice, one over the other. The first time it is seen the
// washed side is drawn across to the middle; after that the visitor drags the
// line (or uses the arrow keys). With reduced motion it simply starts in the middle.
import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/motion";
import { IconChevron } from "./icons";
import Photo from "./Photo";

export default function DenimCompare() {
  const [washed, setWashed] = useState(() => (prefersReducedMotion() ? 50 : 4));
  const box = useRef(null);
  const tween = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const value = { x: 4 };
        tween.current = gsap.to(value, {
          x: 50,
          duration: 2.2,
          ease: "power2.inOut",
          onUpdate: () => setWashed(value.x),
        });
      },
      { threshold: 0.6 }
    );
    observer.observe(box.current);
    return () => {
      observer.disconnect();
      tween.current?.kill();
    };
  }, []);

  return (
    <figure>
      <div ref={box} className="relative overflow-hidden rounded has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-indigo">
        <Photo src="/images/denim-raw.webp" alt="Raw indigo denim with a tan stitched seam" width="1376" height="768" loading="lazy" className="block w-full h-auto" />
        <Photo
          src="/images/denim-washed.webp"
          alt="The same denim after washing, lighter and softer"
          width="1376"
          height="768"
          loading="lazy"
          className="absolute inset-0 h-full w-full"
          style={{ clipPath: `inset(0 ${100 - washed}% 0 0)` }}
        />
        <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${washed}%` }}>
          <span className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-1/2 items-center justify-center rounded-full bg-white text-ink">
            <IconChevron className="-mr-1 h-5 w-5 rotate-90" />
            <IconChevron className="h-5 w-5 -rotate-90" />
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={Math.round(washed)}
          onChange={(e) => {
            tween.current?.kill();
            setWashed(Number(e.target.value));
          }}
          aria-label="Compare washed and raw denim"
          aria-valuetext={`${Math.round(washed)}% washed`}
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <figcaption className="mt-3 flex justify-between gap-6 font-semibold text-ink">
        <span>Washed</span>
        <span className="font-normal text-body">Drag to compare</span>
        <span>Raw</span>
      </figcaption>
    </figure>
  );
}
