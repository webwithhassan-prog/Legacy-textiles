// STAGE PANELS
// The four stages as tall moving photos, edge to edge. On a computer the panel you
// point at (or reach with Tab) widens, and its film plays. On phones and tablets each
// film plays while it is on screen. With reduced motion they are photos.
import { useState } from "react";
import { Link } from "react-router-dom";
import { STAGES } from "../data";
import { useIsWide } from "../lib/motion";
import LoopFilm from "./LoopFilm";

export default function StagePanels() {
  const isWide = useIsWide();
  const [active, setActive] = useState(0);

  return (
    <section className="on-dark bg-night pt-12 sm:pt-16 lg:pt-24">
      <div className="wrap">
        <h2 className="h-section mb-10 max-w-2xl">One supplier for every stage of the fabric</h2>
      </div>
      <ul className="grid gap-0.5 sm:grid-cols-2 lg:flex lg:h-[38rem]">
        {STAGES.map((s, i) => {
          const open = !isWide || i === active;
          return (
            <li
              key={s.slug}
              className="stage-panel relative h-80 min-w-0 overflow-hidden sm:h-96 lg:h-full"
              style={{ flexGrow: i === active ? 2.4 : 1 }}
              onMouseEnter={() => setActive(i)}
            >
              <Link
                to={`/services#${s.slug}`}
                onFocus={() => setActive(i)}
                className="group absolute inset-0 block text-white -outline-offset-8"
              >
                {/* as wide as the widest panel, so the picture never stretches while panels move */}
                <LoopFilm
                  film={s.machine.film}
                  still={s.machine.still}
                  play={open}
                  className="absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:w-[46vw]"
                />
                <span className="absolute inset-x-0 bottom-0 h-3/4" style={{ background: `linear-gradient(to top, ${s.deep} 12%, transparent)` }} />
                <span className="absolute bottom-0 left-0 block p-5 lg:p-8">
                  <h3 className="text-2xl group-hover:underline group-hover:underline-offset-4">{s.title}</h3>
                  <span className={`mt-1.5 block max-w-sm lg:h-[5.25rem] lg:w-[24vw] lg:transition-opacity lg:duration-500 ${open ? "" : "lg:opacity-0"}`}>
                    {s.summary}
                  </span>
                  <span className="mt-2 block font-semibold underline underline-offset-4 lg:hidden">See {s.title.toLowerCase()} chemicals</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
