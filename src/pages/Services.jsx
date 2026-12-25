import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import DenimCompare from "../components/DenimCompare";
import FilmOnce from "../components/FilmOnce";
import QuoteProcess from "../components/QuoteProcess";
import LoopFilm from "../components/LoopFilm";
import Photo from "../components/Photo";
import SoakPhoto from "../components/SoakPhoto";
import StageBar from "../components/StageBar";
import { CLOSE_UPS, STAGES } from "../data";

const DETAILS = {
  pretreatment: {
    desc: "Before a fibre can take colour, it has to be ready for it. Our scouring, bleaching and desizing auxiliaries remove natural impurities and sizing agents, giving dyeing and printing a clean, consistent, absorbent surface to work with.",
    points: ["Scouring and desizing agents", "Bleaching auxiliaries", "Wetting and sequestering agents", "Amylase and catalase enzymes for desizing and peroxide removal"],
    closeUp: <FilmOnce {...CLOSE_UPS.wetting} />,
  },
  dyeing: {
    desc: "We supply the levelling agents, fixing agents and dye-bath auxiliaries that keep colour vivid and wash-fast, and keep the shade reproducible from lab dip to bulk production.",
    points: ["Reactive and disperse dye systems", "Levelling and fixing agents", "Shade-matching support"],
    closeUp: <FilmOnce {...CLOSE_UPS.uptake} />,
  },
  printing: {
    desc: "From block print to digital, sharp definition depends on the chemistry behind the paste. Our print auxiliaries and binders give crisp edges and colour that holds up to repeated washing.",
    points: ["Pigment and reactive print pastes", "Binders and thickeners", "Colour-fastness solutions"],
    closeUp: (
      <Figure
        src="/images/block-print.webp"
        alt="A carved wooden printing block beside rows of printed magenta flowers on white cotton"
        caption="The thickener in the paste decides how clean the printed edge is."
      />
    ),
  },
  finishing: {
    desc: "The last step is what the customer actually feels. Softeners, coatings and performance finishes give fabric its hand-feel, drape and functional properties before it leaves the mill.",
    points: ["Softeners and handle modifiers", "Performance and functional coatings", "Anti-crease and durability finishes", "Cellulase biopolishing and anti-back-staining for denim"],
    closeUp: (
      <Figure
        src="/images/water-beads.webp"
        alt="Small drops of water standing on ochre cloth"
        caption="On a water-repellent finish, drops stand up on the cloth instead of soaking in."
      />
    ),
  },
};

const SUPPORT = [
  { title: "Textile chemicals supply", desc: "A wide, reliable supply of chemicals for dyeing, printing and finishing, sourced and stocked for manufacturers who can't afford downtime." },
  { title: "Quality assurance", desc: "Quality control on production and distribution, so every drum that leaves us meets the standard your process is built around." },
  { title: "Technical support", desc: "Hands-on troubleshooting from a team that understands textile chemistry." },
  { title: "Custom formulation and private label", desc: "Custom chemical and enzyme blends, side-by-side comparison testing, and private-label supply for distributors and OEM partners." },
];

export default function Services() {
  return (
    <>
      <PageHero
        title="Chemicals for every stage of the fabric"
        subtitle="Four process categories from one supplier, from raw fibre to finished textile."
        media={<SoakPhoto eager src="/images/dye-powders.webp" alt="Dye powders in white bowls, each beside cloth dyed the same colour" className="absolute inset-0" />}
      />

      <div>
        <StageBar />
        {/* the page starts as pale, raw cloth and each stage after it is dyed a deeper colour */}
        {STAGES.map((s, i) => {
          const { desc, points, closeUp } = DETAILS[s.slug];
          const dyed = i > 0;
          const line = dyed ? "border-white/30" : "border-line";
          return (
            <section
              id={s.slug}
              key={s.slug}
              className={`scroll-mt-13 pb-12 sm:pb-16 lg:py-24 ${dyed ? "on-dark text-white/90" : "bg-mist"}`}
              style={dyed ? { backgroundColor: s.deep } : undefined}
            >
              <div className={`wrap grid items-start gap-8 lg:gap-16 ${i % 2 ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]"}`}>
                <div className={`max-lg:order-2 lg:sticky lg:top-36 ${i % 2 ? "lg:order-2" : ""}`}>
                  <h2 className="h-section mb-4">{s.title}</h2>
                  <p className="mb-6 max-w-xl">{desc}</p>
                  <ul className={`max-w-xl border-t ${line}`}>
                    {points.map((point) => (
                      <li key={point} className={`border-b py-3 font-medium ${line} ${dyed ? "text-white" : "text-ink"}`}>{point}</li>
                    ))}
                  </ul>
                  <Link
                    to="/contact#enquiry"
                    state={{ message: `I'd like a quote for ${s.title.toLowerCase()} chemicals. ` }}
                    className={`btn mt-6 ${dyed ? "btn-light" : ""}`}
                  >
                    Get a quote for {s.title.toLowerCase()}
                  </Link>
                </div>
                {/* on phones the film runs edge to edge above the words */}
                <div className="contents lg:grid lg:gap-8">
                  <LoopFilm {...s.machine} className="relative aspect-video max-lg:order-1 max-lg:-mx-5 lg:rounded" />
                  <div className="grid gap-6 max-lg:order-3 sm:grid-cols-[7fr_4fr] lg:gap-8">
                    {closeUp}
                    <img src={s.image} alt={s.alt} loading="lazy" decoding="async" className="hidden w-full rounded object-cover sm:block sm:h-0 sm:min-h-full" />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="py-12 sm:py-16 lg:py-24">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2 className="h-section mb-4">Denim, from raw indigo to biopolished finish</h2>
            <p className="max-w-xl">
              Cellulase enzymes work the fibre surface as denim washes, softening the hand-feel and lifting colour
              for a worn-in look. Our anti-back-staining agents keep the loosened indigo from settling back onto
              the fabric.
            </p>
          </div>
          <DenimCompare />
        </div>
      </section>

      <section className="bg-mist py-12 sm:py-16 lg:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div>
            <h2 className="h-section mb-8">What comes with the chemicals</h2>
            <dl className="border-t border-line">
              {SUPPORT.map((item) => (
                <div key={item.title} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[13rem_1fr]">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd>{item.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Photo src="/images/chemical-drums.jpg" alt="Stored chemical drums" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded object-cover lg:aspect-[4/5]" />
        </div>
      </section>

      <QuoteProcess />

      <CtaBand
        title="Looking for a specific formulation?"
        text="We share the full product catalogue directly with manufacturers and representatives. Tell us your process and we'll send the right datasheets."
        action="Request the catalogue"
        message="Please send me the product catalogue. Our process is: "
      />
    </>
  );
}

function Figure({ src, alt, caption }) {
  return (
    <figure>
      <Photo src={src} alt={alt} width="1344" height="756" loading="lazy" decoding="async" className="aspect-video w-full rounded object-cover" />
      <figcaption className="mt-3">{caption}</figcaption>
    </figure>
  );
}
