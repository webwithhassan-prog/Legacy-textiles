// Contact details and the four process stages, kept in one place so the
// hero, menu, footer and Services page always say the same thing.
export const PHONE = { label: "+92 323 5292333", href: "tel:+923235292333" };
export const EMAIL = { label: "info@legacy-textiles.com", href: "mailto:info@legacy-textiles.com" };
export const ADDRESS = "Nadir Chowk, Ruhi Nala Road, Gajjumatta, Lahore, Pakistan";

export const STAGES = [
  {
    slug: "pretreatment",
    title: "Pretreatment",
    color: "var(--color-pretreatment)",
    deep: "var(--color-pretreatment-deep)",
    machine: {
      film: "/video/washing-range.mp4",
      still: "/images/film-washing-range.webp",
      alt: "White cotton cloth running up out of a washing tank over a steel roller",
    },
    menu: "Scouring, bleaching and desizing",
    film: "Scouring, bleaching and desizing strip away impurities and prime every fibre to accept colour evenly.",
    summary: "Scouring, bleaching and desizing auxiliaries that prepare fabric to take colour evenly.",
    image: "/images/pretreatment-machine.jpg",
    alt: "Yarn cones on a textile machine",
  },
  {
    slug: "dyeing",
    title: "Dyeing",
    color: "var(--color-dyeing)",
    deep: "var(--color-dyeing-deep)",
    machine: {
      film: "/video/dye-house.mp4",
      still: "/images/film-dye-house.webp",
      alt: "A rope of teal cloth hanging in a steaming dye bath",
    },
    menu: "Reactive, disperse and vat",
    film: "Reactive, disperse and vat dye systems lock vivid, wash-fast colour deep into the fibre.",
    summary: "Reactive, disperse and vat dye-house chemistry for vivid, consistent, wash-fast colour.",
    image: "/images/hero-dyeing.jpg",
    alt: "Dyed fabric in strong colours",
  },
  {
    slug: "printing",
    title: "Printing",
    color: "var(--color-printing)",
    deep: "var(--color-printing-deep)",
    machine: {
      film: "/video/rotary-print.mp4",
      still: "/images/film-rotary-print.webp",
      alt: "White cloth with a magenta flower print coming out of a rotary printing machine",
    },
    menu: "Pigment, reactive and digital",
    film: "Pigment, reactive and digital print auxiliaries give sharp definition, with colour that won't bleed.",
    summary: "Pigment, reactive and digital print auxiliaries for sharp, durable definition.",
    image: "/images/printing-fabric.jpg",
    alt: "Printed fabric, close up",
  },
  {
    slug: "finishing",
    title: "Finishing",
    color: "var(--color-finishing)",
    deep: "var(--color-finishing-deep)",
    machine: {
      film: "/video/finishing-range.mp4",
      still: "/images/film-finishing-range.webp",
      alt: "Pale cloth running over the rollers of a finishing machine",
    },
    menu: "Softeners and coatings",
    film: "Softeners, coatings and performance finishes turn treated fabric into a finished, sellable textile.",
    summary: "Softeners, coatings and performance finishes that give fabric its final feel.",
    image: "/images/finishing-fabric.jpg",
    alt: "Finished embroidered fabric",
  },
];

// Two close-up films, used on the home page and on Services.
export const CLOSE_UPS = {
  wetting: {
    film: "/video/wetting-test.mp4",
    start: "/images/wetting-start.webp",
    end: "/images/wetting-end.webp",
    alt: "A water drop sits on raw cotton, while on scoured cotton the water spreads into the cloth",
    caption: "Water sits on raw cotton, left. It soaks into scoured cotton, right.",
  },
  uptake: {
    film: "/video/dye-uptake.mp4",
    start: "/images/dye-uptake-start.webp",
    end: "/images/dye-uptake-end.webp",
    alt: "Teal dye climbing up a strip of white cotton hanging in a dye bath",
    caption: "Well-prepared cotton draws dye up evenly from the bath.",
  },
};
