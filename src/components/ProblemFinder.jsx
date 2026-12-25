// PROBLEM FINDER
// Buyers arrive with a problem, not a product name. They choose the closest problem and
// it opens to show the chemicals that deal with it, with a link that starts an enquiry.
// On a computer a photo of the problem fades in beside the list.
// Every product group named here is on the Services page.
import { useState } from "react";
import { Link } from "react-router-dom";
import { STAGES } from "../data";
import { useHoldPictures } from "../lib/useOpeningFilm";
import { IconChevron } from "./icons";

const PROBLEMS = [
  {
    problem: "Water doesn't soak in evenly",
    photo: "water-beads.webp",
    alt: "Drops of water standing on ochre cloth",
    stage: "pretreatment",
    chemicals: "Wetting and sequestering agents",
    why: "Wetting agents help the bath soak right through the fibre. Sequestering agents bind the metals in hard water.",
  },
  {
    problem: "Size or wax is left on the cloth",
    photo: "film-loom.webp",
    alt: "Raw yarn being woven into cloth on a loom",
    stage: "pretreatment",
    chemicals: "Scouring and desizing agents",
    why: "Scouring lifts out natural wax. Desizing agents and amylase enzymes break down the starch left from weaving.",
  },
  {
    problem: "Shades come out patchy or don't repeat",
    photo: "shade-samples.webp",
    alt: "A card of teal cloth samples from light to dark",
    stage: "dyeing",
    chemicals: "Levelling agents",
    why: "They let the dye spread evenly before it fixes. We also support shade matching, from lab dip to bulk.",
  },
  {
    problem: "Colour comes out in the wash",
    photo: "test-wash.webp",
    alt: "Teal cloth turning in soapy water behind a round glass door",
    stage: "dyeing",
    chemicals: "Fixing agents",
    why: "They hold the dye to the fibre after dyeing, so less colour is lost in washing.",
  },
  {
    problem: "Printed edges spread",
    photo: "block-print.webp",
    alt: "A carved wooden printing block beside printed magenta flowers on white cotton",
    stage: "printing",
    chemicals: "Binders and thickeners",
    why: "The thickener keeps the paste where it is printed. The binder holds the pigment to the cloth.",
  },
  {
    problem: "The fabric feels stiff",
    photo: "indigo-cloth.webp",
    alt: "Soft folds of dark blue cloth",
    stage: "finishing",
    chemicals: "Softeners and handle modifiers",
    why: "They help the fibres slide past each other, for a softer feel and a better drape.",
  },
  {
    problem: "The fabric creases too easily",
    photo: "finishing-fabric.jpg",
    alt: "Creased red cloth with a gold pattern",
    stage: "finishing",
    chemicals: "Anti-crease finishes",
    why: "They help the cloth keep its shape in wear and washing.",
  },
  {
    problem: "Loose indigo stains washed denim",
    photo: "denim-washed.webp",
    alt: "A seam on pale washed denim",
    stage: "finishing",
    chemicals: "Anti-back-staining agents",
    why: "They keep the loosened indigo in the wash bath, so it doesn't settle back on the fabric.",
  },
];

const lower = (s) => s[0].toLowerCase() + s.slice(1);

export default function ProblemFinder() {
  const hold = useHoldPictures();
  const [active, setActive] = useState(0);
  // Photos opened so far, newest last. Only these are loaded, and the newest lies on top.
  const [photos, setPhotos] = useState([0]);

  const choose = (i) => {
    setActive(i === active ? null : i);
    setPhotos((seen) => [...seen.filter((n) => n !== i), i]);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div className="wrap grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="h-section mb-4">What is going wrong with your fabric?</h2>
          <p className="max-w-md text-lg lg:text-xl">Choose the closest problem to see which chemicals deal with it.</p>
          <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded bg-mist max-lg:hidden">
            {photos.map((n, i) => (
              <img
                key={n}
                src={hold ? undefined : `/images/${PROBLEMS[n].photo}`}
                alt={i === photos.length - 1 ? PROBLEMS[n].alt : ""}
                loading="lazy"
                className="fade-in absolute inset-0 h-full w-full object-cover"
              />
            ))}
          </div>
        </div>
        <ul className="border-t border-line">
          {PROBLEMS.map((p, i) => {
            const open = i === active;
            const stage = STAGES.find((s) => s.slug === p.stage);
            return (
              <li key={p.problem} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`problem-${i}`}
                    onClick={() => choose(i)}
                    className="group flex min-h-14 w-full items-center gap-4 py-3 text-left text-ink lg:min-h-16 lg:text-xl"
                  >
                    <span className="flex-1 group-hover:underline group-hover:underline-offset-4">{p.problem}</span>
                    <span className="hidden text-base font-normal text-body sm:block">{stage.title}</span>
                    <IconChevron className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                <div
                  id={`problem-${i}`}
                  inert={!open}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="font-semibold text-ink">{p.chemicals}</p>
                    <p className="max-w-xl">{p.why}</p>
                    <p className="flex flex-wrap gap-x-7 pt-2 pb-4">
                      <Link
                        to="/contact#enquiry"
                        state={{ message: `Our problem: ${lower(p.problem)}. Please send a quote for ${lower(p.chemicals)}. ` }}
                        className="text-link py-2"
                      >
                        Ask for a quote
                      </Link>
                      <Link to={`/services#${p.stage}`} className="text-link py-2">
                        See {lower(stage.title)} chemicals
                      </Link>
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
