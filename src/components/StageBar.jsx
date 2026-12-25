// STAGE BAR
// Services is a long page, so the four stage names stay at the top of the screen while
// the stages scroll past, and the one being read is marked. It sits under the menu, and
// moves up when the menu steps aside (see .stage-bar in index.css).
import { useEffect, useState } from "react";
import { STAGES } from "../data";

export default function StageBar() {
  const [reading, setReading] = useState(null);

  useEffect(() => {
    // A stage counts as being read when it crosses the upper middle of the screen.
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target: { id } }) =>
          setReading((now) => (isIntersecting ? id : now === id ? null : now))
        ),
      { rootMargin: "-35% 0px -64% 0px" }
    );
    STAGES.forEach((s) => observer.observe(document.getElementById(s.slug)));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Process stages" className="stage-bar sticky z-30 border-b border-line bg-white">
      <ul className="wrap flex justify-between sm:justify-start sm:gap-x-10">
        {STAGES.map((s) => (
          <li key={s.slug}>
            <a
              href={`#${s.slug}`}
              aria-current={reading === s.slug ? "true" : undefined}
              className={`flex h-13 items-center border-b-3 font-semibold transition-colors max-sm:text-base ${
                reading === s.slug ? "text-ink" : "border-transparent text-[#6c6f84] hover:text-ink"
              }`}
              style={reading === s.slug ? { borderColor: s.color } : undefined}
            >
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
