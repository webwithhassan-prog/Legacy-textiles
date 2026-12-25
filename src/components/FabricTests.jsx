// FABRIC TESTS
// Four common tests. Choosing one fades its photo in beside the explanation.
import { useState } from "react";
import Photo from "./Photo";

const TESTS = [
  {
    id: "rub",
    title: "Colour rub (crocking)",
    copy: "A dry and a wet pad rub the surface repeatedly. Colour has to stay locked in the fibre and not transfer onto whatever touches it.",
    alt: "A cotton-covered peg pressed on dark blue dyed cloth",
  },
  {
    id: "wash",
    title: "Wash durability",
    copy: "Repeated wash cycles at production temperature and agitation, checked against shade change and seam integrity.",
    alt: "Teal cloth turning in soapy water behind a round glass door",
  },
  {
    id: "light",
    title: "Light fastness",
    copy: "Extended UV exposure simulates months of daylight. Part of each sample stays covered, so any fading is easy to see.",
    alt: "Six dyed cloth strips in a metal frame, partly covered by a grey card",
  },
  {
    id: "tensile",
    title: "Tensile strength",
    copy: "Fabric is stretched under load to confirm the treatment hasn't weakened the weave.",
    alt: "A rust coloured cloth strip starting to tear between two steel clamps",
  },
];

export default function FabricTests() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div className="wrap">
        <h2 className="h-section mb-4">What a finished fabric has to stand up to</h2>
        <p className="mb-10 max-w-2xl text-lg lg:text-xl">Four tests show whether colour and finish will last. Choose one to see it.</p>
        <div className="grid gap-6 lg:grid-cols-[7fr_5fr] lg:gap-14">
          <div className="relative aspect-video self-start overflow-hidden rounded bg-mist">
            {TESTS.map((t, i) => (
              <Photo
                key={t.id}
                src={`/images/test-${t.id}.webp`}
                alt={i === active ? t.alt : ""}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <ul className="border-t border-line">
            {TESTS.map((t, i) => (
              <li key={t.id} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={i === active}
                    aria-controls={`test-${t.id}`}
                    onClick={() => setActive(i)}
                    className={`min-h-14 w-full py-3 text-left text-xl ${i === active ? "text-ink" : "text-body hover:text-ink"}`}
                  >
                    {t.title}
                  </button>
                </h3>
                <p id={`test-${t.id}`} hidden={i !== active} className="pb-5">
                  {t.copy}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
