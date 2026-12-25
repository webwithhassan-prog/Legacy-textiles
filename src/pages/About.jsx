import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import FabricTests from "../components/FabricTests";
import LoopFilm from "../components/LoopFilm";
import SoakPhoto from "../components/SoakPhoto";

const VALUES = [
  { title: "Quality assurance", desc: "Quality control in the production and distribution of every product we supply, to the standards the industry works by." },
  { title: "Technical support", desc: "Extensive expertise in textile chemicals, with a team dedicated to personal advice and troubleshooting." },
  { title: "Innovation and sustainability", desc: "Environmentally conscious formulations that improve the performance and quality of textiles." },
];

export default function About() {
  return (
    <>
      <PageHero
        title="Chemical partners for textile success"
        subtitle="We are part of Legacy Group of Industries. We exist to make manufacturers' pretreatment, dyeing, printing and finishing processes more reliable."
        media={<LoopFilm film="/video/loom.mp4" still="/images/film-loom.webp" alt="Cotton cloth being woven with indigo yarn on a loom" className="absolute inset-0" />}
      />

      <section className="py-12 sm:py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h-section mb-5">We manufacture and represent textile chemicals</h2>
            <p className="mb-4 max-w-xl">
              Legacy Textile Solutions (Private) Limited provides a wide range of textile chemicals for
              manufacturers and representatives across the textile industry. Our products cover dyeing, printing,
              pretreatment and finishing, with a focus on innovation and sustainability.
            </p>
            <p className="max-w-xl">
              We work closely with our clients to understand their process, then deliver chemistry that helps
              improve fabric quality, consistency and performance at every stage.
            </p>
          </div>
          <div>
            <h2 className="h-section mb-5">Our team stays involved after delivery</h2>
            <p className="mb-4 max-w-xl">
              Our team focuses on creating high-quality and innovative chemical solutions for the textile
              industry. Commitment to quality and customer satisfaction drives everything we do, from formulation
              through to the support we offer after delivery.
            </p>
            <p className="max-w-xl">
              As part of Legacy Group of Industries, we draw on a broader network of industrial expertise while
              staying personally engaged with every partner mill and manufacturer we supply.
            </p>
          </div>
        </div>
      </section>

      <SoakPhoto src="/images/dyed-rolls.webp" alt="Rolls of dyed cotton in indigo, teal, madder and ochre on steel racks" className="relative aspect-[4/3] w-full sm:aspect-[21/10] lg:aspect-auto lg:h-[44rem]" />

      <section className="on-dark bg-dyeing-deep py-12 text-white/90 sm:py-16 lg:py-24">
        <div className="wrap grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 className="h-section">What guides our work</h2>
          <dl className="border-t border-white/30">
            {VALUES.map((v) => (
              <div key={v.title} className="grid gap-x-8 gap-y-1 border-b border-white/30 py-5 sm:grid-cols-[13rem_1fr]">
                <dt className="font-semibold text-white">{v.title}</dt>
                <dd>{v.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FabricTests />

      <CtaBand />
    </>
  );
}
